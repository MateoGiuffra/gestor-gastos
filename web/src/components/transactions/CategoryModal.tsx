import React from 'react';
import { useTranslation } from 'react-i18next';
import Modal from '../ui/Modal';
import * as Icons from 'lucide-react';
import { useCategories, Category } from '../../hooks/useCategories';

interface CategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'EXPENSE' | 'INCOME';
  onSelect: (id: string) => void;
  selectedId?: string;
}

const CategoryModal: React.FC<CategoryModalProps> = ({ isOpen, onClose, type, onSelect, selectedId }) => {
  const { t } = useTranslation();
  const { categories } = useCategories();
  
  const list = type === 'EXPENSE' ? categories.expense : categories.income;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t('transactions.modal.all_categories')}>
      <div className="grid grid-cols-4 gap-y-6 gap-x-2 py-4 max-h-[60vh] overflow-y-auto pr-2 scrollbar-hide">
        {list.map((category) => {
          const IconComponent = (Icons as any)[category.icon] || Icons.HelpCircle;
          const isSelected = selectedId === category.id;
          const displayName = category.isCustom ? category.name : t(`category_names.${category.name}`, category.name);

          return (
            <button
              key={category.id}
              onClick={() => {
                onSelect(category.id);
                onClose();
              }}
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              <div 
                className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isSelected ? 'scale-110 border-2 border-white' : 'hover:scale-105'
                }`}
                style={{ 
                  backgroundColor: isSelected ? category.color : `${category.color}20`,
                  color: isSelected ? '#ffffff' : category.color
                }}
              >
                <IconComponent size={20} />
              </div>
              <span className={`text-[10px] font-medium text-center w-full truncate ${
                isSelected ? 'text-white' : 'text-white/40 group-hover:text-white/60'
              }`}>
                {displayName}
              </span>
            </button>
          );
        })}
      </div>
    </Modal>
  );
};

export default CategoryModal;
