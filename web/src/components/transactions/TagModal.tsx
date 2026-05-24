import { X, Tags } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { TagData } from '../../services/tagService';

interface TagModalProps {
  isOpen: boolean;
  onClose: () => void;
  tags: TagData[];
  selectedTag: string;
  onSelect: (name: string) => void;
}

const TagModal: React.FC<TagModalProps> = ({ isOpen, onClose, tags, selectedTag, onSelect }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-sm bg-[#0a0f0a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
          >
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <h3 className="text-xl font-bold text-white">Filtrar por Tag</h3>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-white/5 text-white/40 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              <div className="flex flex-col gap-1">
                <button
                  onClick={() => { onSelect(''); onClose(); }}
                  className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    selectedTag === ''
                      ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/40'
                      : 'text-white/60 hover:bg-white/5 hover:text-white border border-transparent'
                  }`}
                >
                  Todos los tags
                </button>
                {tags.length === 0 && (
                  <p className="text-sm text-white/30 text-center py-8">No hay tags disponibles</p>
                )}
                {tags.map(t => (
                  <button
                    key={t.id}
                    onClick={() => { onSelect(t.name); onClose(); }}
                    className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                      selectedTag === t.name
                        ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/40'
                        : 'text-white/60 hover:bg-white/5 hover:text-white border border-transparent'
                    }`}
                  >
                    <Tags size={16} className="shrink-0" />
                    {t.name}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default TagModal;
