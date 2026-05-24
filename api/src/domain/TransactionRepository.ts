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

export interface TransactionWithTags extends TransactionData {
  tags: string[];
}

export interface CreateTransactionData {
  amount: number;
  type: CategoryType;
  categoryId: string;
  accountId: string;
  date: Date;
  description?: string;
  metadata?: Record<string, unknown>;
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
  findByMetadata(userId: string, key: string, value: string): Promise<TransactionData[]>;
  getTransactions(filters: {
    userId: string;
    startDate: Date;
    endDate: Date;
    type?: CategoryType;
  }): Promise<TransactionWithTags[]>;
}
