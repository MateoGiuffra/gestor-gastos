import React, { useState } from 'react';
import { Plus, X, ArrowUpRight, ArrowDownLeft, Wallet } from 'lucide-react';
import clsx from 'clsx';
import { useTranslation } from 'react-i18next';
import TransactionModal from '../transactions/TransactionModal';

const FloatingActionButton: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<'EXPENSE' | 'INCOME'>('EXPENSE');
  const { t } = useTranslation();

  const actions = [
    { 
      icon: ArrowUpRight, 
      label: t('dashboard.actions.new_income'), 
      color: 'bg-secondary', 
      onClick: () => {
        setModalType('INCOME');
        setModalOpen(true);
      } 
    },
    { 
      icon: ArrowDownLeft, 
      label: t('dashboard.actions.new_expense'), 
      color: 'bg-white/15', 
      onClick: () => {
        setModalType('EXPENSE');
        setModalOpen(true);
      } 
    },
    { icon: Wallet, label: t('dashboard.actions.new_account'), color: 'bg-primary', onClick: () => {} },
  ];

  return (
    <>
      <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end gap-4">
        {/* Action Menu */}
        {isOpen && (
          <div className="flex flex-col items-end gap-3 animate-in fade-in slide-in-from-bottom-4 duration-200">
            {actions.map((action, i) => (
              <div key={i} className="flex items-center gap-3 group">
                 <span className="bg-[#0d150d] text-white text-xs font-bold px-3 py-1.5 rounded-lg border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity shadow-2xl">
                   {action.label}
                 </span>
                 <button
                   onClick={() => { action.onClick(); setIsOpen(false); }}
                    className={clsx(
                      "w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform",
                      action.color,
                      action.color === 'bg-primary' ? 'text-slate-900' : 'text-white'
                    )}
                 >
                   <action.icon size={20} />
                 </button>
              </div>
            ))}
          </div>
        )}

        {/* Main FAB */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={clsx(
            "w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95",
            isOpen ? "bg-white text-black rotate-45" : "bg-primary text-slate-900 shadow-primary/20"
          )}
        >
          <Plus size={24} className={clsx("transition-transform duration-300", isOpen && "rotate-45")} />
        </button>

        {/* Overlay */}
        {isOpen && (
          <div 
            className="fixed inset-0 -z-10 bg-black/40 backdrop-blur-[2px] transition-all"
            onClick={() => setIsOpen(false)}
          />
        )}
      </div>

      <TransactionModal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)} 
        defaultType={modalType}
      />
    </>
  );
};

export default FloatingActionButton;