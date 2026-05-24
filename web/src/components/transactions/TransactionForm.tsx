import React, { useState } from 'react';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';
import { useAccountContext } from '../../context/AccountContext';
import { useTransactions } from '../../hooks/useTransactions';
import { useRefetch } from '../../context/RefetchContext';
import AmountInput from './AmountInput';
import CategorySelection from './CategorySelection';
import DateSelection from './DateSelection';
import TagSelection from './TagSelection';

interface TransactionFormProps {
  type: 'EXPENSE' | 'INCOME';
  onSuccess: () => void;
  onCancel: () => void;
}

const TransactionForm: React.FC<TransactionFormProps> = ({ type, onSuccess, onCancel }) => {
  const { t } = useTranslation();
  const { createTransaction, loading: submitting } = useTransactions();
  const { activeAccount } = useAccountContext();
  const { refetchDashboard } = useRefetch();

  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [date, setDate] = useState(new Date());
  const [tags, setTags] = useState<string[]>([]);
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    const numericAmount = parseFloat(amount);
    if (!amount || isNaN(numericAmount) || numericAmount <= 0) {
      newErrors.amount = t('transactions.modal.validation.amount_positive');
    }
    if (!categoryId) {
      newErrors.categoryId = t('transactions.modal.validation.category_required');
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (!activeAccount) {
      toast.error(t('accounts.no_active_account'));
      return;
    }

    try {
      await createTransaction({
        amount: parseFloat(amount),
        type,
        categoryId,
        accountId: activeAccount.id,
        date,
        tags,
        description: description.trim() || undefined
      });
      toast.success(t('transactions.modal.success') || 'Transacción registrada');
      refetchDashboard();
      onSuccess();
    } catch (err) {
      // Error is handled in hook/toast
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8 pb-4">
      {/* Amount Input */}
      <AmountInput
        value={amount}
        onChange={setAmount}
        error={errors.amount}
        type={type}
      />

      {/* Category Selection */}
      <CategorySelection
        type={type}
        selectedId={categoryId}
        onSelect={(id) => {
          setCategoryId(id);
          setErrors(prev => ({ ...prev, categoryId: '' }));
        }}
      />
      {errors.categoryId && (
        <span className="text-xs text-red-400 -mt-6">{errors.categoryId}</span>
      )}

      {/* Date Selection */}
      <DateSelection value={date} onChange={setDate} />

      {/* Tag Selection */}
      <TagSelection tags={tags} onChange={setTags} />

      {/* Comment */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-white/60">
          {t('transactions.modal.comment')}
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="..."
          maxLength={2000}
          rows={3}
          className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-white/10 transition-all resize-none"
        />
        <div className="text-[10px] text-white/20 text-right">
          {description.length}/2000
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-4 px-6 rounded-2xl bg-white/5 text-white font-semibold hover:bg-white/10 transition-all"
        >
          {t('transactions.modal.cancel')}
        </button>
        <button
          type="submit"
          disabled={submitting}
          className={`flex-1 py-4 px-6 rounded-2xl font-bold text-white shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed ${type === 'EXPENSE'
              ? 'bg-red-500 hover:bg-red-600 shadow-red-500/20'
              : 'bg-green-500 hover:bg-green-600 shadow-green-500/20'
            }`}
        >
          {submitting ? t('common.saving') : t('transactions.modal.save')}
        </button>
      </div>
    </form>
  );
};

export default TransactionForm;
