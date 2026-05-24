import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';

interface CustomPeriodModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (start: Date, end: Date) => void;
  initialStart?: Date;
  initialEnd?: Date;
}

const CustomPeriodModal: React.FC<CustomPeriodModalProps> = ({ 
  isOpen, onClose, onApply, initialStart, initialEnd 
}) => {
  const { t } = useTranslation();
  const [start, setStart] = useState(initialStart ? initialStart.toISOString().split('T')[0] : '');
  const [end, setEnd] = useState(initialEnd ? initialEnd.toISOString().split('T')[0] : '');

  if (!isOpen) return null;

  const handleApply = () => {
    if (start && end) {
      onApply(new Date(start), new Date(end));
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-[#0d150d] w-full max-w-sm rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-white/5">
          <h3 className="font-bold text-gray-200">{t('dashboard.custom_range.title')}</h3>
          <button onClick={onClose} className="p-1 hover:bg-white/5 rounded-full transition-colors">
            <X size={20} className="text-gray-500" />
          </button>
        </div>
        
        <div className="p-6 space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              {t('dashboard.custom_range.start')}
            </label>
            <input 
              type="date" 
              value={start}
              onChange={(e) => setStart(e.target.value)}
              className="w-full bg-[#1a2b1a] border border-white/5 rounded-lg p-3 text-sm text-gray-200 focus:outline-none focus:border-emerald-500/50"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
              {t('dashboard.custom_range.end')}
            </label>
            <input 
              type="date" 
              value={end}
              onChange={(e) => setEnd(e.target.value)}
              className="w-full bg-[#1a2b1a] border border-white/5 rounded-lg p-3 text-sm text-gray-200 focus:outline-none focus:border-emerald-500/50"
            />
          </div>

          <button
            onClick={handleApply}
            disabled={!start || !end}
            className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 disabled:hover:bg-emerald-500 text-black font-bold rounded-xl transition-all shadow-lg shadow-emerald-500/20"
          >
            {t('dashboard.custom_range.apply')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomPeriodModal;
