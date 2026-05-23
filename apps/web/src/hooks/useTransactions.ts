import { useState } from 'react';
import { transactionService, CreateTransactionInput } from '../services/transactionService';

export const useTransactions = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createTransaction = async (data: CreateTransactionInput) => {
    try {
      setLoading(true);
      setError(null);
      const result = await transactionService.createTransaction(data);
      return result;
    } catch (err: any) {
      const message = err.response?.data?.message || 'Error creating transaction';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const getLatestDate = async () => {
    try {
      setLoading(true);
      const result = await transactionService.getLatestDate();
      return result.data.latestDate;
    } catch (err) {
      console.error('Error fetching latest transaction date', err);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    createTransaction,
    getLatestDate,
    loading,
    error
  };
};
