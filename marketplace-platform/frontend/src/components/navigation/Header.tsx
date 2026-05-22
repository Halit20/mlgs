import React, { useState } from 'react';
import { Compass, HelpCircle, Smartphone, Menu, X, LogOut, Mail, User as UserIcon, LayoutDashboard, PlusCircle } from 'lucide-react';
import { User } from '../../types';

interface HeaderProps {
  activeTab: string;
  onNavigate: (tab: string) => void;
  currentUser: User | null;
  onLogout: () => void;
}

export default function Header({ activeTab, onNavigate, currentUser, onLogout }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Browse', tab: 'Browse', icon: <Compass className="h-4 w-4" /> },
    { label: 'Sell', tab: currentUser ? (currentUser.role === 'seller' ? 'Listings' : 'BuyerDashboard') : 'Login', icon: <PlusCircle className="h-4 w-4" /> },
    { label: 'Premium', tab: 'Premium', icon: <Smartphone className="h-4 w-4" /> },
    { label: 'How It Works', tab: 'HowItWorks', icon: <HelpCircle className="h-4 w-4" /> }
  ];

  const handleLinkClick = (tab: string) => {
    onNavigate(tab);
    setMobileMenuOpen(false);
  };

  const dashboardRoute = currentUser
    ? currentUser.role === 'admin'
      ? 'Admin'
      : currentUser.role === 'seller'
      ? 'SellerDashboard'
      : 'BuyerDashboard'
    : 'Login';

  return (
    <header className="sticky top-0 z-30 w-full bg-white border-b border-slate-200 shadow-xs">
      {/* Platform Context Indicator Bar */}
      <div className="bg-slate-50 text-slate-500 py-1 border-b border-slate-200 text-[10px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="font-mono">
            <span>Platform: <strong className="text-slate-755 font-semibold">LGS Marketplace SaaS</strong></span>
            <span className="mx-2 opacity-50">|</span>
            <span className="hidden sm:inline">Transaction Handling: <strong className="text-slate-755 font-semibold">Private Direct</strong></span>
          </div>
          <div className="flex items-center gap-1.5 font-mono">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
            <span className="text-[9px] uppercase tracking-wider text-slate-500 font-semibold">Open Listing catalog</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo and Main Nav */}
        <div className="flex items-center gap-8">
          <div
            onClick={() => handleLinkClick('Home')}
            className="flex items-center gap-2 cursor-pointer group"
            id="logo-container"
          >
            <div className="h-9 w-9 bg-slate-900 text-white rounded-lg flex items-center justify-center font-bold text-sm tracking-wider shadow-sm group-hover:bg-slate-850 transition-colors">
              LGS
            </div>
            <div>
              <span className="font-bold text-sm tracking-tight text-slate-900 block leading-none">Marketplace Platform</span>
              <span className="text-[9px] font-mono text-slate-400 font-bold uppercase leading-none mt-1 block">Private Catalog</span>
            </div>
          </div>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-1 text-sm font-medium text-slate-600">
            {navLinks.map((link) => {
              const isActive = activeTab === link.tab || (link.tab === 'Listings' && activeTab === 'SellerDashboard');
              return (
                <button
                  key={link.label}
                  id={`nav-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => handleLinkClick(link.tab)}
                  className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-slate-100 text-slate-950 font-bold'
                      : 'hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {link.icon}
                  <span>{link.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right Side Actions - Desktop */}
        <div className="hidden md:flex items-center gap-3">
          {currentUser ? (
            <div className="flex items-center gap-2 bg-slate-50 p-1 rounded-xl border border-slate-200">
              <button
                onClick={() => handleLinkClick(dashboardRoute)}
                id="header-profile-btn"
                className="px-3 py-1.5 rounded-lg text-xs font-bold text-slate-705 hover:bg-white hover:text-slate-950 transition-all shadow-xs flex items-center gap-2 cursor-pointer"
              >
                <img
                  src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50'}
                  className="h-5 w-5 rounded-full shrink-0 object-cover ring-1 ring-slate-300"
                  alt="avatar"
                  referrerPolicy="no-referrer"
                />
                <span className="max-w-[100px] truncate">@{currentUser.username}</span>
                <span className="px-1.5 py-0.5 bg-indigo-50 text-[9px] font-mono rounded text-indigo-700 uppercase leading-none border border-indigo-100">
                  {currentUser.role}
                </span>
              </button>

              <div className="flex items-center gap-1 pr-1 border-l border-slate-200 pl-1">
                <button
                  onClick={() => handleLinkClick('Messages')}
                  id="header-messages-btn"
                  className="p-1 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-white transition-colors cursor-pointer relative"
                  title="Private Messages"
                >
                  <Mail className="h-4 w-4" />
                  <span className="absolute top-1 right-1 h-1.5 w-1.5 bg-indigo-600 rounded-full"></span>
                </button>
                <button
                  onClick={onLogout}
                  id="header-logout-btn"
                  className="p-1 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-white transition-colors cursor-pointer"
                  title="Log out"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleLinkClick('Login')}
                id="header-login-btn"
                className="px-3.5 py-2 text-slate-600 hover:text-slate-900 text-xs font-semibold cursor-pointer"
              >
                Login
              </button>
              <button
                onClick={() => handleLinkClick('Register')}
                id="header-register-btn"
                className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-xl cursor-pointer"
              >
                Register
              </button>
              <button
                onClick={() => handleLinkClick('Register')}
                id="header-start-selling-btn"
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl shadow-xs cursor-pointer"
              >
                Start Selling
              </button>
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-2">
          {currentUser && (
            <button
              onClick={() => handleLinkClick('Messages')}
              className="p-2 text-slate-500 hover:text-slate-900 rounded-lg relative"
            >
              <Mail className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 bg-indigo-600 rounded-full animate-pulse"></span>
            </button>
          )}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            id="mobile-menu-toggle"
            className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer/Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-3 shadow-inner">
          <nav className="flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const isActive = activeTab === link.tab || (link.tab === 'Listings' && activeTab === 'SellerDashboard');
              return (
                <button
                  key={link.label}
                  onClick={() => handleLinkClick(link.tab)}
                  className={`w-full text-left px-3 py-2 rounded-lg flex items-center gap-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-slate-100 text-slate-950 font-bold'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {link.icon}
                  <span>{link.label}</span>
                </button>
              );
            })}
            {currentUser && (
              <button
                onClick={() => handleLinkClick(dashboardRoute)}
                className="w-full text-left px-3 py-2 rounded-lg flex items-center gap-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
              >
                <LayoutDashboard className="h-4 w-4" />
                <span>My Dashboard ({currentUser.role})</span>
              </button>
            )}
          </nav>

          <div className="border-t border-slate-100 pt-3">
            {currentUser ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2.5 px-3 py-1.5">
                  <img
                    src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50'}
                    className="h-6 w-6 rounded-full object-cover"
                    alt="avatar"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <span className="text-sm font-semibold text-slate-900 block leading-tight">@{currentUser.username}</span>
                    <span className="text-[10px] font-mono text-indigo-650 uppercase block font-bold mt-0.5">{currentUser.role} ID</span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full px-3 py-2 rounded-lg flex items-center gap-2.5 text-sm font-bold text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout Session</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => handleLinkClick('Login')}
                  className="w-full py-2 border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold rounded-xl text-center"
                >
                  Sign In
                </button>
                <button
                  onClick={() => handleLinkClick('Register')}
                  className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl text-center shadow-xs"
                >
                  Register
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
