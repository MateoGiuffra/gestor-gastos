import { CategoryType, Prisma } from "@prisma/client";
import { CreateTransactionData, DashboardSummaryRow, TransactionData, TransactionRepository, TransactionWithTags } from "../../domain/TransactionRepository";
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
      userId,
      createdAt: transaction.createdAt,
      updatedAt: transaction.createdAt,
    };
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
      tags: t.tags.map(tag => tag.name),
      userId: filters.userId,
      createdAt: t.createdAt,
      updatedAt: t.createdAt,
    }));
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
