import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LabelList } from 'recharts';
import type { FinancialData } from '../../types';

interface ExpensesChartProps {
  data: FinancialData[];
}

const DeviationLabel = ({ x, y, width, payload }: any) => {
  const { plan, fact } = payload;
  if (!plan || plan === 0) return null;

  const deviation = ((fact - plan) / Math.abs(plan)) * 100;
  // For expenses, positive deviation (over budget) is bad (red)
  const color = deviation <= 0 ? '#4ade80' : '#f87171';
  const text = `${deviation > 0 ? '+' : ''}${deviation.toFixed(0)}%`;
  
  return (
    <text x={x + width / 2} y={y} dy={-4} fill={color} fontSize={12} textAnchor="middle">
      {text}
    </text>
  );
};

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const plan = data.plan;
    const fact = data.fact;
    const deviation = plan !== 0 ? ((fact - plan) / Math.abs(plan)) * 100 : 0;
    // For expenses, positive deviation is bad
    const deviationColor = deviation <= 0 ? 'text-green-400' : 'text-red-400';
    const formatCurrency = (value: number) => `${new Intl.NumberFormat('ru-RU').format(value)} тыс.руб`;

    return (
      <div className="bg-slate-700 p-3 border border-slate-600 rounded-md shadow-lg">
        <p className="text-white font-bold">{label}</p>
        <p className="text-yellow-600">{`План: ${formatCurrency(plan)}`}</p>
        <p className="text-amber-400">{`Факт: ${formatCurrency(fact)}`}</p>
        <p className={deviationColor}>{`Отклонение: ${deviation.toFixed(1)}%`}</p>
      </div>
    );
  }
  return null;
};

const ExpensesChart: React.FC<ExpensesChartProps> = ({ data }) => {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 20, right: 20, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
        <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
        <YAxis 
          stroke="#94a3b8" 
          fontSize={12} 
          tickLine={false} 
          axisLine={false} 
          tickFormatter={(value) => new Intl.NumberFormat('ru-RU', { notation: 'compact', compactDisplay: 'short' }).format(value as number)}
        />
        <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(100, 116, 139, 0.1)' }}/>
        <Legend wrapperStyle={{fontSize: "14px"}}/>
        <Bar dataKey="plan" fill="#ca8a04" name="План Затрат" radius={[4, 4, 0, 0]} />
        <Bar dataKey="fact" fill="#facc15" name="Факт Затрат" radius={[4, 4, 0, 0]} >
           <LabelList dataKey="fact" content={<DeviationLabel />} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default ExpensesChart;
