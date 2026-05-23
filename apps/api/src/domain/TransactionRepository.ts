import { CategoryType } from "@prisma/client";

export interface DashboardSummaryRow {
  categoryId: string;
  categoryName: string;
  categoryIcon: string | null;
  amount: number;
  count: number;
}

export interface TransactionData {
  id: string;
  amount: number;
  type: CategoryType;
  categoryId: string;
  accountId: string;
  date: Date;
  description: string | null;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateTransactionData {
  amount: number;
  type: CategoryType;
  categoryId: string;
  accountId: string;
  date: Date;
  description?: string;
  userId: string;
  tags?: string[];
}

export interface TransactionRepository {
  getDashboardSummary(filters: {
    userId: string;
    type: CategoryType;
    startDate: Date;
    endDate: Date;
  }): Promise<DashboardSummaryRow[]>;
  create(data: CreateTransactionData): Promise<TransactionData>;
  findLatestDate(userId: string): Promise<Date | null>;
}
