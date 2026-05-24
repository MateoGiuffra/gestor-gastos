import React from 'react';
import { useTranslation } from 'react-i18next';
import clsx from 'clsx';

interface TypeTabsProps {
  activeType: 'EXPENSE' | 'INCOME';
  onChange: (type: 'EXPENSE' | 'INCOME') => void;
}

const TypeTabs: React.FC<TypeTabsProps> = ({ activeType, onChange }) => {
  const { t } = useTranslation();

  return (
    <div className="flex w-full bg-white/5 p-1 rounded-xl">
      <button
        onClick={() => onChange('EXPENSE')}
        className={clsx(
          "flex-1 py-2 text-sm font-bold rounded-lg transition-all duration-200",
          activeType === 'EXPENSE'
            ? "bg-white/10 text-foreground shadow-sm"
            : "text-gray-500 hover:text-gray-300"
        )}
      >
        {t('dashboard.movements_type.expenses').toUpperCase()}
      </button>
      <button
        onClick={() => onChange('INCOME')}
        className={clsx(
          "flex-1 py-2 text-sm font-bold rounded-lg transition-all duration-200",
          activeType === 'INCOME'
            ? "bg-white/10 text-foreground shadow-sm"
            : "text-gray-500 hover:text-gray-300"
        )}
      >
        {t('dashboard.movements_type.income').toUpperCase()}
      </button>
    </div>
  );
};

export default TypeTabs;
