import React from 'react';
import { ShieldAlert, Info, HelpCircle } from 'lucide-react';

interface SafetyNoticeProps {
  variant?: 'warning' | 'info' | 'sidebar';
  className?: string;
}

export const SafetyNotice: React.FC<SafetyNoticeProps> = ({ variant = 'warning', className = '' }) => {
  const isSidebar = variant === 'sidebar';

  const styles = {
    warning: 'bg-amber-50/70 border border-amber-200 text-amber-900',
    info: 'bg-slate-100/90 border border-slate-200 text-slate-800',
    sidebar: 'bg-white border border-slate-200 shadow-2xs text-slate-700',
  };

  return (
    <div className={`rounded-xl p-4 sm:p-5 font-sans ${styles[variant]} ${className}`}>
      <div className="flex gap-3 items-start">
        <div className={`mt-0.5 shrink-0 p-1 rounded-lg ${
          isSidebar ? 'bg-amber-50 text-amber-600 border border-amber-100' : 'text-current'
        }`}>
          {variant === 'info' ? (
            <Info className="h-5 w-5" />
          ) : (
            <ShieldAlert className="h-5 w-5" />
          )}
        </div>
        <div className="space-y-1.5 text-xs sm:text-sm leading-relaxed">
          <h4 className="font-semibold text-slate-900 flex items-center gap-1.5">
            No Payment Holding & Safety Disclaimer
          </h4>
          <p className="text-slate-600 font-normal text-xs leading-normal">
            This platform acts only as an open listing marketplace. It does **not** provide payout holding, 
            payment processing, account transfer services, or transaction guarantees. 
            Buyers and sellers are responsible for verifying details and completing any transaction 
            privately and safely. We strongly advise conducting thorough vetting audits 
            prior to channel deliveries.
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-[11px] font-mono text-slate-400">
            <span className="flex items-center gap-1">● Direct Deals Only</span>
            <span className="flex items-center gap-1">● Private Transactions</span>
            <span className="flex items-center gap-1 font-semibold text-amber-700 bg-amber-50 px-1 py-0.5 rounded-sm border border-amber-100">No Payment Holding</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SafetyNotice;
