
import React from 'react';

interface MetricCardProps {
  label: string;
  value: string | number;
  suffix?: string;
  color?: string;
  icon?: React.ReactNode;
}

export const MetricCard: React.FC<MetricCardProps> = ({ label, value, suffix, color = "blue", icon }) => {
  return (
    <div className="bg-slate-900/50 border border-slate-800 p-5 rounded-2xl flex items-center gap-4 transition-all hover:border-slate-700 shadow-xl shadow-black/20">
      {icon && (
        <div className={`p-3 rounded-xl bg-${color}-500/10 text-${color}-400`}>
          {icon}
        </div>
      )}
      <div>
        <p className="text-slate-400 text-sm font-medium uppercase tracking-wider">{label}</p>
        <div className="flex items-baseline gap-1 mt-1">
          <span className="text-2xl font-bold text-white mono">{value}</span>
          {suffix && <span className="text-slate-500 text-sm font-semibold">{suffix}</span>}
        </div>
      </div>
    </div>
  );
};
