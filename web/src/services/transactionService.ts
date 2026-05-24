import { api } from './api';

export interface CreateTransactionInput {
  amount: number;
  type: 'EXPENSE' | 'INCOME';
  categoryId: string;
  accountId: string;
  date: string | Date;
  description?: string;
  tags?: string[];
}

export interface TransactionSearchParams {
  startDate?: string;
  endDate?: string;
  type?: 'EXPENSE' | 'INCOME';
  categoryId?: string;
  tag?: string;
  search?: string;
  page?: number;
  limit?: number;
  sortField?: 'date' | 'amount';
  sortOrder?: 'asc' | 'desc';
}

export interface TransactionItem {
  id: string;
  amount: number;
  type: 'EXPENSE' | 'INCOME';
  categoryId: string;
  accountId: string;
  date: string;
  description: string | null;
  externalId: string | null;
  tags: string[];
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedTransactionsResult {
  transactions: TransactionItem[];
  totalAmount: number;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export const transactionService = {
  createTransaction: async (data: CreateTransactionInput) => {
    const response = await api.post('/transactions', data);
    return response.data;
  },

  getLatestDate: async () => {
    const response = await api.get('/transactions/latest-date');
    return response.data;
  },

  searchTransactions: async (params: TransactionSearchParams): Promise<PaginatedTransactionsResult> => {
    const response = await api.get('/transactions/search', { params });
    return response.data.data;
  }
};
