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
  externalId: string | null;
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
  externalId?: string;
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
  findByExternalId(externalId: string): Promise<TransactionData | null>;
  findByMetadata(userId: string, key: string, value: string): Promise<TransactionData[]>;
  deleteByMetadata(userId: string, key: string, value: string): Promise<number>;
  getTransactions(filters: {
    userId: string;
    startDate: Date;
    endDate: Date;
    type?: CategoryType;
  }): Promise<TransactionWithTags[]>;

  getTransactionsPaginated(filters: TransactionFilters): Promise<PaginatedTransactions>;
}

export interface TransactionFilters {
  userId: string;
  startDate?: Date;
  endDate?: Date;
  type?: CategoryType;
  categoryId?: string;
  tag?: string;
  search?: string;
  page: number;
  limit: number;
  sortField?: 'date' | 'amount';
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedTransactions {
  transactions: TransactionWithTags[];
  totalAmount: number;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
