import React from 'react';
// FIX: Import 'Cell' from 'recharts' to resolve reference error.
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine, LabelList, Cell } from 'recharts';
import type { FinancialData } from '../../types';

interface ProfitChartProps {
  data: FinancialData[];
}

const DeviationLabel = ({ x, y, width, value, payload }: any) => {
  const { plan, fact } = payload;
  if (plan === 0 && fact === 0) return null;
  
  if (plan === 0) {
    const diff = fact - plan;
    const color = diff >= 0 ? '#4ade80' : '#f87171';
    return (
       <text x={x + width / 2} y={y} dy={fact >= 0 ? -4 : 16} fill={color} fontSize={12} textAnchor="middle">
        {diff >= 0 ? '+' : ''}{new Intl.NumberFormat('ru-RU').format(diff)}
       </text>
    )
  };

  const deviation = ((fact - plan) / Math.abs(plan)) * 100;
  const color = deviation >= 0 ? '#4ade80' : '#f87171';
  const text = `${deviation >= 0 ? '+' : ''}${deviation.toFixed(0)}%`;
  
  const dy = fact >= 0 ? -4 : 16;

  return (
    <text x={x + width / 2} y={y} dy={dy} fill={color} fontSize={12} textAnchor="middle">
      {text}
    </text>
  );
};


const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const plan = data.plan;
    const fact = data.fact;

    const deviation = plan !== 0 ? ((fact - plan) / Math.abs(plan)) * 100 : (fact > 0 ? Infinity : -Infinity);
    const deviationText = isFinite(deviation) ? `${deviation.toFixed(1)}%` : `(с 0)`;

    const deviationColor = fact >= plan ? 'text-green-400' : 'text-red-400';
    const formatCurrency = (value: number) => `${new Intl.NumberFormat('ru-RU').format(value)} тыс.руб`;
    
    return (
      <div className="bg-slate-700 p-3 border border-slate-600 rounded-md shadow-lg">
        <p className="text-white font-bold">{label}</p>
        <p className="text-slate-400">{`План: ${formatCurrency(plan)}`}</p>
        <p style={{ color: fact >= 0 ? '#4ade80' : '#f87171' }}>{`Факт: ${formatCurrency(fact)}`}</p>
        <p className={deviationColor}>{`Отклонение: ${deviationText}`}</p>
      </div>
    );
  }
  return null;
};

const ProfitChart: React.FC<ProfitChartProps> = ({ data }) => {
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
        <ReferenceLine y={0} stroke="#64748b" />
        <Bar dataKey="plan" fill="#64748b" name="План" radius={[4, 4, 0, 0]} />
        <Bar dataKey="fact" name="Факт" radius={[4, 4, 0, 0]}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.fact >= 0 ? '#4ade80' : '#f87171'} />
          ))}
          <LabelList dataKey="fact" content={<DeviationLabel />} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default ProfitChart;