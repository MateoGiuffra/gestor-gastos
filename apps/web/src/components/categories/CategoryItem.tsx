import React from 'react';
import * as Icons from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface CategoryItemProps {
  name: string;
  icon: string;
  color: string;
  isCustom: boolean;
}

export const CategoryItem: React.FC<CategoryItemProps> = ({ name, icon, color, isCustom }) => {
  const { t } = useTranslation();
  
  // Dynamic icon component
  const IconComponent = (Icons as any)[icon] || Icons.HelpCircle;
  
  // For default categories, use translation key if it exists
  const displayName = isCustom ? name : t(`category_names.${name}`, name);

  return (
    <div className="flex flex-col items-center gap-2 group cursor-pointer">
      <div 
        className="w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-lg border-2 border-transparent group-hover:border-white/10"
        style={{ 
          backgroundColor: `${color}20`, // 12% opacity background
          color: color,
          boxShadow: `0 0 20px ${color}15`
        }}
      >
        <IconComponent size={28} />
      </div>
      <span className="text-xs font-medium text-slate-400 group-hover:text-slate-200 transition-colors text-center w-full truncate px-1">
        {displayName}
      </span>
    </div>
  );
};
