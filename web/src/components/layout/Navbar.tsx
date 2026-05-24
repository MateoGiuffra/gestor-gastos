import React from "react";
import { useAuth } from "../../context/AuthContext";
import { useAccountContext } from "../../context/AccountContext";
import { Link, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";

export const Navbar: React.FC = () => {
  const { user, logout, isInitializing: loading } = useAuth();
  const { activeAccount } = useAccountContext();
  const { t } = useTranslation();
  const location = useLocation();

  if (loading) return null;

  const isAccountsPage = location.pathname === '/accounts';

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/" className="text-white font-bold text-lg">GestorGastos</Link>
      </div>
      <div className="nav-links" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {user && (
          <>
            {/* Active Account Pill */}
            <Link
              to="/accounts"
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all border ${
                isAccountsPage
                  ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400'
                  : 'bg-white/5 border-white/10 text-white/60 hover:border-emerald-500/30 hover:text-emerald-400'
              }`}
              style={{ textDecoration: 'none' }}
            >
              <span>💳</span>
              <span>{activeAccount?.name || t('accounts.no_account')}</span>
            </Link>
            <button onClick={logout} className="btn-secondary">
              {t('common.logout')}
            </button>
          </>
        )}
        {!user && (
          <>
            <Link to="/login" className="nav-link" style={{ textDecoration: 'none' }}>
              {t('auth.login.submit')}
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};
