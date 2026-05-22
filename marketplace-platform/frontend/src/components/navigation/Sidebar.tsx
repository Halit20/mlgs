import React from 'react';
import {
  LayoutDashboard,
  Compass,
  Mail,
  Layers,
  ClipboardList,
  Handshake,
  CreditCard,
  Sparkles,
  HelpCircle,
  ShieldCheck
} from 'lucide-react';
import { User } from '../../types';

interface SidebarProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
  currentUser: User | null;
}

export default function Sidebar({ activeTab, onNavigate, currentUser }: SidebarProps) {
  const userRole = currentUser?.role || 'buyer';

  // Determine active dashboard route based on role
  const dashboardRoute = userRole === 'admin'
    ? 'Admin'
    : userRole === 'seller'
    ? 'SellerDashboard'
    : 'BuyerDashboard';

  const menuItems = [
    {
      label: 'Dashboard',
      tab: dashboardRoute,
      icon: <LayoutDashboard className="h-4 w-4" />,
      allowedRoles: ['buyer', 'seller', 'admin']
    },
    {
      label: 'Browse',
      tab: 'Browse',
      icon: <Compass className="h-4 w-4" />,
      allowedRoles: ['buyer', 'seller', 'admin']
    },
    {
      label: 'Messages',
      tab: 'Messages',
      icon: <Mail className="h-4 w-4" />,
      allowedRoles: ['buyer', 'seller', 'admin']
    },
    {
      label: 'Listings',
      tab: 'Listings',
      icon: <Layers className="h-4 w-4" />,
      allowedRoles: ['seller', 'admin'] // Only seller/admin typically manage listings
    },
    {
      label: 'Offers / Inquiries',
      tab: 'OffersInquiries',
      icon: <ClipboardList className="h-4 w-4" />,
      allowedRoles: ['buyer', 'seller', 'admin']
    },
    {
      label: 'Direct Deals',
      tab: 'DirectDeals',
      icon: <Handshake className="h-4 w-4" />,
      allowedRoles: ['buyer', 'seller', 'admin']
    },
    {
      label: 'Billing',
      tab: 'Premium', // map Billing to Premium tab which covers boosts, fees, upgrade cards
      icon: <CreditCard className="h-4 w-4" />,
      allowedRoles: ['buyer', 'seller', 'admin']
    },
    {
      label: 'Premium',
      tab: 'Premium',
      icon: <Sparkles className="h-4 w-4" />,
      allowedRoles: ['buyer', 'seller', 'admin']
    },
    {
      label: 'How It Works',
      tab: 'HowItWorks',
      icon: <HelpCircle className="h-4 w-4" />,
      allowedRoles: ['buyer', 'seller', 'admin']
    },
    {
      label: 'Admin Panel',
      tab: 'Admin',
      icon: <ShieldCheck className="h-4 w-4 text-rose-500" />,
      allowedRoles: ['admin']
    }
  ];

  // Filter menu items by user role permissions
  const visibleItems = menuItems.filter(item => item.allowedRoles.includes(userRole));

  return (
    <aside className="w-full md:w-64 bg-white border border-slate-200 rounded-2xl p-4 shadow-xs shrink-0 self-start">
      {/* Sidebar header (Fameswap-inspired user card) */}
      {currentUser && (
        <div className="flex items-center gap-3 pb-4 mb-4 border-b border-slate-100 px-2" id="sidebar-user-card">
          <img
            src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50'}
            className="h-10 w-10 rounded-full object-cover ring-2 ring-slate-100"
            alt="user avatar"
            referrerPolicy="no-referrer"
          />
          <div className="min-w-0 flex-1">
            <h4 className="text-sm font-bold text-slate-800 truncate">@{currentUser.username}</h4>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="px-1.5 py-0.5 bg-slate-100 text-[9px] font-mono rounded text-slate-600 font-bold uppercase border border-slate-200">
                {currentUser.role}
              </span>
              {currentUser.isPremium && (
                <span className="px-1.5 py-0.5 bg-amber-50 text-[9px] font-mono rounded text-amber-700 font-bold uppercase border border-amber-100 flex items-center gap-0.5">
                  <Sparkles className="h-2 w-2 text-amber-500" /> Pro
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Sidebar navigation list */}
      <nav className="space-y-1" aria-label="Dashboard navigation">
        <span className="text-[10px] font-mono font-bold text-slate-400 px-2.5 uppercase tracking-wider block mb-2">
          General Menu
        </span>
        {visibleItems.map((item) => {
          // Identify if current item is active
          const isDashboardActive = item.label === 'Dashboard' && (activeTab === 'SellerDashboard' || activeTab === 'BuyerDashboard');
          const isGeneralActive = activeTab === item.tab;
          const isActive = isDashboardActive || isGeneralActive;

          return (
            <button
              key={item.label}
              id={`sidebar-link-${item.label.toLowerCase().replace(/[\s/]+/g, '-')}`}
              onClick={() => onNavigate(item.tab)}
              className={`w-full text-left px-2.5 py-2 rounded-xl flex items-center gap-3 text-xs font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span className={isActive ? 'text-white' : 'text-slate-400 ring-offset-background group-hover:text-slate-600'}>
                {item.icon}
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Help block at bottom */}
      <div className="mt-6 pt-4 border-t border-slate-100 px-2.5 text-[11px] text-slate-400">
        <p className="leading-normal">
          Direct Deals are handled privately based on mutual terms.
        </p>
        <span className="font-semibold text-slate-500 block mt-2 cursor-pointer hover:text-slate-700" onClick={() => onNavigate('HowItWorks')}>
          How Handovers Work &rarr;
        </span>
      </div>
    </aside>
  );
}
