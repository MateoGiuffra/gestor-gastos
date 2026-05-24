import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus } from 'lucide-react';
import { clsx } from 'clsx';
import { useCategories } from '../hooks/useCategories';
import { CategoryGrid } from '../components/categories/CategoryGrid';
import { CreateCategoryModal } from '../components/categories/CreateCategoryModal';

const Categories: React.FC = () => {
  const { t } = useTranslation();
  const { categories, loading, refresh } = useCategories();
  const [activeTab, setActiveTab] = useState<'expense' | 'income'>('expense');
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 w-fit">
          <button
            onClick={() => setActiveTab('expense')}
            className={clsx(
              "px-6 py-2 rounded-lg text-sm font-bold transition-all duration-300",
              activeTab === 'expense' 
                ? "bg-primary text-slate-900 shadow-lg shadow-primary/20" 
                : "text-white/40 hover:text-white/70"
            )}
          >
            {t('categories.tabs.expenses')}
          </button>
          <button
            onClick={() => setActiveTab('income')}
            className={clsx(
              "px-6 py-2 rounded-lg text-sm font-bold transition-all duration-300",
              activeTab === 'income' 
                ? "bg-primary text-slate-900 shadow-lg shadow-primary/20" 
                : "text-white/40 hover:text-white/70"
            )}
          >
            {t('categories.tabs.income')}
          </button>
        </div>

        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white px-4 py-2 rounded-xl border border-white/10 transition-all group w-fit"
        >
          <div className="w-6 h-6 rounded-lg bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-slate-900 transition-all">
            <Plus size={16} />
          </div>
          <span className="text-sm font-medium">{t('categories.create.title')}</span>
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-64 text-white/20 italic">
          {t('common.loading')}
        </div>
      ) : (
        <div className="min-h-[400px]">
          <CategoryGrid categories={categories[activeTab]} />
        </div>
      )}

      <CreateCategoryModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={refresh}
        defaultType={activeTab.toUpperCase() as any}
      />
    </div>
  );
};

export default Categories;
