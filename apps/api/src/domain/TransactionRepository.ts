import { CategoryType } from "@prisma/client";

export interface DashboardSummaryRow {
  categoryId: string;
  categoryName: string;
  categoryIcon: string | null;
  amount: number;
  count: number;
}

export interface TransactionRepository {
  getDashboardSummary(filters: {
    userId: string;
    type: CategoryType;
    startDate: Date;
    endDate: Date;
  }): Promise<DashboardSummaryRow[]>;
}
