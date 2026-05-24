import { useMemo, useState, useEffect } from 'react';
import { categoryService } from '../services/categoryService';

export type CategoryType = 'EXPENSE' | 'INCOME';

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  type: CategoryType;
  isCustom: boolean;
}

interface ApiCategory {
  id: string;
  name: string;
  icon: string | null;
  color: string | null;
  type: CategoryType;
  userId: string | null;
}

export const useCategories = () => {
  const [allCategories, setAllCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const response = await categoryService.getCategories();
      const data: ApiCategory[] = response.data;

      setAllCategories(
        data.map((c) => ({
          id: c.id,
          name: c.name,
          icon: c.icon ?? 'HelpCircle',
          color: c.color ?? '#64748b',
          type: c.type,
          isCustom: c.userId !== null,
        }))
      );
      setError(null);
    } catch (err) {
      setError('Error fetching categories');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const categories = useMemo(() => {
    const expense = allCategories.filter((c) => c.type === 'EXPENSE');
    const income = allCategories.filter((c) => c.type === 'INCOME');
    return { expense, income, all: allCategories };
  }, [allCategories]);

  return {
    categories,
    loading,
    error,
    refresh: fetchCategories,
  };
};
