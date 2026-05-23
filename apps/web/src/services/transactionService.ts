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

export const transactionService = {
  createTransaction: async (data: CreateTransactionInput) => {
    const response = await api.post('/transactions', data);
    return response.data;
  },

  getLatestDate: async () => {
    const response = await api.get('/transactions/latest-date');
    return response.data;
  }
};
