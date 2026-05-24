import { useState, useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { api } from '../services/api';
import { PeriodType } from '../components/dashboard/PeriodSelector';
import { useRefetch } from '../context/RefetchContext';

export interface DashboardData {
  totalAmount: number;
  currency: string;
  period: {
    label: string;
    startDate: string;
    endDate: string;
  };
  categories: Array<{
    id: string;
    name: string;
    icon: string | null;
    amount: number;
    percentage: number;
    count: number;
  }>;
}

export function useDashboardState() {
  const [activeType, setActiveType] = useLocalStorage<'EXPENSE' | 'INCOME'>('dashboard_active_type', 'EXPENSE');
  const [activePeriod, setActivePeriod] = useLocalStorage<PeriodType>('dashboard_active_period', 'MONTH');
  const [customRange, setCustomRange] = useState<{ start: Date; end: Date } | null>(null);
  
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const response = await api.get('/dashboard/summary', {
        params: {
          type: activeType,
          period: activePeriod,
          startDate: customRange?.start.toISOString(),
          endDate: customRange?.end.toISOString()
        }
      });
      setData(response.data.data);
      setError(null);
    } catch (err) {
      setError(err as Error);
    } finally {
      setIsLoading(false);
    }
  };

  const { dashboardKey } = useRefetch();

  useEffect(() => {
    if (activePeriod !== 'CUSTOM' || customRange) {
      fetchData();
    }
  }, [activeType, activePeriod, customRange, dashboardKey]);

  return {
    activeType,
    setActiveType,
    activePeriod,
    setActivePeriod,
    customRange,
    setCustomRange,
    data,
    isLoading,
    error,
    refresh: fetchData
  };
}
