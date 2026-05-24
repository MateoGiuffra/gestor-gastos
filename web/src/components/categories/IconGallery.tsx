import { clsx } from 'clsx';
import { Search } from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { assetService } from '../../services/assetService';

interface IconGalleryProps {
  onSelect: (iconName: string) => void;
  selectedIcon?: string;
}

export const IconGallery: React.FC<IconGalleryProps> = ({ onSelect, selectedIcon }) => {
  const { t } = useTranslation();
  const [icons, setIcons] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  console.log('IconGallery state:', { icons, search, loading, selectedIcon });

  useEffect(() => {
    const fetchIcons = async () => {
      try {
        const iconList = await assetService.getIcons();
        console.log('Icon list fetched from service:', iconList);
        setIcons(iconList);
      } catch (err) {
        console.error('Failed to fetch icons:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchIcons();
  }, []);

  const filteredIcons = useMemo(() => {
    console.log('Calculating filteredIcons. Current search:', search);
    if (search) {
      const s = search.toLowerCase();
      const result = icons.filter(name => name.toLowerCase().includes(s));
      console.log('Filtered result:', result);
      return result;
    }
    console.log('No search term, returning all icons.');
    return icons;
  }, [icons, search]);

  return (
    <div className="flex flex-col gap-4 h-[400px]">
      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/20" size={18} />
          <input
            type="text"
            placeholder={t('categories.icons.search')}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-primary/50 transition-colors"
          />
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 bg-white/5 rounded-xl border border-white/10 overflow-y-auto relative min-h-[200px] p-2">
        {loading ? (
          <div className="w-full h-full flex items-center justify-center text-white/20 italic">
            {t('common.loading')}
          </div>
        ) : filteredIcons.length === 0 ? (
          <div className="w-full h-full flex items-center justify-center text-white/20 italic">
            {t('categories.icons.no_results')}
          </div>
        ) : (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(48px,1fr))] gap-2">
            {filteredIcons.map((iconPath) => (
              <button
                key={iconPath}
                type="button"
                onClick={() => onSelect(iconPath)}
                className={clsx(
                  "w-full h-12 flex items-center justify-center rounded-lg border transition-all duration-200",
                  selectedIcon === iconPath
                    ? "bg-primary/20 border-primary text-primary shadow-sm shadow-primary/20"
                    : "bg-white/5 border-white/10 text-white/40 hover:bg-white/10 hover:text-white"
                )}
                title={iconPath.split('/').pop()?.replace('.svg', '')}
              >
                <img
                  src={new URL(iconPath, import.meta.url).href}
                  alt={iconPath}
                  className="w-6 h-6"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
