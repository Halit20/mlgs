import React from 'react';
import Header from '../components/navigation/Header';
import Sidebar from '../components/navigation/Sidebar';
import Footer from '../components/navigation/Footer';
import { User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onNavigate: (tab: string) => void;
  currentUser: User | null;
  onLogout: () => void;
}

export default function Layout({
  children,
  activeTab,
  onNavigate,
  currentUser,
  onLogout
}: LayoutProps) {
  // Define dashboard/app-type pages that require a Dashboard Sidebar Shell
  const appPages = [
    'SellerDashboard',
    'BuyerDashboard',
    'Messages',
    'Listings',
    'OffersInquiries',
    'DirectDeals',
    'Admin'
  ];

  const isAppPage = appPages.includes(activeTab);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans antialiased">
      {/* Reusable Global Header */}
      <Header
        activeTab={activeTab}
        onNavigate={onNavigate}
        currentUser={currentUser}
        onLogout={onLogout}
      />

      {/* Main Page Container */}
      {isAppPage ? (
        /* Dashboard App/Sidebar Shell Layout */
        <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar navigation for application screens */}
            <div className="w-full md:w-64 shrink-0">
              <Sidebar
                activeTab={activeTab}
                onNavigate={onNavigate}
                currentUser={currentUser}
              />
            </div>

            {/* Main Application Feed Panel */}
            <main className="flex-1 min-w-0 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
              {children}
            </main>
          </div>
        </div>
      ) : (
        /* Standard/Public Page Layout */
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          {children}
        </main>
      )}

      {/* Reusable Global Footer */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
