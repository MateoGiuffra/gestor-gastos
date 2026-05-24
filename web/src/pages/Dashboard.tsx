import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDashboardState } from '../hooks/useDashboardState';
import TypeTabs from '../components/dashboard/TypeTabs';
import PeriodSelector from '../components/dashboard/PeriodSelector';
import DonutChart from '../components/dashboard/DonutChart';
import CategoryList from '../components/dashboard/CategoryList';
import { TransactionList } from '../components/dashboard/TransactionList';
import CustomPeriodModal from '../components/dashboard/CustomPeriodModal';
import { RefreshCw, Filter } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { t } = useTranslation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const {
    activeType, setActiveType,
    activePeriod, setActivePeriod,
    customRange, setCustomRange,
    data, isLoading, refresh
  } = useDashboardState();

  const handlePeriodChange = (period: any) => {
    if (period === 'CUSTOM') {
      setIsModalOpen(true);
    } else {
      setActivePeriod(period);
    }
  };

  const handleApplyCustom = (start: Date, end: Date) => {
    setCustomRange({ start, end });
    setActivePeriod('CUSTOM');
  };

  return (
    <div className="space-y-6">
      {/* Header with Type Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="w-full md:w-64">
          <TypeTabs activeType={activeType} onChange={setActiveType} />
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={() => refresh()}
            className="p-2 bg-white/5 rounded-lg text-gray-400 hover:text-white transition-colors"
            title={t('common.refresh')}
          >
            <RefreshCw size={18} className={isLoading ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {/* Period Navigation */}
      <div className="bg-[#0d150d] rounded-2xl p-4 border border-white/5 shadow-inner">
        <PeriodSelector activePeriod={activePeriod} onChange={handlePeriodChange} />
        
        <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none">
              {t('dashboard.period_label')}
            </span>
            <span className="text-sm font-bold text-white mt-1 capitalize">
              {data?.period.label || '...'}
            </span>
          </div>
          
          {activePeriod === 'CUSTOM' && (
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors bg-emerald-400/5 px-3 py-1.5 rounded-lg border border-emerald-400/10"
            >
              <Filter size={14} />
              {t('dashboard.custom_range.edit')}
            </button>
          )}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Visualization Card */}
        <div className="card flex flex-col items-center justify-center min-h-[400px] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
          
          {isLoading ? (
             <div className="animate-pulse flex flex-col items-center">
                <div className="w-56 h-56 rounded-full border-8 border-white/5 flex items-center justify-center">
                   <div className="w-32 h-32 rounded-full bg-white/5" />
                </div>
                <div className="mt-8 w-32 h-6 bg-white/5 rounded-full" />
                <div className="mt-2 w-20 h-4 bg-white/5 rounded-full" />
             </div>
          ) : data ? (
            <DonutChart data={data.categories} totalAmount={data.totalAmount} />
          ) : (
            <div className="text-center space-y-2">
              <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-4">
                <RefreshCw size={24} className="text-red-500/50" />
              </div>
              <p className="text-gray-500 font-medium">{t('common.error_loading')}</p>
              <button onClick={() => refresh()} className="text-emerald-400 text-sm hover:underline">
                {t('common.retry')}
              </button>
            </div>
          )}
        </div>

        {/* Breakdown Card */}
        <div className="card min-h-[400px] flex flex-col">
          <h3 className="font-bold text-lg mb-6 flex items-center justify-between">
            {t('dashboard.categories')}
            {!isLoading && data && (
              <span className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-md border border-emerald-400/20">
                {data.categories.length}
              </span>
            )}
          </h3>
          
          <div className="flex-1 overflow-y-auto no-scrollbar pr-1">
            {isLoading ? (
              <div className="space-y-6">
                {[1, 2, 3, 4, 5].map(i => (
                  <div key={i} className="flex items-center gap-4 animate-pulse">
                    <div className="w-10 h-10 rounded-xl bg-white/5" />
                    <div className="flex-1 space-y-3">
                      <div className="flex justify-between">
                        <div className="h-4 bg-white/5 rounded w-1/3" />
                        <div className="h-4 bg-white/5 rounded w-1/4" />
                      </div>
                      <div className="h-2 bg-white/5 rounded w-full" />
                    </div>
                  </div>
                ))}
              </div>
            ) : data ? (
              <CategoryList categories={data.categories} />
            ) : null}
          </div>
        </div>
      </div>

      {/* Transaction List */}
      {data && (
        <TransactionList
          startDate={data.period.startDate}
          endDate={data.period.endDate}
          type={activeType}
        />
      )}

      {/* Modals */}
      <CustomPeriodModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onApply={handleApplyCustom}
        initialStart={customRange?.start}
        initialEnd={customRange?.end}
      />
    </div>
  );
};

export default Dashboard;
