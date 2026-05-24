import { useAuth } from '@/context/AuthContext';
import { ArrowRight, Loader2, Lock, Mail, User as UserIcon, UserPlus } from 'lucide-react';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import FormField from './FormField';

const AuthForm = () => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');

  const { login, register, isLoading } = useAuth();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (mode === 'login') {
        await login({ email, password });
        toast.success(t('auth.login.success'), {
          description: t('auth.login.success_desc')
        });
      } else {
        await register({ email, username, password });
        toast.success(t('auth.register.success'), {
          description: t('auth.register.success_desc')
        });
      }
      navigate('/');
    } catch (err: any) {
      const data = err.response?.data;

      // Map API errorCode to a translated generic category (Validation, Server, etc)
      const errorCategory = data?.errorCode ? t(`errors.${data.errorCode}`) : t('common.generic_error');

      // Map specific error messages from the mapping record
      const detail = data?.errors?.map((e: any) => {
        // Try to translate the message, if not found use original
        const translated = t(`errors.mapping.${e.message}`);
        return translated !== `errors.mapping.${e.message}` ? translated : e.message;
      }).join('. ') || (data?.message ? (t(`errors.mapping.${data.message}`) !== `errors.mapping.${data.message}` ? t(`errors.mapping.${data.message}`) : data.message) : '');

      toast.error(errorCategory, {
        description: detail,
        duration: 5000,
      });
    }
  };

  const toggleMode = () => {
    setMode(prev => prev === 'login' ? 'register' : 'login');
  };

  return (
    <div className="w-full max-w-md p-8 rounded-3xl bg-[#0a0f0a]/40 backdrop-blur-xl border border-emerald-500/10 shadow-2xl relative overflow-hidden group">
      {/* Background Glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-emerald-500/10 blur-[100px] rounded-full group-hover:bg-emerald-500/20 transition-all duration-700" />

      <div className="relative z-10">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-emerald-50 text-shadow-glow">
            {mode === 'login' ? t('auth.login.welcome') : t('auth.register.welcome')}
          </h2>
          <p className="text-emerald-500/60 mt-2 text-sm font-medium tracking-wide">
            {mode === 'login' ? t('auth.login.subtitle') : t('auth.register.subtitle')}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {mode === 'register' && (
            <FormField
              label={t('auth.register.username')}
              type="text"
              placeholder={t('auth.register.username_placeholder')}
              icon={UserIcon}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          )}

          <FormField
            label={t(mode === 'login' ? 'auth.login.email' : 'auth.register.email')}
            type="email"
            placeholder="ejemplo@correo.com"
            icon={Mail}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <FormField
            label={t(mode === 'login' ? 'auth.login.password' : 'auth.register.password')}
            type="password"
            placeholder="••••••••"
            icon={Lock}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={8}
            showPasswordToggle
          />

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 disabled:bg-emerald-800 disabled:cursor-not-allowed text-[#050805] font-bold rounded-2xl transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.2)] hover:shadow-[0_0_30px_rgba(16,185,129,0.4)] active:scale-[0.98]"
          >
            {isLoading ? (
              <Loader2 className="animate-spin" size={20} />
            ) : (
              <>
                {mode === 'login' ? (
                  <>
                    <span>{t('auth.login.submit')}</span>
                    <ArrowRight size={18} />
                  </>
                ) : (
                  <>
                    <span>{t('auth.register.submit')}</span>
                    <UserPlus size={18} />
                  </>
                )}
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button
            onClick={toggleMode}
            disabled={isLoading}
            className="text-emerald-500/50 hover:text-emerald-400 text-xs font-semibold tracking-widest uppercase transition-colors"
          >
            {mode === 'login' ? t('auth.login.no_account') : t('auth.register.has_account')}{' '}
            <span className="text-emerald-500 ml-1">
              {mode === 'login' ? t('auth.login.register_link') : t('auth.register.login_link')}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthForm;
