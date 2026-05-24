import { CategoryType, Prisma } from "@prisma/client";
import { CreateTransactionData, DashboardSummaryRow, PaginatedTransactions, TransactionData, TransactionFilters, TransactionRepository, TransactionWithTags } from "../../domain/TransactionRepository";
import { prisma } from "../prisma";

export class PrismaTransactionRepository implements TransactionRepository {
  async getDashboardSummary(filters: {
    userId: string;
    type: CategoryType;
    startDate: Date;
    endDate: Date;
  }): Promise<DashboardSummaryRow[]> {
    const groups = await prisma.transaction.groupBy({
      by: ['categoryId'],
      where: {
        account: { userId: filters.userId },
        category: { type: filters.type },
        date: {
          gte: filters.startDate,
          lte: filters.endDate
        }
      },
      _sum: { amount: true },
      _count: { _all: true }
    });

    if (groups.length === 0) return [];

    const categoryIds = groups.map(g => g.categoryId);
    const categories = await prisma.category.findMany({
      where: { id: { in: categoryIds } }
    });

    return groups.map(group => {
      const category = categories.find(c => c.id === group.categoryId);
      return {
        categoryId: group.categoryId,
        categoryName: category?.name || 'Unknown',
        categoryIcon: category?.icon || null,
        amount: Number(group._sum.amount || 0),
        count: group._count._all
      };
    }).sort((a, b) => b.amount - a.amount);
  }

  async create(data: CreateTransactionData): Promise<TransactionData> {
    const { tags, userId, type, ...rest } = data;

    const transaction = await prisma.$transaction(async (tx) => {
      const t = await tx.transaction.create({
        data: {
          ...rest,
          metadata: (rest.metadata ?? {}) as Prisma.InputJsonValue,
          tags: tags ? {
            connectOrCreate: tags.map(name => ({
              where: { name },
              create: { name }
            }))
          } : undefined
        }
      });

      const amountChange = type === 'EXPENSE' ? -data.amount : data.amount;
      await tx.financialAccount.update({
        where: { id: data.accountId },
        data: { balance: { increment: amountChange } }
      });

      return t;
    });

    return {
      id: transaction.id,
      amount: Number(transaction.amount),
      type,
      categoryId: transaction.categoryId,
      accountId: transaction.accountId,
      date: transaction.date,
      description: transaction.description,
      externalId: transaction.externalId,
      userId,
      createdAt: transaction.createdAt,
      updatedAt: transaction.createdAt,
    };
  }

  async findByExternalId(externalId: string): Promise<TransactionData | null> {
    const transaction = await prisma.transaction.findFirst({
      where: { externalId },
    });

    if (!transaction) return null;

    return {
      id: transaction.id,
      amount: Number(transaction.amount),
      type: 'EXPENSE' as CategoryType,
      categoryId: transaction.categoryId,
      accountId: transaction.accountId,
      date: transaction.date,
      description: transaction.description,
      externalId: transaction.externalId,
      userId: '',
      createdAt: transaction.createdAt,
      updatedAt: transaction.createdAt,
    };
  }

  async deleteByMetadata(userId: string, key: string, value: string): Promise<number> {
    const transactions = await prisma.transaction.findMany({
      where: {
        account: { userId },
        metadata: { path: [key], equals: value },
      },
      include: { category: true },
    });

    if (transactions.length === 0) return 0;

    await prisma.$transaction(async (tx) => {
      const balanceMap = new Map<string, number>();
      for (const t of transactions) {
        const amount = Number(t.amount);
        const delta = t.category.type === 'EXPENSE' ? amount : -amount;
        balanceMap.set(t.accountId, (balanceMap.get(t.accountId) || 0) + delta);
      }
      for (const [accountId, delta] of balanceMap) {
        await tx.financialAccount.update({
          where: { id: accountId },
          data: { balance: { increment: delta } },
        });
      }
      await tx.transaction.deleteMany({
        where: { id: { in: transactions.map(t => t.id) } },
      });
    });

    return transactions.length;
  }

  async findByMetadata(userId: string, key: string, value: string): Promise<TransactionData[]> {
    const transactions = await prisma.transaction.findMany({
      where: {
        account: { userId },
        metadata: {
          path: [key],
          equals: value,
        },
      },
      orderBy: { date: 'desc' },
    });

    return transactions.map(t => ({
      id: t.id,
      amount: Number(t.amount),
      type: 'EXPENSE' as CategoryType,
      categoryId: t.categoryId,
      accountId: t.accountId,
      date: t.date,
      description: t.description,
      externalId: t.externalId,
      userId,
      createdAt: t.createdAt,
      updatedAt: t.createdAt,
    }));
  }

  async getTransactions(filters: {
    userId: string;
    startDate: Date;
    endDate: Date;
    type?: CategoryType;
  }): Promise<TransactionWithTags[]> {
    const transactions = await prisma.transaction.findMany({
      where: {
        account: { userId: filters.userId },
        date: {
          gte: filters.startDate,
          lte: filters.endDate,
        },
        ...(filters.type ? { category: { type: filters.type } } : {}),
      },
      include: { tags: true, category: true },
      orderBy: { date: 'desc' },
    });

    return transactions.map(t => ({
      id: t.id,
      amount: Number(t.amount),
      type: t.category.type as CategoryType,
      categoryId: t.categoryId,
      accountId: t.accountId,
      date: t.date,
      description: t.description,
      externalId: t.externalId,
      tags: t.tags.map(tag => tag.name),
      userId: filters.userId,
      createdAt: t.createdAt,
      updatedAt: t.createdAt,
    }));
  }

  async getTransactionsPaginated(filters: TransactionFilters): Promise<PaginatedTransactions> {
    const { userId, startDate, endDate, type, categoryId, tag, search, page, limit, sortField = 'date', sortOrder = 'desc' } = filters;

    const where: Prisma.TransactionWhereInput = {
      account: { userId },
    };

    const dateFilter: Prisma.DateTimeFilter = {};
    if (startDate) dateFilter.gte = startDate;
    if (endDate) dateFilter.lte = endDate;
    if (Object.keys(dateFilter).length > 0) where.date = dateFilter;

    if (type) where.category = { type };
    if (categoryId) where.categoryId = categoryId;
    if (tag) where.tags = { some: { name: tag } };
    if (search) {
      where.OR = [
        { description: { contains: search, mode: 'insensitive' } },
        { tags: { some: { name: { contains: search, mode: 'insensitive' } } } },
      ];
    }

    const orderBy: Prisma.TransactionOrderByWithRelationInput = {};
    if (sortField === 'amount') {
      orderBy.amount = sortOrder;
    } else {
      orderBy.date = sortOrder;
    }

    const skip = (page - 1) * limit;

    const [transactions, total, aggregation] = await Promise.all([
      prisma.transaction.findMany({
        where,
        include: { tags: true, category: true },
        orderBy,
        skip,
        take: limit,
      }),
      prisma.transaction.count({ where }),
      prisma.transaction.aggregate({
        where,
        _sum: { amount: true },
      }),
    ]);

    return {
      transactions: transactions.map(t => ({
        id: t.id,
        amount: Number(t.amount),
        type: t.category.type as CategoryType,
        categoryId: t.categoryId,
        accountId: t.accountId,
        date: t.date,
        description: t.description,
        externalId: t.externalId,
        tags: t.tags.map(tag => tag.name),
        userId,
        createdAt: t.createdAt,
        updatedAt: t.createdAt,
      })),
      totalAmount: Number(aggregation._sum.amount ?? 0),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findLatestDate(userId: string): Promise<Date | null> {
    const latest = await prisma.transaction.findFirst({
      where: { account: { userId } },
      orderBy: { date: 'desc' },
      select: { date: true }
    });

    return latest?.date || null;
  }
}
