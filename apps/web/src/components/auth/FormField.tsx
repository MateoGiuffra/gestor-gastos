import React, { InputHTMLAttributes } from 'react';
import { LucideIcon } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface FormFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon: LucideIcon;
  error?: string;
}

const FormField = ({ label, icon: Icon, error, className, ...props }: FormFieldProps) => {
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
          className={cn(
            "block w-full pl-10 pr-3 py-2.5 bg-[#0a0f0a]/50 border border-emerald-500/10 rounded-xl text-emerald-50 placeholder-emerald-500/20",
            "focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/40",
            "transition-all duration-200",
            error && "border-red-500/50 focus:ring-red-500/10 focus:border-red-500/60",
            className
          )}
        />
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
