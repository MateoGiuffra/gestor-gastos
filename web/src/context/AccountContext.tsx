import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api } from '../services/api';

const ACTIVE_ACCOUNT_KEY = 'gg_active_account_id';

export interface Account {
  id: string;
  name: string;
  type: string;
  balance: number;
  currency: string;
  isMain: boolean;
  createdAt: string;
  updatedAt: string;
}

interface AccountContextType {
  accounts: Account[];
  activeAccount: Account | null;
  loading: boolean;
  error: string | null;
  setActiveAccount: (account: Account) => void;
  createAccount: (name: string, type: string, initialBalance?: number) => Promise<void>;
  deleteAccount: (id: string) => Promise<void>;
  refresh: () => Promise<void>;
}

const AccountContext = createContext<AccountContextType | undefined>(undefined);

export const AccountProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [activeAccount, setActiveAccountState] = useState<Account | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAccounts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await api.get('/accounts');
      const fetchedAccounts: Account[] = response.data.data;
      setAccounts(fetchedAccounts);

      // Restore active account from localStorage, fallback to main
      const savedId = localStorage.getItem(ACTIVE_ACCOUNT_KEY);
      const saved = fetchedAccounts.find((a) => a.id === savedId);
      const main = fetchedAccounts.find((a) => a.isMain);
      const resolved = saved || main || fetchedAccounts[0] || null;
      setActiveAccountState(resolved);
    } catch (err) {
      setError('Error al cargar las cuentas');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAccounts();
  }, [fetchAccounts]);

  const setActiveAccount = (account: Account) => {
    setActiveAccountState(account);
    localStorage.setItem(ACTIVE_ACCOUNT_KEY, account.id);
  };

  const createAccount = async (name: string, type: string, initialBalance?: number) => {
    await api.post('/accounts', { name, type, initialBalance });
    await fetchAccounts();
  };

  const deleteAccount = async (id: string) => {
    await api.delete(`/accounts/${id}`);
    // If the deleted account was active, reset to main
    if (activeAccount?.id === id) {
      const newAccounts = accounts.filter((a) => a.id !== id);
      const main = newAccounts.find((a) => a.isMain) || newAccounts[0] || null;
      if (main) setActiveAccount(main);
    }
    await fetchAccounts();
  };

  return (
    <AccountContext.Provider
      value={{
        accounts,
        activeAccount,
        loading,
        error,
        setActiveAccount,
        createAccount,
        deleteAccount,
        refresh: fetchAccounts,
      }}
    >
      {children}
    </AccountContext.Provider>
  );
};

export const useAccountContext = () => {
  const ctx = useContext(AccountContext);
  if (!ctx) throw new Error('useAccountContext must be used within AccountProvider');
  return ctx;
};
