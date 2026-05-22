/**
 * LGS Internal Marketplace - High-Fidelity Interactive Sandbox App
 */

import { useState, useEffect } from 'react';
import Layout from '../marketplace-platform/frontend/src/layouts/Layout';
import { User } from '../marketplace-platform/frontend/src/types';
import { dummyUsers } from '../marketplace-platform/frontend/src/data/dummy';

// Page components
import Home from '../marketplace-platform/frontend/src/pages/Home';
import Browse from '../marketplace-platform/frontend/src/pages/Browse';
import ListingDetail from '../marketplace-platform/frontend/src/pages/ListingDetail';
import SellerDashboard from '../marketplace-platform/frontend/src/pages/SellerDashboard';
import BuyerDashboard from '../marketplace-platform/frontend/src/pages/BuyerDashboard';
import Messages from '../marketplace-platform/frontend/src/pages/Messages';
import Listings from '../marketplace-platform/frontend/src/pages/Listings';
import OffersInquiries from '../marketplace-platform/frontend/src/pages/OffersInquiries';
import DirectDeals from '../marketplace-platform/frontend/src/pages/DirectDeals';
import Premium from '../marketplace-platform/frontend/src/pages/Premium';
import HowItWorks from '../marketplace-platform/frontend/src/pages/HowItWorks';
import Admin from '../marketplace-platform/frontend/src/pages/Admin';
import Login from '../marketplace-platform/frontend/src/pages/Login';
import Register from '../marketplace-platform/frontend/src/pages/Register';
import Terms from '../marketplace-platform/frontend/src/pages/Terms';

import { Activity, ShieldCheck, Database, Code, FileText, Globe } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('Home');
  const [currentUser, setCurrentUser] = useState<User | null>(dummyUsers[0]); // Starts logged in as Alex (Seller)
  const [selectedListingId, setSelectedListingId] = useState<string | null>(null);

  // Health check query
  const [backendHealth, setBackendHealth] = useState<any>(null);
  const [healthLoading, setHealthLoading] = useState(false);

  useEffect(() => {
    checkExpressHealth();
  }, []);

  const checkExpressHealth = async () => {
    setHealthLoading(true);
    try {
      const res = await fetch('/health');
      if (res.ok) {
        const data = await res.json();
        setBackendHealth(data);
      } else {
        setBackendHealth({ status: 'server-unreachable' });
      }
    } catch (e: any) {
      setBackendHealth({ status: 'offline', details: e.message });
    } finally {
      setHealthLoading(false);
    }
  };

  const handleNavigate = (page: string) => {
    setSelectedListingId(null);
    setActiveTab(page);
    window.scrollTo(0, 0);
  };

  const handleSelectListing = (id: string) => {
    setSelectedListingId(id);
    setActiveTab('ListingDetail');
    window.scrollTo(0, 0);
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    if (user.role === 'seller') handleNavigate('SellerDashboard');
    else if (user.role === 'buyer') handleNavigate('BuyerDashboard');
    else handleNavigate('Admin');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    handleNavigate('Home');
  };

  return (
    <Layout
      activeTab={activeTab}
      onNavigate={handleNavigate}
      currentUser={currentUser}
      onLogout={handleLogout}
    >
      {activeTab === 'Home' && <Home onNavigate={handleNavigate} onSelectListing={handleSelectListing} />}
      {activeTab === 'Browse' && <Browse onNavigate={handleNavigate} onSelectListing={handleSelectListing} />}
      {activeTab === 'ListingDetail' && selectedListingId && (
        <ListingDetail id={selectedListingId} onBack={() => handleNavigate('Browse')} onNavigate={handleNavigate} />
      )}
      {activeTab === 'SellerDashboard' && <SellerDashboard onNavigate={handleNavigate} />}
      {activeTab === 'BuyerDashboard' && <BuyerDashboard onNavigate={handleNavigate} />}
      {activeTab === 'Messages' && <Messages onNavigate={handleNavigate} />}
      {activeTab === 'Listings' && <Listings onNavigate={handleNavigate} />}
      {activeTab === 'OffersInquiries' && <OffersInquiries onNavigate={handleNavigate} />}
      {activeTab === 'DirectDeals' && <DirectDeals onNavigate={handleNavigate} />}
      {activeTab === 'Premium' && <Premium />}
      {activeTab === 'HowItWorks' && <HowItWorks onNavigate={handleNavigate} />}
      {activeTab === 'Admin' && <Admin />}
      {activeTab === 'Login' && <Login onLogin={handleLogin} />}
      {activeTab === 'Register' && <Register onRegister={handleLogin} />}
      {activeTab === 'Terms' && <Terms />}
    </Layout>
  );
}
