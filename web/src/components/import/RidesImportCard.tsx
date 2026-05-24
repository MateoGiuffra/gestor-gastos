import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Car, Import, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { rideService, RideImportResult } from '../../services/rideService';
import { useAccountContext } from '../../context/AccountContext';

type DateMode = 'yesterday' | 'last7' | 'thisMonth' | 'custom';

function formatDate(d: Date): string {
  return d.toISOString();
}

function todayStart(): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

export const RidesImportCard = () => {
  const { t } = useTranslation();
  const { accounts, activeAccount } = useAccountContext();

  const [accountId, setAccountId] = useState(activeAccount?.id || '');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<RideImportResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [dateMode, setDateMode] = useState<DateMode>('yesterday');
  const [customStart, setCustomStart] = useState('');
  const [customEnd, setCustomEnd] = useState('');

  const today = useMemo(() => todayStart(), []);

  const dateRange = useMemo((): { from: string; to: string } => {
    if (dateMode === 'yesterday') {
      const start = new Date(today);
      start.setDate(start.getDate() - 1);
      const end = new Date(start);
      end.setHours(23, 59, 59, 999);
      return { from: formatDate(start), to: formatDate(end) };
    }
    if (dateMode === 'last7') {
      const start = new Date(today);
      start.setDate(start.getDate() - 7);
      const end = new Date(today);
      end.setHours(23, 59, 59, 999);
      return { from: formatDate(start), to: formatDate(end) };
    }
    if (dateMode === 'thisMonth') {
      const start = new Date(today.getFullYear(), today.getMonth(), 1);
      const end = new Date(today);
      end.setHours(23, 59, 59, 999);
      return { from: formatDate(start), to: formatDate(end) };
    }
    const start = customStart ? new Date(customStart + 'T00:00:00') : today;
    const end = customEnd ? new Date(customEnd + 'T23:59:59') : new Date(today);
    end.setHours(23, 59, 59, 999);
    return { from: formatDate(start), to: formatDate(end) };
  }, [dateMode, customStart, customEnd, today]);

  const handleImport = async () => {
    if (!accountId) {
      toast.error(t('import.sube.select_account'));
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await rideService.importRides(accountId, dateRange);
      setResult(res);
      toast.success(t('import.rides.success', { created: res.created, skipped: res.skipped }));
    } catch (err: any) {
      const msg = err.response?.data?.message || t('common.generic_error');
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  const btnClass = (mode: DateMode) =>
    `px-3 py-1.5 text-xs rounded-lg border transition-colors ${
      dateMode === mode
        ? 'bg-indigo-500/20 border-indigo-500/50 text-indigo-400'
        : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20 hover:text-white'
    }`;

  return (
    <div className="bg-[#0d150d] rounded-2xl border border-white/5 p-6 space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
          <Car className="text-indigo-400" size={20} />
        </div>
        <div>
          <h3 className="font-semibold text-white">Uber / DiDi</h3>
          <p className="text-sm text-gray-400">{t('import.rides.description')}</p>
        </div>
      </div>

      {/* Account selector */}
      {!result && (
        <div>
          <label className="block text-sm text-gray-400 mb-1.5">{t('import.sube.account_label')}</label>
          <select
            value={accountId}
            onChange={(e) => setAccountId(e.target.value)}
            className="w-full bg-black/30 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-indigo-500/50"
          >
            <option value="">{t('import.sube.select_account_placeholder')}</option>
            {accounts.map((a) => (
              <option key={a.id} value={a.id}>
                {a.name} ({a.type})
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Date range selector */}
      {!result && (
        <div>
          <label className="block text-sm text-gray-400 mb-2">{t('import.rides.date_range')}</label>
          <div className="flex flex-wrap gap-2">
            <button onClick={() => setDateMode('yesterday')} className={btnClass('yesterday')}>
              {t('import.rides.yesterday')}
            </button>
            <button onClick={() => setDateMode('last7')} className={btnClass('last7')}>
              {t('import.rides.last_7_days')}
            </button>
            <button onClick={() => setDateMode('thisMonth')} className={btnClass('thisMonth')}>
              {t('import.rides.this_month')}
            </button>
            <button onClick={() => setDateMode('custom')} className={btnClass('custom')}>
              {t('import.rides.custom')}
            </button>
          </div>

          {dateMode === 'custom' && (
            <div className="flex gap-3 mt-3">
              <div className="flex-1">
                <label className="block text-xs text-gray-500 mb-1">{t('import.rides.from')}</label>
                <input
                  type="date"
                  value={customStart}
                  onChange={(e) => setCustomStart(e.target.value)}
                  className="w-full bg-black/30 border border-white/10 rounded-lg px-3 py-1.5 text-white text-sm focus:outline-none focus:border-indigo-500/50"
                />
              </div>
              <div className="flex-1">
                <label className="block text-xs text-gray-500 mb-1">{t('import.rides.to')}</label>
                <input
                  type="date"
                  value={customEnd}
                  onChange={(e) => setCustomEnd(e.target.value)}
                  className="w-full bg-black/30 border border-white/10 rounded-lg px-3 py-1.5 text-white text-sm focus:outline-none focus:border-indigo-500/50"
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* Import button */}
      {!result && accountId && (
        <button
          onClick={handleImport}
          disabled={loading || (dateMode === 'custom' && (!customStart || !customEnd))}
          className="w-full bg-primary hover:bg-primary-hover disabled:opacity-50 text-slate-900 font-semibold rounded-xl py-2.5 flex items-center justify-center gap-2 transition-colors"
        >
          {loading ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <Import size={18} />
          )}
          {loading ? t('common.processing') : t('import.rides.import')}
        </button>
      )}

      {/* Result */}
      {result && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-indigo-400">
            <CheckCircle2 size={20} />
            <span className="font-semibold">{t('import.rides.result_title')}</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-indigo-500/10 rounded-xl p-3 text-center">
              <div className="text-2xl font-bold text-indigo-400">{result.created}</div>
              <div className="text-xs text-gray-400">{t('import.rides.created')}</div>
            </div>
            {result.skipped > 0 && (
              <div className="bg-yellow-500/10 rounded-xl p-3 text-center">
                <div className="text-2xl font-bold text-yellow-400">{result.skipped}</div>
                <div className="text-xs text-gray-400">{t('import.rides.skipped')}</div>
              </div>
            )}
          </div>
          <button
            onClick={handleReset}
            className="w-full bg-white/5 hover:bg-white/10 text-white rounded-xl py-2.5 text-sm transition-colors"
          >
            {t('import.rides.import_again')}
          </button>
        </div>
      )}

      {/* Error */}
      {error && !result && (
        <div className="bg-red-500/10 rounded-xl p-3 flex items-start gap-2">
          <AlertCircle size={16} className="text-red-400 mt-0.5 shrink-0" />
          <div>
            <p className="text-sm text-red-400">{error}</p>
            <button onClick={handleReset} className="text-xs text-gray-400 hover:text-white mt-1 transition-colors">
              {t('common.retry')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
