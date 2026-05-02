import { 
  Heart, 
  Gamepad2, 
  Home, 
  Coffee, 
  GraduationCap, 
  Gift, 
  Utensils, 
  Users, 
  Repeat, 
  Bus, 
  Dumbbell, 
  FileText, 
  Smartphone, 
  MoreHorizontal,
  Wallet,
  TrendingUp
} from 'lucide-react';

export type CategoryType = 'EXPENSE' | 'INCOME';

export interface DefaultCategory {
  id: string; // Used for identifying hardcoded items
  name: string; // Translation key
  icon: string;
  color: string;
  type: CategoryType;
}

export const DEFAULT_EXPENSE_CATEGORIES: DefaultCategory[] = [
  { id: 'def-salud', name: 'Salud', icon: 'Heart', color: '#ef4444', type: 'EXPENSE' }, // red-500
  { id: 'def-ocio', name: 'Ocio', icon: 'Gamepad2', color: '#f59e0b', type: 'EXPENSE' }, // amber-500
  { id: 'def-casa', name: 'Casa', icon: 'Home', color: '#3b82f6', type: 'EXPENSE' }, // blue-500
  { id: 'def-cafe', name: 'Café', icon: 'Coffee', color: '#92400e', type: 'EXPENSE' }, // amber-800
  { id: 'def-educacion', name: 'Educación', icon: 'GraduationCap', color: '#6366f1', type: 'EXPENSE' }, // indigo-500
  { id: 'def-regalos', name: 'Regalos', icon: 'Gift', color: '#ec4899', type: 'EXPENSE' }, // pink-500
  { id: 'def-alimentacion', name: 'Alimentación', icon: 'Utensils', color: '#22c55e', type: 'EXPENSE' }, // green-500
  { id: 'def-familia', name: 'Familia', icon: 'Users', color: '#06b6d4', type: 'EXPENSE' }, // cyan-500
  { id: 'def-rutina', name: 'Rutina', icon: 'Repeat', color: '#64748b', type: 'EXPENSE' }, // slate-500
  { id: 'def-transporte', name: 'Transporte', icon: 'Bus', color: '#f97316', type: 'EXPENSE' }, // orange-500
  { id: 'def-gimnasio', name: 'Gimnasio', icon: 'Dumbbell', color: '#f43f5e', type: 'EXPENSE' }, // rose-500
  { id: 'def-monotributo', name: 'Monotributo', icon: 'FileText', color: '#10b981', type: 'EXPENSE' }, // emerald-500
  { id: 'def-celular', name: 'Celular', icon: 'Smartphone', color: '#8b5cf6', type: 'EXPENSE' }, // violet-500
  { id: 'def-otros-g', name: 'Otros', icon: 'MoreHorizontal', color: '#94a3b8', type: 'EXPENSE' }, // slate-400
];

export const DEFAULT_INCOME_CATEGORIES: DefaultCategory[] = [
  { id: 'def-salario', name: 'Salario', icon: 'Wallet', color: '#22c55e', type: 'INCOME' }, // green-500
  { id: 'def-interes', name: 'Interés', icon: 'TrendingUp', color: '#14b8a6', type: 'INCOME' }, // teal-500
  { id: 'def-otros-i', name: 'Otros', icon: 'MoreHorizontal', color: '#94a3b8', type: 'INCOME' }, // slate-400
];

export const ALL_DEFAULT_CATEGORIES = [...DEFAULT_EXPENSE_CATEGORIES, ...DEFAULT_INCOME_CATEGORIES];
