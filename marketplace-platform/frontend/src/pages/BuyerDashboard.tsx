import React, { useState } from 'react';
import { dummyListings, dummyInquiries } from '../data/dummy';
import { 
  Search, 
  Mail, 
  Compass,
  MessageSquare,
  Bookmark,
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  ExternalLink,
  ChevronRight,
  Eye
} from 'lucide-react';
import Badge from '../components/ui/Badge';
import StatCard from '../components/ui/StatCard';

// Local expanded dummy saved listings
const initialSavedListings = [
  {
    id: 'list-3',
    title: 'Verified Tech Review & Gadget YouTube Channel (34K Subs)',
    platform: 'YouTube',
    category: 'Tech',
    price: 3200,
    metrics: { subscribers: 34000, accountAge: '4 Years' },
    isVerified: true,
    sellerName: 'alex_creator'
  },
  {
    id: 'list-4',
    title: 'Instagram Fitness & Workout Community Page (82K Followers)',
    platform: 'Instagram',
    category: 'Fitness',
    price: 1250,
    metrics: { followers: 82000, accountAge: '1.5 Years' },
    isVerified: true,
    sellerName: 'alex_creator'
  }
];

// Local expanded active inquiries for the buyer
const initialActiveInquiries = [
  {
    id: 'inq-b1',
    listingTitle: 'Instagram Travel & Adventure Theme Page (142K Followers)',
    sellerName: 'alex_creator',
    submittedDate: '2026-05-21',
    status: 'Seller Replied',
    statusStyle: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    message: 'Yes, original Gmail registration account is included in the deal.'
  },
  {
    id: 'inq-b2',
    listingTitle: 'Motivation Clips & Wisdom TikTok Channel (210K Followers)',
    sellerName: 'alex_creator',
    submittedDate: '2026-05-20',
    status: 'Sent',
    statusStyle: 'bg-slate-50 text-slate-500 border-slate-250',
    message: 'Sent initial pricing validation inquiry. Awaiting review.'
  },
  {
    id: 'inq-b3',
    listingTitle: 'Digital Marketing Blueprint & Masterclass eBook Bundle',
    sellerName: 'alex_creator',
    submittedDate: '2026-05-19',
    status: 'Accepted for Private Discussion',
    statusStyle: 'bg-teal-50 text-teal-700 border-teal-200',
    message: 'Offer accepted. Direct discussion initiated regarding the handover.'
  }
];

export default function BuyerDashboard({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [savedListings, setSavedListings] = useState(initialSavedListings);
  const [activeInquiries, setActiveInquiries] = useState(initialActiveInquiries);
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleRemoveSaved = (id: string, name: string) => {
    setSavedListings(savedListings.filter(l => l.id !== id));
    showToast(`Removed "${name}" from saved channels.`);
  };

  // Recommendations: listings that are not in the saved list
  const recommendedListings = dummyListings.filter(l => l.id === 'list-2' || l.id === 'list-5' || l.id === 'list-7');

  return (
    <div className="space-y-6" id="buyer-dashboard-page">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-4 right-4 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-md z-50 text-xs font-semibold border border-slate-800 animate-slide-up">
          {toastMessage}
        </div>
      )}

      {/* 1. Buyer Overview Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-2 border-b border-b-slate-100">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Buyer Panel</h1>
            <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10px] font-mono rounded font-bold uppercase tracking-wider">
              ● Profile: Verified Buyer
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Check inquiry replies, review direct deal drafts, and browse verified social channels.
          </p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button
            onClick={() => onNavigate('Messages')}
            className="flex-1 sm:flex-none justify-center px-4 py-2 text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-3xs"
          >
            <Mail className="h-4 w-4 text-slate-400" /> View Messages
          </button>
          <button
            onClick={() => onNavigate('Browse')}
            className="flex-1 sm:flex-none justify-center px-4 py-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
          >
            <Compass className="h-4 w-4" /> Browse Listings
          </button>
        </div>
      </div>

      {/* 2. Dashboard Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        <StatCard 
          title="Saved Listings" 
          value={savedListings.length}
          icon={<Bookmark className="h-4 w-4 text-indigo-500" />}
          accent="indigo"
        />
        <StatCard 
          title="Active Inquiries" 
          value={activeInquiries.length}
          icon={<Mail className="h-4 w-4 text-slate-500" />}
          accent="slate"
        />
        <StatCard 
          title="Seller Replies" 
          value={activeInquiries.filter(i => i.status === 'Seller Replied').length}
          icon={<MessageSquare className="h-4 w-4 text-emerald-500" />}
          accent="emerald"
        />
        <StatCard 
          title="Recommended Pages" 
          value={recommendedListings.length}
          icon={<Sparkles className="h-4 w-4 text-amber-500" />}
          accent="slate"
        />
        <StatCard 
          title="Viewed Channels" 
          value="14" 
          icon={<Eye className="h-4 w-4 text-slate-500" />}
          accent="slate"
        />
      </div>

      {/* Section 3 & 4 Grid: Saved + Active Inquiries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Saved Listings Section (Left 7 Columns) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-3xs space-y-4">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
              <Bookmark className="h-4 w-4 text-indigo-500" /> Saved Asset Listings ({savedListings.length})
            </h3>

            {savedListings.length === 0 ? (
              <div className="py-8 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
                <Bookmark className="h-8 w-8 text-slate-300 mx-auto mb-2" />
                <p className="text-xs text-slate-500">No saved listings yet. Explore some curated niches!</p>
                <button
                  onClick={() => onNavigate('Browse')}
                  className="mt-3 text-xs font-semibold text-indigo-600 hover:underline cursor-pointer"
                >
                  Browse social assets &rarr;
                </button>
              </div>
            ) : (
              <div className="space-y-3.5">
                {savedListings.map((sl) => (
                  <div key={sl.id} className="p-3.5 bg-slate-50 rounded-xl border border-slate-100 flex items-start justify-between gap-3 flex-wrap sm:flex-nowrap">
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge type={sl.platform.toLowerCase() as any} />
                        <h4 className="text-xs font-bold text-slate-900 truncate">{sl.title}</h4>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-tight">
                        Category: <span className="font-semibold text-slate-700">{sl.category}</span> &bull; 
                        Audience: <span className="font-semibold text-slate-700">{(sl.metrics.subscribers || (sl.metrics as any).followers || 0).toLocaleString()}</span>
                      </p>
                      <span className="text-xs font-bold text-slate-900 block mt-1.5">Asking Price: ${sl.price.toLocaleString()}</span>
                    </div>

                    <div className="flex sm:flex-col justify-end gap-1.5 w-full sm:w-auto self-center select-none pt-2 sm:pt-0">
                      <button
                        onClick={() => onNavigate('Browse')}
                        className="flex-1 sm:flex-none text-center px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-[11px] hover:bg-slate-50 text-slate-700 font-semibold cursor-pointer"
                      >
                        View Info
                      </button>
                      <button
                        onClick={() => handleRemoveSaved(sl.id, sl.title)}
                        className="px-2 py-1.5 text-rose-600 hover:bg-rose-50 rounded text-[11px] border border-transparent hover:border-rose-100 transition-colors cursor-pointer text-center"
                      >
                        Unsave
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Active Inquiries Section */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-3xs space-y-4">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
              <Mail className="h-4 w-4 text-indigo-500" /> Active Inquiries & Reply Status
            </h3>

            <div className="space-y-4 divide-y divide-slate-100">
              {activeInquiries.map((inq) => (
                <div key={inq.id} className="pt-4 first:pt-0 space-y-2.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div className="space-y-0.5">
                      <h4 className="text-xs font-bold text-slate-900">{inq.listingTitle}</h4>
                      <p className="text-[11px] text-slate-400 font-mono">Seller: @{inq.sellerName} &bull; Submitted: {inq.submittedDate}</p>
                    </div>
                    <span className={`px-2 py-0.5 text-[9px] font-mono leading-tight rounded-md font-bold uppercase border self-start ${inq.statusStyle}`}>
                      {inq.status}
                    </span>
                  </div>

                  {inq.message && (
                    <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-lg text-xs italic text-slate-650 leading-relaxed block">
                      "{inq.message}"
                    </div>
                  )}

                  <div className="flex justify-end gap-2 text-xs pt-1">
                    <button
                      onClick={() => onNavigate('Messages')}
                      className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-[11px] flex items-center gap-1 transition-colors cursor-pointer shadow-3xs"
                    >
                      Continue Conversation <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar (5 Columns) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Buyer Safety Card (As specified with precise text) */}
          <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4 sm:p-5 space-y-3 shadow-3xs">
            <div className="flex gap-3 items-start">
              <div className="mt-0.5 p-1 bg-amber-100/50 border border-amber-200 text-amber-700 rounded-lg shrink-0">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div className="space-y-1.5">
                <h4 className="text-xs sm:text-sm font-bold text-slate-900">Buyer Safety Reminder</h4>
                <p className="text-slate-650 font-normal text-xs leading-normal">
                  Always verify listing details before continuing privately. This platform does not process buyer-seller payments, hold transaction funds, or guarantee secure private transfers.
                </p>
                <span className="text-[10px] font-bold text-amber-800 bg-amber-100/40 px-1.5 py-0.5 rounded border border-amber-200 inline-block font-mono">
                  No Payment Holding
                </span>
              </div>
            </div>
            
            <button
              onClick={() => onNavigate('DirectDeals')}
              className="w-full py-2 bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-xl text-xs flex items-center justify-center gap-1 transition-colors border border-slate-300 cursor-pointer"
            >
              Direct Deals Guide <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            </button>
          </div>

          {/* Recommended Channels */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-3xs space-y-4">
            <h3 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5 text-indigo-5050" /> Recommended for You
            </h3>

            <div className="space-y-3.5">
              {recommendedListings.map((rec) => (
                <div key={rec.id} className="space-y-2 pb-3.5 border-b border-b-slate-100 last:border-b-0 last:pb-0">
                  <div className="flex justify-between items-start gap-1">
                    <div>
                      <span className="text-[8px] font-mono px-1 py-0.5 bg-slate-100 rounded text-slate-500 font-bold border border-slate-100 mr-1.5">
                        {rec.platform}
                      </span>
                      <h4 className="text-xs font-bold text-slate-800 hover:text-indigo-600 transition-colors inline cursor-pointer" onClick={() => onNavigate('Browse')}>
                        {rec.title}
                      </h4>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-400 line-clamp-2">
                    {rec.description}
                  </p>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="font-mono font-extrabold text-slate-900">${rec.price.toLocaleString()}</span>
                    <button
                      onClick={() => onNavigate('Browse')}
                      className="px-2 py-1 text-indigo-600 hover:text-indigo-850 text-[11px] font-bold flex items-center gap-0.5 cursor-pointer"
                    >
                      Inquire now <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
