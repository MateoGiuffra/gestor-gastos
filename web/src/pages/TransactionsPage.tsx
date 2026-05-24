import { useState, useEffect, useCallback, useRef } from 'react';
import { Search, X, Tags, ChevronLeft, ChevronRight, Filter, HelpCircle } from 'lucide-react';
import * as Icons from 'lucide-react';
import { transactionService, PaginatedTransactionsResult } from '../services/transactionService';
import { tagService, TagData } from '../services/tagService';
import { useCategories } from '../hooks/useCategories';
import CategoryModal from '../components/transactions/CategoryModal';
import TagModal from '../components/transactions/TagModal';

const CATEGORY_ICONS: Record<string, string> = {
  TRANSPORTE: '🚗',
  COMIDA: '🍔',
  SALUD: '🏥',
  EDUCACION: '📚',
  ENTRETENIMIENTO: '🎬',
  SERVICIOS: '💡',
  VIVIENDA: '🏠',
  ROPA: '👕',
  VIAJES: '✈️',
  SUPERMERCADO: '🛒',
  TRABAJO: '💼',
  REGALOS: '🎁',
  OTROS: '📦',
  SALARIO: '💰',
  INVERSIONES: '📈',
  FREELANCE: '💻',
};

const CategoryIconDisplay = ({ icon, name, size = 24, className }: { icon?: string | null; name: string; size?: number; className?: string }) => {
  if (!icon) {
    return <span className={className}>{CATEGORY_ICONS[name.toUpperCase()] || '📂'}</span>;
  }
  if (icon.endsWith('.svg')) {
    return <img src={icon} style={{ width: size, height: size }} alt="" className={className} />;
  }
  const LucideIcon = (Icons as any)[icon] || HelpCircle;
  return <LucideIcon size={size} className={className} />;
};

const TransactionsPage = () => {
  const { categories } = useCategories();
  const [data, setData] = useState<PaginatedTransactionsResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [userTags, setUserTags] = useState<TagData[]>([]);

  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'EXPENSE' | 'INCOME' | ''>('');
  const [categoryId, setCategoryId] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [page, setPage] = useState(1);
  const [sortField, setSortField] = useState<'date' | 'amount'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const [showFilters, setShowFilters] = useState(false);
  const [catModalOpen, setCatModalOpen] = useState(false);
  const [tagModalOpen, setTagModalOpen] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    tagService.getTags().then(setUserTags).catch(() => {});
  }, []);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 300);
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
  }, [search]);

  const fetchTransactions = useCallback(async () => {
    setLoading(true);
    try {
      const result = await transactionService.searchTransactions({
        search: debouncedSearch || undefined,
        type: typeFilter || undefined,
        categoryId: categoryId || undefined,
        tag: selectedTag || undefined,
        page,
        limit: 20,
        sortField,
        sortOrder,
      });
      setData(result);
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, typeFilter, categoryId, selectedTag, page, sortField, sortOrder]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  const clearFilters = () => {
    setSearch('');
    setDebouncedSearch('');
    setTypeFilter('');
    setCategoryId('');
    setSelectedTag('');
    setPage(1);
    searchRef.current?.focus();
  };

  const hasActiveFilters = search || typeFilter || categoryId || selectedTag;

  const selectedCategory = categories.all.find(c => c.id === categoryId);

  const formatAmount = (amount: number) => {
    return `$${Math.abs(amount).toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-white">Movimientos</h1>
          <p className="text-sm text-white/40 mt-1">
            {data ? `${data.pagination.total} movimientos encontrados` : 'Busca y filtra tus movimientos'}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white transition-colors"
            >
              <X size={14} />
              Limpiar filtros
            </button>
          )}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium transition-all ${
              showFilters || hasActiveFilters
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                : 'bg-white/5 border-white/10 text-white/60 hover:border-white/20'
            }`}
          >
            <Filter size={16} />
            Filtros
          </button>
        </div>
      </div>

      {/* Search + Type Tabs row */}
      <div className="space-y-3 mb-4">
        <div className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            ref={searchRef}
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por descripción o tag..."
            className="w-full bg-white/5 border border-white/10 rounded-2xl pl-11 pr-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all"
          />
          {search && (
            <button
              onClick={() => { setSearch(''); setDebouncedSearch(''); }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Type tabs — always visible */}
        <div className="flex gap-1.5">
          {(['', 'EXPENSE', 'INCOME'] as const).map((val) => (
            <button
              key={val}
              onClick={() => { setTypeFilter(val); setPage(1); }}
              className={`flex-1 py-2.5 rounded-xl text-sm font-bold border transition-all ${
                typeFilter === val
                  ? val === 'EXPENSE'
                    ? 'bg-expense/15 border-expense/40 text-expense'
                    : val === 'INCOME'
                      ? 'bg-income/15 border-income/40 text-income'
                      : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                  : 'bg-white/5 border-white/10 text-white/40 hover:border-white/20 hover:text-white/60'
              }`}
            >
              {val === '' ? 'Todos' : val === 'EXPENSE' ? 'Gastos' : 'Ingresos'}
            </button>
          ))}
        </div>
      </div>

      {/* Filters Panel */}
      {showFilters && (
        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 mb-4 space-y-4">
          {/* Sort row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-white/40 uppercase tracking-wider">Ordenar por</label>
              <div className="flex gap-1.5">
                <button
                  onClick={() => {
                    if (sortField === 'date') setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc');
                    else { setSortField('date'); setSortOrder('desc'); }
                  }}
                  className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    sortField === 'date'
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                      : 'bg-white/5 border-white/10 text-white/40 hover:border-white/20'
                  }`}
                >
                  Fecha {sortField === 'date' ? (sortOrder === 'desc' ? '↓' : '↑') : ''}
                </button>
                <button
                  onClick={() => {
                    if (sortField === 'amount') setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc');
                    else { setSortField('amount'); setSortOrder('desc'); }
                  }}
                  className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    sortField === 'amount'
                      ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                      : 'bg-white/5 border-white/10 text-white/40 hover:border-white/20'
                  }`}
                >
                  Monto {sortField === 'amount' ? (sortOrder === 'desc' ? '↓' : '↑') : ''}
                </button>
              </div>
            </div>

            {/* Category picker button */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-white/40 uppercase tracking-wider">Categoría</label>
              <button
                onClick={() => setCatModalOpen(true)}
                className="flex items-center gap-2 px-4 py-3 rounded-xl border bg-white/5 border-white/10 hover:border-white/20 transition-all w-full"
              >
                {selectedCategory ? (
                  <>
                    <CategoryIconDisplay icon={selectedCategory.icon} name={selectedCategory.name} size={18} />
                    <span className="text-white text-sm font-medium">{selectedCategory.name}</span>
                  </>
                ) : (
                  <span className="text-white/40 text-sm">Todas las categorías</span>
                )}
                <span className="text-white/20 ml-auto">▼</span>
              </button>
            </div>
          </div>

          {/* Tag picker button */}
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-white/40 uppercase tracking-wider">Tag</label>
            <button
              onClick={() => setTagModalOpen(true)}
              className="flex items-center gap-2 px-4 py-3 rounded-xl border bg-white/5 border-white/10 hover:border-white/20 transition-all w-full sm:w-auto"
            >
              <Tags size={16} className="text-white/40" />
              {selectedTag ? (
                <span className="text-white text-sm font-medium">{selectedTag}</span>
              ) : (
                <span className="text-white/40 text-sm">Todos los tags</span>
              )}
              <span className="text-white/20 ml-auto">▼</span>
            </button>
          </div>
        </div>
      )}

      {/* Modals */}
      <CategoryModal
        isOpen={catModalOpen}
        onClose={() => setCatModalOpen(false)}
        type={typeFilter || 'EXPENSE'}
        selectedId={categoryId}
        onSelect={(id) => { setCategoryId(id); setPage(1); setCatModalOpen(false); }}
      />
      <TagModal
        isOpen={tagModalOpen}
        onClose={() => setTagModalOpen(false)}
        tags={userTags}
        selectedTag={selectedTag}
        onSelect={(name) => { setSelectedTag(name); setPage(1); }}
      />

      {/* Total Amount Bar */}
      {data && data.totalAmount !== 0 && (
        <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-3 mb-4 flex items-center justify-between">
          <span className="text-sm text-white/60 font-medium">Total de movimientos filtrados</span>
          <span className={`text-lg font-bold ${data.totalAmount >= 0 ? 'text-income' : 'text-expense'}`}>
            {data.totalAmount >= 0 ? '+' : '-'}{formatAmount(data.totalAmount)}
          </span>
        </div>
      )}

      {/* Transaction List */}
      {loading ? (
        <div className="space-y-2">
          {[1, 2, 3, 4, 5].map(i => (
            <div key={i} className="h-16 bg-white/5 rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : data && data.transactions.length > 0 ? (
        <>
          <div className="space-y-2">
            {data.transactions.map((tx) => {
              const category = categories.all.find(c => c.id === tx.categoryId);
              const isExpense = tx.type === 'EXPENSE';
              return (
                <div
                  key={tx.id}
                  className="flex items-center gap-4 p-4 bg-white/5 hover:bg-white/8 border border-white/10 hover:border-white/20 rounded-2xl transition-all cursor-default"
                >
                  {/* Category icon — hero */}
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 text-xl ${
                    isExpense ? 'bg-expense/15' : 'bg-income/15'
                  }`}>
                    <CategoryIconDisplay
                      icon={category?.icon}
                      name={category?.name || ''}
                      size={24}
                      className={isExpense ? 'text-expense' : 'text-income'}
                    />
                  </div>

                  {/* Center: amount + description */}
                  <div className="flex-1 min-w-0">
                    <p className={`text-base font-bold ${isExpense ? 'text-expense' : 'text-income'}`}>
                      {isExpense ? '-' : '+'}{formatAmount(tx.amount)}
                    </p>
                    <p className="text-xs text-white/40 truncate mt-0.5">
                      {tx.description || 'Sin descripción'}
                    </p>
                    {tx.tags.length > 0 && (
                      <div className="flex items-center gap-1 mt-1.5 flex-wrap">
                        {tx.tags.map(tagName => (
                          <span
                            key={tagName}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/5 text-[10px] font-medium text-gray-400 uppercase tracking-wider"
                          >
                            <Tags size={10} />
                            {tagName}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right: date */}
                  <div className="text-right shrink-0">
                    <p className="text-xs text-white/50 font-medium">
                      {new Date(tx.date).toLocaleDateString('es-AR', {
                        day: '2-digit', month: 'short'
                      })}
                    </p>
                    <p className="text-[10px] text-white/20">
                      {new Date(tx.date).toLocaleDateString('es-AR', {
                        year: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Pagination */}
          {data.pagination.totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-6">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page <= 1}
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <ChevronLeft size={16} />
              </button>

              {(() => {
                const pages: (number | string)[] = [];
                const tp = data.pagination.totalPages;
                const cp = page;

                pages.push(1);
                if (cp > 3) pages.push('...');
                for (let i = Math.max(2, cp - 1); i <= Math.min(tp - 1, cp + 1); i++) {
                  pages.push(i);
                }
                if (cp < tp - 2) pages.push('...');
                if (tp > 1) pages.push(tp);

                return pages.map((p, i) =>
                  typeof p === 'string' ? (
                    <span key={`ellipsis-${i}`} className="text-white/30 text-sm px-1">...</span>
                  ) : (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`min-w-[36px] h-9 rounded-xl text-sm font-semibold transition-all ${
                        p === page
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                          : 'bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {p}
                    </button>
                  )
                );
              })()}

              <button
                onClick={() => setPage(p => Math.min(data.pagination.totalPages, p + 1))}
                disabled={page >= data.pagination.totalPages}
                className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}

          <p className="text-center text-xs text-white/30 mt-3">
            Página {data.pagination.page} de {data.pagination.totalPages} ({data.pagination.total} movimientos)
          </p>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-white/30">
          <Search size={40} className="mb-4 opacity-50" />
          <p className="text-sm font-medium">
            {hasActiveFilters ? 'No se encontraron movimientos con esos filtros' : 'No hay movimientos registrados'}
          </p>
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="mt-3 text-xs text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              Limpiar filtros
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default TransactionsPage;
