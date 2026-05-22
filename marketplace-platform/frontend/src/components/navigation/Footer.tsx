import React from 'react';
import { Sparkles, HelpCircle, Compass, Scale, ShieldCheck, Mail } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 mt-16" id="app-global-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand block */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => onNavigate('Home')}>
              <div className="h-8 w-8 bg-white text-slate-900 rounded-lg flex items-center justify-center font-bold text-xs">
                LGS
              </div>
              <span className="font-bold text-base tracking-tight text-white">Marketplace Platform</span>
            </div>
            <p className="text-xs leading-relaxed max-w-sm text-slate-400">
              An open, Fameswap-inspired directory to catalyze digital assets ownership, thematic channels, themes, and course handovers. Flat membership fees, zero commissions.
            </p>
            <div className="bg-slate-850 p-4 rounded-xl border border-slate-800/80 max-w-sm">
              <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-300 block mb-1">
                Security Warning
              </span>
              <p className="text-[10px] text-slate-400 leading-normal">
                This platform is an open listing marketplace. Transactions are handled privately between buyers and sellers. We do not hold payment funds or process direct transactions.
              </p>
            </div>
          </div>

          {/* Quick links block */}
          <div>
            <h4 className="text-xs font-bold uppercase font-mono tracking-wider text-slate-300 mb-4">
              Marketplace Exploration
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('Browse')}
                  className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Compass className="h-3 w-3" /> Browse Directory
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('Register')}
                  className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Sparkles className="h-3 w-3 text-indigo-400" /> Start Selling
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('Premium')}
                  className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  Upgrade Status (Premium)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('HowItWorks')}
                  className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <HelpCircle className="h-3 w-3" /> How It Works
                </button>
              </li>
            </ul>
          </div>

          {/* SaaS information block */}
          <div>
            <h4 className="text-xs font-bold uppercase font-mono tracking-wider text-slate-300 mb-4">
              Platform & Terms
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('Terms')}
                  className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Scale className="h-3 w-3" /> System Agreements (Terms)
                </button>
              </li>
              <li>
                <span className="text-slate-500">
                  Version: 1.0.0 Stable
                </span>
              </li>
              <li>
                <span className="text-slate-500">
                  Direct Deals Enabled
                </span>
              </li>
              <li>
                <span className="text-slate-550 flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" /> Verified Ownership checks
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-slate-805/80 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-slate-500 font-mono">
          <span>&copy; {new Date().getFullYear()} LGS Internal Marketplace platform. Privately licensed to Light Gears.</span>
          <div className="flex gap-4">
            <span>Direct Wired Private Deals</span>
            <span>|</span>
            <span>No Platform Commision Cut</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
