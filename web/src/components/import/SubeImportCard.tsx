import { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Bus, Upload, FileText, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { subeService, SubeUploadResult } from '../../services/subeService';
import { useAccountContext } from '../../context/AccountContext';

export const SubeImportCard = () => {
  const { t } = useTranslation();
  const { accounts, activeAccount } = useAccountContext();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [accountId, setAccountId] = useState(activeAccount?.id || '');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SubeUploadResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile(f);
      setResult(null);
      setError(null);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const f = e.dataTransfer.files?.[0];
    if (f && f.name.endsWith('.pdf')) {
      setFile(f);
      setResult(null);
      setError(null);
    } else {
      toast.error(t('import.sube.pdf_only'));
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleSubmit = async () => {
    if (!file) {
      toast.error(t('import.sube.select_file'));
      return;
    }
    if (!accountId) {
      toast.error(t('import.sube.select_account'));
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await subeService.uploadPdf(file, accountId);
      setResult(res);
      toast.success(t('import.sube.success', { count: res.created }));
    } catch (err: any) {
      const msg = err.response?.data?.message || t('common.generic_error');
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setResult(null);
    setError(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="bg-[#0d150d] rounded-2xl border border-white/5 p-6 space-y-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
          <Bus className="text-indigo-400" size={20} />
        </div>
        <div>
          <h3 className="font-semibold text-white">SUBE</h3>
          <p className="text-sm text-gray-400">{t('import.sube.description')}</p>
        </div>
      </div>

      {/* Drop zone */}
      {!result && (
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-white/10 rounded-xl p-8 text-center cursor-pointer hover:border-indigo-500/50 transition-colors"
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf"
            onChange={handleFileChange}
            className="hidden"
          />
          {file ? (
            <div className="flex items-center justify-center gap-2 text-indigo-400 max-w-full">
              <FileText size={20} className="shrink-0" />
              <span className="text-sm font-medium truncate max-w-[220px]" title={file.name}>{file.name}</span>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 text-gray-400">
              <Upload size={24} />
              <span className="text-sm">{t('import.sube.dropzone')}</span>
              <span className="text-xs text-gray-500">PDF {t('import.sube.max_size')}</span>
            </div>
          )}
        </div>
      )}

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

      {/* Submit / Reset */}
      {!result && file && accountId && (
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-primary hover:bg-primary-hover disabled:opacity-50 text-slate-900 font-semibold rounded-xl py-2.5 flex items-center justify-center gap-2 transition-colors"
        >
          {loading ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <Upload size={18} />
          )}
          {loading ? t('common.processing') : t('import.sube.upload')}
        </button>
      )}

      {/* Result */}
      {result && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-indigo-400">
            <CheckCircle2 size={20} />
            <span className="font-semibold">{t('import.sube.result_title')}</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-indigo-500/10 rounded-xl p-3 text-center">
              <div className="text-2xl font-bold text-indigo-400">{result.created}</div>
              <div className="text-xs text-gray-400">{t('import.sube.created')}</div>
            </div>
            {result.skipped > 0 && (
              <div className="bg-yellow-500/10 rounded-xl p-3 text-center">
                <div className="text-2xl font-bold text-yellow-400">{result.skipped}</div>
                <div className="text-xs text-gray-400">{t('import.sube.skipped')}</div>
              </div>
            )}
          </div>
          {result.warnings.length > 0 && (
            <div className="bg-yellow-500/10 rounded-xl p-3 space-y-1">
              <div className="flex items-center gap-1 text-yellow-400 text-xs font-semibold mb-1">
                <AlertCircle size={14} />
                {t('import.sube.warnings')}
              </div>
              {result.warnings.map((w, i) => (
                <p key={i} className="text-xs text-gray-400">{w}</p>
              ))}
            </div>
          )}
          <button
            onClick={handleReset}
            className="w-full bg-white/5 hover:bg-white/10 text-white rounded-xl py-2.5 text-sm transition-colors"
          >
            {t('import.sube.upload_another')}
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
