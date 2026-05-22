import React from 'react';
import { ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: React.ReactNode;
  trend?: {
    value: string | number;
    type: 'up' | 'down' | 'neutral';
  };
  description?: string;
  accent?: 'blue' | 'emerald' | 'indigo' | 'slate' | 'amber';
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  trend,
  description,
  accent = 'slate',
  className = '',
}) => {
  const accentColors = {
    blue: 'border-l-4 border-l-blue-500',
    emerald: 'border-l-4 border-l-emerald-500',
    indigo: 'border-l-4 border-l-indigo-500',
    slate: 'border border-slate-200/80',
    amber: 'border-l-4 border-l-amber-500',
  };

  return (
    <div className={`bg-white rounded-xl p-5 sm:p-6 shadow-3xs hover:shadow-2xs transition-all duration-150 relative ${accentColors[accent]} ${className}`}>
      <div className="flex justify-between items-start">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 font-sans select-none">
            {title}
          </p>
          <p className="text-xl sm:text-2xl font-bold font-mono text-slate-900 tracking-tight">
            {value}
          </p>
        </div>
        {icon && (
          <div className="p-2 sm:p-2.5 bg-slate-50 border border-slate-100 rounded-lg text-slate-500 shrink-0">
            {icon}
          </div>
        )}
      </div>

      {(trend || description) && (
        <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-slate-105/50 pt-2.5">
          {trend ? (
            <div className="flex items-center gap-1 font-mono text-xs font-semibold">
              {trend.type === 'up' && (
                <span className="text-emerald-650 bg-emerald-50 px-1.5 py-0.5 rounded-sm border border-emerald-100 flex items-center gap-0.5">
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  {trend.value}
                </span>
              )}
              {trend.type === 'down' && (
                <span className="text-rose-650 bg-rose-50 px-1.5 py-0.5 rounded-sm border border-rose-100 flex items-center gap-0.5">
                  <ArrowDownRight className="h-3.5 w-3.5 shrink-0 text-rose-500" />
                  {trend.value}
                </span>
              )}
              {trend.type === 'neutral' && (
                <span className="text-slate-500 bg-slate-50 px-1.5 py-0.5 rounded-sm border border-slate-100 flex items-center gap-0.5">
                  <Activity className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                  {trend.value}
                </span>
              )}
            </div>
          ) : <div />}
          
          {description && (
            <span className="text-[11px] sm:text-xs text-slate-400 font-normal truncate">
              {description}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default StatCard;
