import React from 'react';
import { LucideIcon } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  unit: string;
  icon: LucideIcon;
  trend?: number; // percentage
  colorClass?: string;
  subValue?: string;
}

const KPICard: React.FC<KPICardProps> = ({ 
  title, 
  value, 
  unit, 
  icon: Icon, 
  trend, 
  colorClass = "text-blue-600",
  subValue 
}) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6 flex flex-col justify-between hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-lg bg-slate-50 ${colorClass} bg-opacity-10`}>
          <Icon className={`w-6 h-6 ${colorClass}`} />
        </div>
        {trend !== undefined && (
          <span className={`text-xs font-bold px-2 py-1 rounded-full ${trend >= 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {trend > 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">{title}</p>
        <div className="flex items-baseline mt-1 space-x-1">
          <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
          <span className="text-sm text-slate-500 font-medium">{unit}</span>
        </div>
        {subValue && (
          <p className="text-xs text-slate-400 mt-2 border-t pt-2 border-slate-100">{subValue}</p>
        )}
      </div>
    </div>
  );
};

export default KPICard;