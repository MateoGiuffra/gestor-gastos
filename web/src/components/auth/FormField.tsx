import { clsx, type ClassValue } from 'clsx';
import { LucideIcon } from 'lucide-react';
import React, { InputHTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}


interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon: LucideIcon;
  error?: string;
  showPasswordToggle?: boolean;
}

const FormField = ({ label, icon: Icon, error, className, showPasswordToggle, type, ...props }: FormFieldProps) => {
  const [showPassword, setShowPassword] = React.useState(false);
  const isPassword = type === 'password';
  return (
    <div className="flex flex-col gap-1.5 w-full">
      <label className="text-xs font-medium text-emerald-500/70 ml-1 uppercase tracking-wider">
        {label}
      </label>
      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none transition-colors group-focus-within:text-emerald-400 text-emerald-500/40">
          <Icon size={18} />
        </div>
        <input
          {...props}
          type={isPassword && showPasswordToggle ? (showPassword ? 'text' : 'password') : type}
          className={cn(
            "block w-full pl-10 pr-3 py-2.5 bg-[#0a0f0a]/50 border border-emerald-500/10 rounded-xl text-emerald-50 placeholder-emerald-500/20",
            "focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/40",
            "transition-all duration-200",
            error && "border-red-500/50 focus:ring-red-500/10 focus:border-red-500/60",
            className
          )}
        />
        {isPassword && showPasswordToggle && (
          <button
            type="button"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            onClick={() => setShowPassword((v) => !v)}
            className="absolute inset-y-0 right-0 pr-3 flex items-center bg-transparent border-none cursor-pointer text-emerald-500/40 hover:text-emerald-400"
            tabIndex={-1}
          >
            {showPassword ? (
              <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17.94 17.94A10.06 10.06 0 0 1 12 20c-5 0-9.27-3.11-11-8 1.21-3.06 3.6-5.64 6.61-7.11M1 1l22 22" /><path d="M9.53 9.53A3.5 3.5 0 0 0 12 15.5c1.93 0 3.5-1.57 3.5-3.5a3.5 3.5 0 0 0-5.97-2.47" /></svg>
            ) : (
              <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><ellipse cx="12" cy="12" rx="10" ry="6" /><circle cx="12" cy="12" r="3" /></svg>
            )}
          </button>
        )}
      </div>
      {error && (
        <span className="text-[10px] text-red-400/80 ml-1 font-medium">
          {error}
        </span>
      )}
    </div>
  );
};

export default FormField;
