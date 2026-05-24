import React from 'react';
import { useTranslation } from 'react-i18next';
import clsx from 'clsx';

export type PeriodType = 'DAY' | 'WEEK' | 'MONTH' | 'YEAR' | 'CUSTOM';

interface PeriodSelectorProps {
  activePeriod: PeriodType;
  onChange: (period: PeriodType) => void;
}

const PeriodSelector: React.FC<PeriodSelectorProps> = ({ activePeriod, onChange }) => {
  const { t } = useTranslation();

  const periods: PeriodType[] = ['DAY', 'WEEK', 'MONTH', 'YEAR', 'CUSTOM'];

  return (
    <div className="flex w-full overflow-x-auto no-scrollbar gap-2 py-2">
      {periods.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={clsx(
            "px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all",
            activePeriod === p
              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
              : "bg-[#0d150d] text-gray-500 border border-transparent hover:text-gray-300"
          )}
        >
          {t(`dashboard.periods.${p.toLowerCase()}`)}
        </button>
      ))}
    </div>
  );
};

export default PeriodSelector;
