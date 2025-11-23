import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LabelList } from 'recharts';
import type { SalesData } from '../../types';

interface SalesChartProps {
  data: SalesData[];
}

const DeviationLabel = ({ x, y, width, payload }: any) => {
  const { plan, fact } = payload;
  if (!plan || plan === 0) return null;

  const deviation = ((fact - plan) / Math.abs(plan)) * 100;
  const color = deviation >= 0 ? '#4ade80' : '#f87171';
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
    const deviationColor = deviation >= 0 ? 'text-green-400' : 'text-red-400';
    const formatNumber = (value: number) => new Intl.NumberFormat('ru-RU').format(value);

    return (
      <div className="bg-slate-700 p-3 border border-slate-600 rounded-md shadow-lg">
        <p className="text-white font-bold">{label}</p>
        <p className="text-cyan-400">{`План: ${formatNumber(plan)} ${data.unit}`}</p>
        <p className="text-sky-400">{`Факт: ${formatNumber(fact)} ${data.unit}`}</p>
        <p className={deviationColor}>{`Отклонение: ${deviation.toFixed(1)}%`}</p>
      </div>
    );
  }
  return null;
};

const SalesChart: React.FC<SalesChartProps> = ({ data }) => {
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
        <Legend wrapperStyle={{fontSize: "14px"}} />
        <Bar dataKey="plan" fill="#22d3ee" name="План" radius={[4, 4, 0, 0]} />
        <Bar dataKey="fact" fill="#38bdf8" name="Факт" radius={[4, 4, 0, 0]}>
          <LabelList dataKey="fact" content={<DeviationLabel />} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default SalesChart;
