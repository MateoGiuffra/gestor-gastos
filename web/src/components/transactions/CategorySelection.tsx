import React, { useMemo, useState } from 'react';
import * as Icons from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useCategories, Category } from '../../hooks/useCategories';
import { Plus } from 'lucide-react';
import CategoryModal from './CategoryModal';

interface CategorySelectionProps {
  type: 'EXPENSE' | 'INCOME';
  selectedId?: string;
  onSelect: (id: string) => void;
}

const PRIORITY_NAMES = [
  'Transporte',
  'Salud',
  'Alimentación',
  'Ocio',
  'Educación',
  'Café',
  'Casa',
];

const CategorySelection: React.FC<CategorySelectionProps> = ({ type, selectedId, onSelect }) => {
  const { t } = useTranslation();
  const { categories } = useCategories();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const displayedCategories = useMemo(() => {
    const list = type === 'EXPENSE' ? categories.expense : categories.income;

    if (type === 'INCOME') return list;

    // For EXPENSE, show priorities first (matched by name on global/default categories)
    const priorities = list.filter(c => !c.isCustom && PRIORITY_NAMES.includes(c.name));
    priorities.sort((a, b) => PRIORITY_NAMES.indexOf(a.name) - PRIORITY_NAMES.indexOf(b.name));

    return priorities;
  }, [categories, type]);

  const renderCategory = (category: Category) => {
    const IconComponent = (Icons as any)[category.icon] || Icons.HelpCircle;
    const isSelected = selectedId === category.id;
    const displayName = category.isCustom ? category.name : t(`category_names.${category.name}`, category.name);

    return (
      <button
        key={category.id}
        type="button"
        onClick={() => onSelect(category.id)}
        className="flex flex-col items-center gap-2 group cursor-pointer"
      >
        <div 
          className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 ${
            isSelected 
              ? 'scale-110 border-2 border-white' 
              : 'hover:scale-105 border-2 border-transparent hover:border-white/10'
          }`}
          style={{ 
            backgroundColor: isSelected ? category.color : `${category.color}20`,
            color: isSelected ? '#ffffff' : category.color,
            boxShadow: isSelected ? `0 0 20px ${category.color}40` : `0 0 20px ${category.color}15`
          }}
        >
          <IconComponent size={24} />
        </div>
        <span className={`text-[10px] font-medium transition-colors text-center w-full truncate px-1 ${
          isSelected ? 'text-white' : 'text-white/40 group-hover:text-white/60'
        }`}>
          {displayName}
        </span>
      </button>
    );
  };

  return (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-medium text-white/60">
        {t('transactions.modal.category')}
      </label>
      <div className="grid grid-cols-4 gap-4">
        {displayedCategories.map(renderCategory)}
        
        {/* More button */}
        {type === 'EXPENSE' && (
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="flex flex-col items-center gap-2 group cursor-pointer"
          >
            <div className="w-14 h-14 rounded-full bg-white/5 border-2 border-dashed border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/20 transition-all hover:scale-105">
              <Plus size={24} />
            </div>
            <span className="text-[10px] font-medium text-white/40 transition-colors">
              {t('transactions.modal.more_categories')}
            </span>
          </button>
        )}
      </div>

      <CategoryModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        type={type}
        selectedId={selectedId}
        onSelect={onSelect}
      />
    </div>
  );
};

export default CategorySelection;
