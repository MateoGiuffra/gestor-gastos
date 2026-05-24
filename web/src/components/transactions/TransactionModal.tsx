import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Modal from '../ui/Modal';
import TransactionForm from './TransactionForm';

interface TransactionModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultType?: 'EXPENSE' | 'INCOME';
}

const TransactionModal: React.FC<TransactionModalProps> = ({ 
  isOpen, 
  onClose, 
  defaultType = 'EXPENSE' 
}) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<'EXPENSE' | 'INCOME'>(defaultType);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={t('transactions.modal.title')}
    >
      <div className="flex flex-col gap-6">
        {/* Tabs */}
        <div className="flex p-1 bg-white/5 rounded-xl border border-white/10">
          <button
            type="button"
            onClick={() => setActiveTab('EXPENSE')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'EXPENSE'
                ? 'bg-white/10 text-foreground border border-white/20'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            {t('transactions.modal.tabs.expense')}
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('INCOME')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'INCOME'
                ? 'bg-secondary/15 text-secondary border border-secondary/30'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            {t('transactions.modal.tabs.income')}
          </button>
        </div>

        <TransactionForm 
          type={activeTab} 
          onSuccess={onClose}
          onCancel={onClose}
        />
      </div>
    </Modal>
  );
};

export default TransactionModal;
