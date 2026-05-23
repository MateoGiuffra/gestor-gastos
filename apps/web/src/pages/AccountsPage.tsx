import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAccountContext, Account } from '../context/AccountContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

const ACCOUNT_TYPE_ICONS: Record<string, string> = {
  CASH: '💵',
  BANK: '🏦',
  WALLET: '👛',
};

const AccountsPage: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { accounts, activeAccount, loading, setActiveAccount, createAccount, deleteAccount } =
    useAccountContext();

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newType, setNewType] = useState('CASH');
  const [newBalance, setNewBalance] = useState('');
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleSelect = (account: Account) => {
    setActiveAccount(account);
    toast.success(t('accounts.selected', { name: account.name }));
    navigate('/');
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setCreating(true);
    try {
      await createAccount(newName.trim(), newType, newBalance ? Number(newBalance) : undefined);
      toast.success(t('accounts.create_success'));
      setShowCreateModal(false);
      setNewName('');
      setNewType('CASH');
      setNewBalance('');
    } catch {
      toast.error(t('accounts.create_error'));
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (account: Account) => {
    if (account.isMain) {
      toast.error(t('accounts.cannot_delete_main'));
      return;
    }
    if (accounts.length <= 1) {
      toast.error(t('accounts.cannot_delete_last'));
      return;
    }
    if (!confirm(t('accounts.confirm_delete', { name: account.name }))) return;
    setDeletingId(account.id);
    try {
      await deleteAccount(account.id);
      toast.success(t('accounts.delete_success'));
    } catch {
      toast.error(t('accounts.delete_error'));
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#050805] px-4 py-8 max-w-lg mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">{t('accounts.title')}</h1>
          <p className="text-sm text-white/40 mt-1">{t('accounts.subtitle')}</p>
        </div>
        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold px-4 py-2.5 rounded-2xl transition-all shadow-lg shadow-emerald-500/20"
        >
          <span className="text-base">+</span>
          {t('accounts.add_account')}
        </button>
      </div>

      {/* Account List */}
      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="w-8 h-8 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {accounts.map((account) => {
            const isActive = activeAccount?.id === account.id;
            return (
              <div
                key={account.id}
                onClick={() => handleSelect(account)}
                className={`relative flex items-center gap-4 p-5 rounded-3xl border cursor-pointer transition-all ${
                  isActive
                    ? 'bg-emerald-500/10 border-emerald-500/40 shadow-lg shadow-emerald-500/10'
                    : 'bg-white/5 border-white/10 hover:bg-white/8 hover:border-white/20'
                }`}
              >
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 ${
                    isActive ? 'bg-emerald-500/20' : 'bg-white/8'
                  }`}
                >
                  {ACCOUNT_TYPE_ICONS[account.type] || '💳'}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-white font-semibold truncate">{account.name}</span>
                    {account.isMain && (
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-medium">
                        {t('accounts.main_badge')}
                      </span>
                    )}
                    {isActive && (
                      <span className="text-[10px] bg-white/10 text-white/60 px-2 py-0.5 rounded-full font-medium">
                        {t('accounts.active_badge')}
                      </span>
                    )}
                  </div>
                  <p className={`text-lg font-bold mt-0.5 ${account.balance >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                    $ {account.balance.toLocaleString('es-AR', { minimumFractionDigits: 2 })}
                  </p>
                </div>

                {/* Delete button (not for main) */}
                {!account.isMain && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(account);
                    }}
                    disabled={deletingId === account.id}
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-white/30 hover:text-red-400 hover:bg-red-500/10 transition-all flex-shrink-0"
                  >
                    {deletingId === account.id ? (
                      <div className="w-4 h-4 border border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    )}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Create Account Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-[#0d150d] border border-white/10 rounded-3xl w-full max-w-md p-6 shadow-2xl">
            <h2 className="text-xl font-bold text-white mb-6">{t('accounts.create_title')}</h2>
            <form onSubmit={handleCreate} className="flex flex-col gap-4">
              {/* Name */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-white/60">{t('accounts.create_name_label')}</label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder={t('accounts.create_name_placeholder')}
                  maxLength={50}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all"
                />
              </div>

              {/* Type */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-white/60">{t('accounts.create_type_label')}</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['CASH', 'BANK', 'WALLET'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setNewType(type)}
                      className={`flex flex-col items-center gap-1.5 py-3 rounded-2xl border text-sm font-medium transition-all ${
                        newType === type
                          ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-400'
                          : 'bg-white/5 border-white/10 text-white/50 hover:border-white/20'
                      }`}
                    >
                      <span className="text-xl">{ACCOUNT_TYPE_ICONS[type]}</span>
                      {t(`accounts.types.${type.toLowerCase()}`)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Initial Balance */}
              <div className="flex flex-col gap-2">
                <label className="text-sm font-medium text-white/60">{t('accounts.create_balance_label')}</label>
                <input
                  type="number"
                  value={newBalance}
                  onChange={(e) => setNewBalance(e.target.value)}
                  placeholder="0"
                  min="0"
                  step="0.01"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-emerald-500/30 transition-all"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-3 mt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 py-3.5 rounded-2xl bg-white/5 text-white/70 font-semibold hover:bg-white/10 transition-all"
                >
                  {t('common.cancel')}
                </button>
                <button
                  type="submit"
                  disabled={creating || !newName.trim()}
                  className="flex-1 py-3.5 rounded-2xl bg-emerald-500 text-white font-bold hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-emerald-500/20"
                >
                  {creating ? t('common.saving') : t('accounts.create_submit')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountsPage;
