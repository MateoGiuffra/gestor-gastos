import { clsx } from 'clsx';
import { Grid2X2, LayoutDashboard, ListOrdered, LogOut, Upload, WalletCards } from 'lucide-react';
import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import FloatingActionButton from './layout/FloatingActionButton';
import { LanguageSelector } from './layout/LanguageSelector';

const Layout: React.FC = () => {
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: ListOrdered, label: 'Movimientos', path: '/transactions' },
    { icon: WalletCards, label: 'Cuentas', path: '/accounts' },
    { icon: Grid2X2, label: 'Categorías', path: '/categories' },
    { icon: Upload, label: 'Importaciones', path: '/import' },
  ];

  return (
    <div className="flex h-screen bg-background text-foreground">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/10 flex flex-col p-6 hidden md:flex">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-slate-900">
            <WalletCards size={20} />
          </div>
          <span className="font-bold text-xl tracking-tight">Gastos AR</span>
        </div>

        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={clsx(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                location.pathname === item.path
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-white/60 hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon size={20} />
              {item.label}
            </Link>
          ))}
        </nav>

        <button className="flex items-center gap-3 px-4 py-3 text-white/40 hover:text-red-400 transition-colors mt-auto">
          <LogOut size={20} />
          Cerrar Sesión
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-16 border-b border-white/10 flex items-center justify-between px-8">
          <h2 className="font-semibold text-lg">
            {menuItems.find(i => i.path === location.pathname)?.label || 'App'}
          </h2>
          <div className="flex items-center gap-6">
            <LanguageSelector />
            <div className="flex items-center gap-4 border-l border-white/10 pl-6">
              <div className="text-right">
                <p className="text-sm font-medium">Usuario Demo</p>
                <p className="text-xs text-white/40 italic">Plan Free</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/10 border border-white/10" />
            </div>
          </div>
        </header>

        {/* Page Area */}
        <section className="flex-1 overflow-y-auto p-8 relative">
          <Outlet />
          <FloatingActionButton />
        </section>
      </main>
    </div>
  );
};

export default Layout;
