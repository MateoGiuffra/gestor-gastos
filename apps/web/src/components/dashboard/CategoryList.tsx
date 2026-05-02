import React from 'react';
import { useTranslation } from 'react-i18next';
import * as Icons from 'lucide-react';

interface CategoryItem {
  id: string;
  name: string;
  icon: string | null;
  amount: number;
  percentage: number;
}

interface CategoryListProps {
  categories: CategoryItem[];
}

const CategoryList: React.FC<CategoryListProps> = ({ categories }) => {
  const { t } = useTranslation();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getIcon = (iconName: string | null) => {
    if (!iconName) return <Icons.Tag size={18} />;
    const Icon = (Icons as any)[iconName] || Icons.Tag;
    return <Icon size={18} />;
  };

  const sortedCategories = [...categories].sort((a, b) => b.amount - a.amount);

  return (
    <div className="space-y-5 mt-4">
      {sortedCategories.map((cat, index) => (
        <div key={cat.id} className="group flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-gray-400 group-hover:bg-emerald-500/10 group-hover:text-emerald-500 transition-colors">
            {getIcon(cat.icon)}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm font-bold text-gray-200 truncate">
                {cat.name}
              </span>
              <span className="text-sm font-black text-white">
                {formatCurrency(cat.amount)}
              </span>
            </div>
            
            <div className="relative h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div 
                className="absolute top-0 left-0 h-full bg-emerald-500 transition-all duration-500 ease-out"
                style={{ width: `${cat.percentage}%` }}
              />
            </div>
            
            <div className="flex justify-end mt-1">
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter">
                {cat.percentage.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>
      ))}

      {categories.length === 0 && (
        <div className="py-10 text-center">
          <p className="text-gray-500 text-sm">{t('dashboard.no_data')}</p>
        </div>
      )}
    </div>
  );
};

export default CategoryList;
