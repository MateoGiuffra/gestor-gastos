import { useEffect, useState } from 'react';
import { api } from '../services/api';

export interface Account {
  id: string;
  name: string;
  type: string;
  balance: number;
  currency: string;
}

export const useAccounts = () => {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAccounts = async () => {
    try {
      setLoading(true);
      const response = await api.get('/accounts');
      setAccounts(response.data.data);
      setError(null);
    } catch (err) {
      setError('Error fetching accounts');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAccounts();
  }, []);

  return {
    accounts,
    loading,
    error,
    refresh: fetchAccounts
  };
};
