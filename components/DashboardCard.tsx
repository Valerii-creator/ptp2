import React from 'react';

interface DashboardCardProps {
  title: string;
  description?: string;
  totalValue?: string;
  totalLabel?: string;
  children: React.ReactNode;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, description, totalValue, totalLabel, children }) => {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl shadow-lg p-4 sm:p-6">
      <div className="flex flex-wrap justify-between items-start gap-2 mb-4">
        <div>
          <h2 className="text-lg font-semibold text-white">{title}</h2>
          {description && <p className="text-sm text-slate-400">{description}</p>}
        </div>
        {totalValue && (
          <div className="text-right">
             <p className="text-2xl font-bold text-cyan-400">{totalValue}</p>
             {totalLabel && <p className="text-sm font-medium text-green-400">{totalLabel}</p>}
          </div>
        )}
      </div>
      <div className="h-72 w-full">
        {children}
      </div>
    </div>
  );
};

export default DashboardCard;
