import React from 'react';
import { useTranslation } from 'react-i18next';

interface AmountInputProps {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type: 'EXPENSE' | 'INCOME';
}

const AmountInput: React.FC<AmountInputProps> = ({ value, onChange, error, type }) => {
  const { t } = useTranslation();
  const MAX_AMOUNT = 999999999.99;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let newValue = e.target.value.replace(/[^0-9.,]/g, '');
    
    // Replace comma with dot for internal handling
    newValue = newValue.replace(',', '.');
    
    // Ensure only one dot
    const parts = newValue.split('.');
    if (parts.length > 2) {
      newValue = parts[0] + '.' + parts.slice(1).join('');
    }
    
    // Limit decimal places to 2
    if (parts[1] && parts[1].length > 2) {
      newValue = parts[0] + '.' + parts[1].substring(0, 2);
    }

    const numericValue = parseFloat(newValue);
    if (!isNaN(numericValue) && numericValue > MAX_AMOUNT) return;

    // Convert back to display format (optional, or keep as is)
    onChange(newValue);
  };

  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-medium text-white/60">
        {t('transactions.modal.amount')}
      </label>
      <div className="relative group">
        <div className={`absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-bold transition-colors ${
          type === 'EXPENSE' ? 'text-red-400' : 'text-green-400'
        }`}>
          $
        </div>
        <input
          type="text"
          inputMode="decimal"
          value={value.replace('.', ',')} // Display with comma
          onChange={(e) => {
            // Internally we handle dot, but we show comma
            const val = e.target.value.replace(',', '.');
            const syntheticEvent = { ...e, target: { ...e.target, value: val } };
            handleChange(syntheticEvent as any);
          }}
          placeholder="0,00"
          className={`w-full bg-white/5 border border-white/10 rounded-2xl py-6 pl-10 pr-6 text-4xl font-bold text-white placeholder:text-white/10 focus:outline-none focus:ring-2 transition-all ${
            type === 'EXPENSE' 
              ? 'focus:ring-red-500/50 focus:border-red-500/50' 
              : 'focus:ring-green-500/50 focus:border-green-500/50'
          } ${error ? 'border-red-500/50 ring-2 ring-red-500/20' : ''}`}
        />
      </div>
      {error && (
        <span className="text-xs text-red-400 mt-1">{error}</span>
      )}
    </div>
  );
};

export default AmountInput;
