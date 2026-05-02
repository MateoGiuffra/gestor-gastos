import { CategoryType } from "@prisma/client";
import { DashboardSummaryRow, TransactionRepository } from "../../domain/TransactionRepository";
import { prisma } from "../prisma";

export class PrismaTransactionRepository implements TransactionRepository {
  async getDashboardSummary(filters: {
    userId: string;
    type: CategoryType;
    startDate: Date;
    endDate: Date;
  }): Promise<DashboardSummaryRow[]> {
    // 1. Get transactions grouped by categoryId
    const groups = await prisma.transaction.groupBy({
      by: ['categoryId'],
      where: {
        account: {
          userId: filters.userId
        },
        category: {
          type: filters.type
        },
        date: {
          gte: filters.startDate,
          lte: filters.endDate
        }
      },
      _sum: {
        amount: true
      },
      _count: {
        _all: true
      }
    });

    if (groups.length === 0) {
      return [];
    }

    // 2. Fetch category details for these IDs to get names and icons
    const categoryIds = groups.map(g => g.categoryId);
    const categories = await prisma.category.findMany({
      where: { id: { in: categoryIds } }
    });

    // 3. Map to domain structure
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
}
