import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { api } from '../../services/api';
import { useRefetch } from '../../context/RefetchContext';
import { ArrowDownLeft, Tags } from 'lucide-react';

interface Transaction {
  id: string;
  amount: number;
  type: 'EXPENSE' | 'INCOME';
  description: string | null;
  date: string;
  tags: string[];
}

interface Props {
  startDate: string;
  endDate: string;
  type: 'EXPENSE' | 'INCOME';
}

export const TransactionList = ({ startDate, endDate, type }: Props) => {
  const { t } = useTranslation();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const { dashboardKey } = useRefetch();

  useEffect(() => {
    if (!startDate || !endDate) return;
    setLoading(true);
    api.get('/transactions', {
      params: { startDate, endDate, type },
    }).then(res => {
      setTransactions(res.data.data || []);
    }).catch(() => {
      setTransactions([]);
    }).finally(() => {
      setLoading(false);
    });
    }, [startDate, endDate, type, dashboardKey]);

  if (loading) {
    return (
      <div className="card min-h-[200px]">
        <h3 className="font-bold text-lg mb-4">{t('dashboard.transactions')}</h3>
        <div className="space-y-3 animate-pulse">
          {[1,2,3].map(i => (
            <div key={i} className="h-12 bg-white/5 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  if (transactions.length === 0) return null;

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-lg">{t('dashboard.transactions')}</h3>
        <span className="text-xs text-gray-500">{transactions.length}</span>
      </div>
      <div className="space-y-2">
        {transactions.map(tx => (
          <div key={tx.id} className="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-3">
            <div className="w-8 h-8 rounded-lg bg-expense/20 flex items-center justify-center shrink-0">
              <ArrowDownLeft size={14} className="text-expense" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">
                {tx.description || t('common.no_description')}
              </p>
              <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                {tx.tags.map(tag => (
                  <span key={tag} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/5 text-[10px] font-medium text-gray-400 uppercase tracking-wider">
                    <Tags size={10} />
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className="text-sm font-bold text-expense">
                -${Math.abs(tx.amount).toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </p>
              <p className="text-[10px] text-gray-500">
                {new Date(tx.date).toLocaleDateString('es-AR')}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
