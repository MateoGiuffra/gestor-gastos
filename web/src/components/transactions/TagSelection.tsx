import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Plus, X, Tag as TagIcon } from 'lucide-react';

interface TagSelectionProps {
  tags: string[];
  onChange: (tags: string[]) => void;
}

const TagSelection: React.FC<TagSelectionProps> = ({ tags, onChange }) => {
  const { t } = useTranslation();
  const [isAdding, setIsAdding] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const handleAdd = () => {
    if (inputValue.trim() && !tags.includes(inputValue.trim())) {
      onChange([...tags, inputValue.trim()]);
      setInputValue('');
      setIsAdding(false);
    }
  };

  const handleRemove = (tag: string) => {
    onChange(tags.filter(t => t !== tag));
  };

  return (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-medium text-white/60">
        {t('transactions.modal.tags')}
      </label>
      
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <div
            key={tag}
            className="flex items-center gap-1.5 py-1.5 pl-3 pr-2 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-white group hover:bg-white/10 transition-colors"
          >
            <TagIcon size={12} className="text-white/40" />
            {tag}
            <button
              type="button"
              onClick={() => handleRemove(tag)}
              className="p-0.5 rounded-full hover:bg-red-500/20 hover:text-red-400 text-white/20 transition-colors"
            >
              <X size={12} />
            </button>
          </div>
        ))}

        {isAdding ? (
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full pl-3 pr-1 py-1 animate-in fade-in zoom-in duration-200">
            <input
              autoFocus
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAdd();
                }
                if (e.key === 'Escape') setIsAdding(false);
              }}
              className="bg-transparent border-none text-xs text-white placeholder:text-white/20 focus:outline-none w-24"
              placeholder="..."
            />
            <button
              type="button"
              onClick={handleAdd}
              className="p-1 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors"
            >
              <Plus size={12} />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setIsAdding(true)}
            className="flex items-center gap-1.5 py-1.5 px-4 bg-white/5 border border-dashed border-white/10 rounded-full text-xs font-medium text-white/40 hover:text-white hover:bg-white/10 hover:border-white/20 transition-all"
          >
            <Plus size={12} />
            {t('transactions.modal.add_tag')}
          </button>
        )}
      </div>
    </div>
  );
};

export default TagSelection;
