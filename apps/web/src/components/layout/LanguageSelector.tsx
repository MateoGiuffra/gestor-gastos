import React from 'react';
import { useTranslation } from 'react-i18next';
import { Languages } from 'lucide-react';
import { clsx } from 'clsx';

export const LanguageSelector: React.FC = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'es' ? 'en' : 'es';
    i18n.changeLanguage(newLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className={clsx(
        "flex items-center gap-2 px-3 py-1.5 rounded-full transition-all duration-300",
        "bg-white/5 hover:bg-white/10 border border-white/10 hover:border-emerald-500/50",
        "text-sm font-medium text-emerald-100/70 hover:text-emerald-400",
        "backdrop-blur-sm"
      )}
      title={i18n.language === 'es' ? 'Switch to English' : 'Cambiar a Español'}
    >
      <Languages size={16} className="text-emerald-500/80" />
      <span className="uppercase">{i18n.language}</span>
    </button>
  );
};
