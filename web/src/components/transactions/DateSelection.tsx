import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Calendar as CalendarIcon } from 'lucide-react';
import { format, subDays, isSameDay } from 'date-fns';
import { es } from 'date-fns/locale';
import { useTransactions } from '../../hooks/useTransactions';

interface DateSelectionProps {
  value: Date;
  onChange: (date: Date) => void;
}

const DateSelection: React.FC<DateSelectionProps> = ({ value, onChange }) => {
  const { t } = useTranslation();
  const { getLatestDate } = useTransactions();
  const [latestDate, setLatestDate] = useState<Date | null>(null);

  useEffect(() => {
    const fetchLatest = async () => {
      const dateStr = await getLatestDate();
      if (dateStr) {
        setLatestDate(new Date(dateStr));
      }
    };
    fetchLatest();
  }, []);

  const today = new Date();
  const yesterday = subDays(today, 1);

  const presets = [
    { label: t('transactions.modal.date_actions.today'), date: today },
    { label: t('transactions.modal.date_actions.yesterday'), date: yesterday },
    ...(latestDate ? [{ label: t('transactions.modal.date_actions.latest'), date: latestDate }] : []),
  ];

  return (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-medium text-white/60">
        {t('transactions.modal.date')}
      </label>
      
      <div className="flex flex-wrap gap-2">
        {presets.map((preset) => {
          const isSelected = isSameDay(value, preset.date);
          return (
            <button
              key={preset.label}
              type="button"
              onClick={() => onChange(preset.date)}
              className={`py-2 px-4 rounded-xl text-xs font-medium transition-all border ${
                isSelected
                  ? 'bg-white/10 border-white/20 text-white shadow-lg'
                  : 'bg-white/5 border-white/5 text-white/40 hover:text-white hover:bg-white/10'
              }`}
            >
              {preset.label}
            </button>
          );
        })}

        {/* Custom Date Picker Trigger */}
        <div className="relative">
          <input
            type="date"
            value={format(value, 'yyyy-MM-dd')}
            onChange={(e) => {
              const newDate = new Date(e.target.value);
              // Adjust for timezone if needed, but native date input usually works fine for YYYY-MM-DD
              onChange(newDate);
            }}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
          <div className={`py-2 px-4 rounded-xl text-xs font-medium transition-all border flex items-center gap-2 pointer-events-none ${
            !presets.some(p => isSameDay(value, p.date))
              ? 'bg-white/10 border-white/20 text-white shadow-lg'
              : 'bg-white/5 border-white/5 text-white/40'
          }`}>
            <CalendarIcon size={14} />
            {format(value, "d 'de' MMMM", { locale: es })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DateSelection;
