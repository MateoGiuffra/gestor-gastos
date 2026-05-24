import React from 'react';
import { Wallet } from 'lucide-react';
import AuthForm from '@/components/auth/AuthForm';
import { LanguageSelector } from '@/components/layout/LanguageSelector';

const Login: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#050805] flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-emerald-600/5 rounded-full blur-[100px]" />
      </div>
      
      <div className="absolute top-6 right-6 z-50">
        <LanguageSelector />
      </div>

      <div className="relative z-10 w-full max-w-md flex flex-col items-center gap-8">
        <div className="text-center animate-fade-in-down">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-[2.5rem] bg-emerald-500/10 text-emerald-500 mb-6 border border-emerald-500/20 shadow-[0_0_40px_rgba(16,185,129,0.1)]">
            <Wallet size={40} className="drop-shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
          </div>
          <h1 className="text-4xl font-black tracking-tighter text-emerald-50 mb-2">
            GESTOR <span className="text-emerald-500">GASTOS</span>
          </h1>
          <p className="text-emerald-500/40 text-xs font-bold uppercase tracking-[0.2em]">
            Precisión Financiera • Argentina
          </p>
        </div>

        <AuthForm />

        <p className="text-center text-[10px] text-emerald-500/20 font-medium uppercase tracking-widest mt-4">
          Seguridad de grado bancario integrada con Supabase
        </p>
      </div>
    </div>
  );
};

export default Login;
