import { useMemo, useState, useEffect } from 'react';
import { categoryService } from '../services/categoryService';
import { 
  DEFAULT_EXPENSE_CATEGORIES, 
  DEFAULT_INCOME_CATEGORIES,
  DefaultCategory
} from '../constants/categories';

export interface Category extends DefaultCategory {
  isCustom: boolean;
}

export const useCategories = () => {
  const [customCategories, setCustomCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const response = await categoryService.getCategories();
      const data = response.data;
      
      setCustomCategories(data.map((c: any) => ({
        ...c,
        isCustom: true
      })));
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
    const expense = [
      ...DEFAULT_EXPENSE_CATEGORIES.map(c => ({ ...c, isCustom: false })),
      ...customCategories.filter(c => c.type === 'EXPENSE')
    ];
    
    const income = [
      ...DEFAULT_INCOME_CATEGORIES.map(c => ({ ...c, isCustom: false })),
      ...customCategories.filter(c => c.type === 'INCOME')
    ];

    return { expense, income, all: [...expense, ...income] };
  }, [customCategories]);

  return {
    categories,
    loading,
    error,
    refresh: fetchCategories
  };
};
