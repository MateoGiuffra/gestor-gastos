import * as Icons from 'lucide-react';
import React, { useState } from 'react';
import { HexColorPicker } from 'react-colorful';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';
import { CategoryType } from '../../constants/categories';
import { categoryService } from '../../services/categoryService';
import Modal from '../ui/Modal';
import { IconGallery } from './IconGallery';

interface CreateCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  defaultType?: CategoryType;
}

export const CreateCategoryModal: React.FC<CreateCategoryModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  defaultType = 'EXPENSE'
}) => {
  const { t } = useTranslation();
  const [name, setName] = useState('');
  const [type, setType] = useState<CategoryType>(defaultType);
  const [icon, setIcon] = useState('HelpCircle');
  const [color, setColor] = useState('#818cf8'); // Indigo 400
  const [isSubmitting, setIsSubmitting] = useState(false);

  const IconPreview = typeof icon === 'string' && icon.endsWith('.svg')
    ? () => <img src={new URL(icon, import.meta.url).href} alt={icon} className="w-7 h-7" />
    : (Icons as any)[icon] || Icons.HelpCircle;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error(t('categories.create.validation.name_required'));
      return;
    }
    if (icon === 'HelpCircle') {
      toast.error(t('categories.create.validation.icon_required'));
      return;
    }

    try {
      setIsSubmitting(true);
      await categoryService.createCategory({
        name,
        type,
        icon,
        color
      });
      toast.success(t('categories.create.success'));
      onSuccess();
      onClose();
      // Reset form
      setName('');
      setIcon('HelpCircle');
    } catch (err: any) {
      const errorMsg = err.response?.data?.message || t('common.generic_error');
      toast.error(errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t('categories.create.title')}>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-white/60">{t('categories.create.name')}</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej: Gimnasio, Inversiones..."
            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 transition-colors"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-white/60">{t('categories.create.type')}</label>
          <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
            <button
              type="button"
              onClick={() => setType('EXPENSE')}
              className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${type === 'EXPENSE' ? 'bg-white/10 text-white shadow-sm' : 'text-white/40 hover:text-white/60'
                }`}
            >
              {t('categories.tabs.expenses')}
            </button>
            <button
              type="button"
              onClick={() => setType('INCOME')}
              className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${type === 'INCOME' ? 'bg-white/10 text-white shadow-sm' : 'text-white/40 hover:text-white/60'
                }`}
            >
              {t('categories.tabs.income')}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white/60">{t('categories.create.color')}</label>
            <div className="custom-color-picker rounded-xl overflow-hidden border border-white/10">
              <HexColorPicker color={color} onChange={setColor} style={{ width: '100%', height: '160px' }} />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white/60">{t('categories.create.preview')}</label>
            <div className="flex flex-col items-center justify-center h-[160px] bg-white/5 rounded-xl border border-white/10 border-dashed">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-3 transition-colors duration-300 shadow-lg shadow-black/20"
                style={{ backgroundColor: `${color}20`, color }}
              >
                <IconPreview size={28} />
              </div>
              <span className="text-xs font-bold text-white/80 uppercase tracking-wider">{name || 'Categoría'}</span>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-white/60">{t('categories.create.icon')}</label>
          <IconGallery onSelect={setIcon} selectedIcon={icon} />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primary hover:bg-primary-hover disabled:opacity-50 disabled:cursor-not-allowed text-slate-900 font-bold py-4 rounded-xl shadow-lg shadow-primary/20 transition-all mt-4"
        >
          {isSubmitting ? t('common.saving') : t('categories.create.submit')}
        </button>
      </form>
    </Modal>
  );
};
