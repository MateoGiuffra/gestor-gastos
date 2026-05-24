import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { useTranslation } from 'react-i18next';

interface CategoryData {
  id: string;
  name: string;
  amount: number;
  percentage: number;
}

interface DonutChartProps {
  data: CategoryData[];
  totalAmount: number;
}

const COLORS = [
  '#818cf8', // indigo-400
  '#2dd4bf', // teal-400
  '#f59e0b', // amber-500
  '#a78bfa', // violet-400
  '#fb923c', // orange-400
  '#38bdf8', // sky-400
  '#f472b6', // pink-400
  '#fb7185', // rose-400
];

const DonutChart: React.FC<DonutChartProps> = ({ data, totalAmount }) => {
  const { t } = useTranslation();

  const formattedTotal = new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: 'ARS',
    maximumFractionDigits: 0,
  }).format(totalAmount);

  return (
    <div className="relative w-full h-64 flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={75}
            outerRadius={100}
            paddingAngle={5}
            dataKey="amount"
            stroke="none"
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#12121a', 
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px',
              fontSize: '12px'
            }}
            itemStyle={{ color: '#fff' }}
          />
        </PieChart>
      </ResponsiveContainer>
      
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-gray-500 text-xs font-semibold uppercase tracking-widest">
          {t('dashboard.total')}
        </span>
        <span className="text-2xl font-black text-white mt-1">
          {formattedTotal}
        </span>
      </div>
    </div>
  );
};

export default DonutChart;
