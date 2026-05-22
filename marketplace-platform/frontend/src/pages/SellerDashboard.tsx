import React, { useState } from 'react';
import { dummyListings, dummyInquiries, dummyUsers } from '../data/dummy';
import { 
  Plus, 
  Eye, 
  MessageSquare, 
  Sparkles, 
  Layers, 
  AlertCircle, 
  CheckCircle, 
  ArrowRight, 
  DollarSign, 
  Crown,
  History,
  TrendingUp,
  ExternalLink
} from 'lucide-react';
import Badge from '../components/ui/Badge';
import StatCard from '../components/ui/StatCard';
import SafetyNotice from '../components/ui/SafetyNotice';

// Let's define some hardcoded mock activity logs for a real-time feel
const mockActivities = [
  { id: 'act-1', event: 'Verification Badge Earned', target: 'Instagram Travel theme page', time: '2 hours ago', type: 'success' },
  { id: 'act-2', event: 'New Inquiry Received', target: 'TikTok Motivation Page', time: '5 hours ago', type: 'inquiry' },
  { id: 'act-3', event: 'Listing Approved', target: 'eBook Bundle Masterclass', time: '1 day ago', type: 'system' },
];

// Custom local inquiries to expand the list (as requested: 3-5 items with intents and proposed amounts)
const initialInquiries = [
  {
    id: 'inq-1',
    buyerName: 'Brand Builder',
    listingTitle: 'Instagram Travel & Adventure Theme Page (142K Followers)',
    intent: 'Request Statistics & Reach Insights',
    proposedAmount: 2800,
    status: 'New Inquiry',
    date: 'Today',
    message: 'Hello! I love the engagement numbers. Could you share some insights on your weekly growth rate and demographic distribution?'
  },
  {
    id: 'inq-2',
    buyerName: 'Digital Investor',
    listingTitle: 'Motivation Clips & Wisdom TikTok Channel (210K Followers)',
    intent: 'Negotiate Asking Price',
    proposedAmount: 4100,
    status: 'Seller Replied',
    date: 'Yesterday',
    message: 'Wonderful account. Would you accept $4,100 for a swift direct bank wire deal?'
  },
  {
    id: 'inq-3',
    buyerName: 'Ecom Growth Team',
    listingTitle: 'Verified Tech Review YouTube Channel (34K Subs)',
    intent: 'Details about Original Creation Email',
    proposedAmount: 3200,
    status: 'Pending Review',
    date: '2 days ago',
    message: 'Hello, we are interested in checking the original OGE creation credentials before proceeding. Do you own the original mail?'
  }
];

export default function SellerDashboard({ onNavigate }: { onNavigate: (page: string) => void }) {
  const sellerListings = dummyListings.filter(l => l.sellerId === 'u-1');
  const [inquiries, setInquiries] = useState(initialInquiries);
  const [showPromoModal, setShowPromoModal] = useState(false);
  const [promoMessage, setPromoMessage] = useState('');

  const handleActionToast = (msg: string) => {
    setPromoMessage(msg);
    setShowPromoModal(true);
    setTimeout(() => {
      setShowPromoModal(false);
    }, 3000);
  };

  return (
    <div className="space-y-6" id="seller-dashboard-page">
      {/* 1. Seller Overview Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-2 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Seller Suite</h1>
            <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-mono rounded font-bold uppercase tracking-wider">
              ● Account Level: Pro Seller
            </span>
            <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10px] font-mono rounded font-bold uppercase tracking-wider">
              Status: Active
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Manage listings, reply to prospective buyers, and view platform stats for your niche channels.
          </p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          <button
            onClick={() => onNavigate('Browse')}
            className="flex-1 sm:flex-none justify-center px-4 py-2 text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-3xs"
          >
            <Eye className="h-4 w-4 text-slate-400" /> View Listings
          </button>
          <button
            onClick={() => onNavigate('Listings')}
            className="flex-1 sm:flex-none justify-center px-4 py-2 bg-slate-900 text-white rounded-xl hover:bg-slate-800 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
          >
            <Plus className="h-4 w-4" /> Create Listing
          </button>
        </div>
      </div>

      {/* 2. Dashboard Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <StatCard 
          title="Active Listings" 
          value={sellerListings.filter(l => l.status === 'active').length}
          icon={<Layers className="h-4 w-4 text-slate-500" />}
          accent="slate"
        />
        <StatCard 
          title="Pending Review" 
          value="1" 
          icon={<AlertCircle className="h-4 w-4 text-amber-500" />}
          accent="slate"
          description="In moderation queue"
        />
        <StatCard 
          title="New Inquiries" 
          value={inquiries.length}
          icon={<MessageSquare className="h-4 w-4 text-indigo-500" />}
          accent="indigo"
          trend={{ value: '+12%', type: 'up' }}
        />
        <StatCard 
          title="Featured Boosts" 
          value={sellerListings.filter(l => l.isFeatured).length}
          icon={<Sparkles className="h-4 w-4 text-amber-500 fill-amber-500" />}
          accent="slate"
          description="High search rank"
        />
        <StatCard 
          title="Profile Views" 
          value="14,832" 
          icon={<TrendingUp className="h-4 w-4 text-emerald-500" />}
          accent="slate"
          trend={{ value: '+24%', type: 'up' }}
        />
        <StatCard 
          title="Platform Billing" 
          value="$249.00" 
          icon={<DollarSign className="h-4 w-4 text-indigo-500" />}
          accent="indigo"
          description="Excludes buyer funds"
        />
      </div>

      {/* 3. Notification Toast container */}
      {showPromoModal && (
        <div className="fixed bottom-4 right-4 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-lg flex items-center gap-2.5 z-50 text-xs font-semibold animate-fade-in border border-slate-800">
          <Crown className="h-4 w-4 text-amber-400 shrink-0" />
          <span>{promoMessage}</span>
        </div>
      )}

      {/* Main Grid: Info + Actions Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column (2/3 Width) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Recent Inquiries List */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-3xs space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-1.5">
                <MessageSquare className="h-4 w-4 text-slate-500" /> Recent Buyer Inquiries
              </h3>
              <span className="text-[11px] font-mono text-slate-400 font-semibold uppercase">{inquiries.length} Messages</span>
            </div>

            <div className="space-y-4 divide-y divide-slate-100">
              {inquiries.map((inq) => (
                <div key={inq.id} className="pt-4 first:pt-0 space-y-2.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-bold text-slate-800">@{inq.buyerName}</span>
                      <span className="px-1.5 py-0.5 bg-slate-100 text-[9px] font-mono rounded text-slate-500 uppercase border border-slate-200">
                        Intent: {inq.intent}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400">{inq.date}</span>
                  </div>

                  <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100 italic leading-relaxed">
                    "{inq.message}"
                  </p>

                  <div className="flex items-center justify-between flex-wrap gap-2 text-xs">
                    <span className="text-[11px] font-medium text-slate-500">
                      Asset: <span className="font-semibold text-slate-700">{inq.listingTitle}</span>
                    </span>
                    <span className="text-indigo-650 font-mono font-bold bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                      Offer Proposal Check: ${inq.proposedAmount.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex justify-end gap-2 pt-1">
                    <button
                      onClick={() => handleActionToast(`Opening direct messages regarding ${inq.buyerName}...`)}
                      className="px-2.5 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold rounded-lg text-[11px] border border-slate-200 transition-colors cursor-pointer"
                    >
                      Ignore Inquiry
                    </button>
                    <button
                      onClick={() => onNavigate('Messages')}
                      className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-[11px] flex items-center gap-1 cursor-pointer transition-colors shadow-3xs"
                    >
                      Reply / View Conversation <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* My Listings Summary */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-3xs space-y-4">
            <div className="flex justify-between items-center pb-2 border-b border-slate-100">
              <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-1.5">
                <Layers className="h-4 w-4 text-slate-500" /> My Managed Asset Listings
              </h3>
              <button
                onClick={() => onNavigate('Listings')}
                className="text-xs font-semibold text-indigo-600 hover:underline flex items-center gap-0.5 cursor-pointer"
              >
                Go to Listings Suite <ExternalLink className="h-3 w-3" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400 font-mono font-bold uppercase select-none">
                    <th className="py-2.5 pb-2 font-normal">Asset Title</th>
                    <th className="py-2.5 pb-2 font-normal hidden sm:table-cell">Platform</th>
                    <th className="py-2.5 pb-2 font-normal">Price</th>
                    <th className="py-2.5 pb-2 font-normal">Status</th>
                    <th className="py-2.5 pb-2 font-normal text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-normal text-slate-700">
                  {sellerListings.map((l) => (
                    <tr key={l.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-3">
                        <div className="max-w-[160px] sm:max-w-[240px] truncate">
                          <p className="font-bold text-slate-850 truncate">{l.title}</p>
                          <div className="flex items-center gap-1.5 mt-1">
                            {l.isVerified ? (
                              <span className="px-1 bg-emerald-50 text-emerald-600 rounded text-[9px] font-bold border border-emerald-250 font-mono">VERIFIED</span>
                            ) : (
                              <span className="px-1 bg-slate-100 text-slate-400 rounded text-[9px] font-bold border border-slate-200 font-mono">UNVERIFIED</span>
                            )}
                            {l.isFeatured && (
                              <span className="px-1 bg-indigo-50 text-indigo-600 rounded text-[9px] font-bold border border-indigo-200 font-mono">FEATURED</span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-3 hidden sm:table-cell">
                        <Badge type={l.platform.toLowerCase() as any} />
                      </td>
                      <td className="py-3 font-mono font-bold text-slate-850">
                        ${l.price.toLocaleString()}
                      </td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 text-[10px] rounded-md font-bold uppercase border ${
                          l.status === 'active' 
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                            : 'bg-amber-50 text-amber-700 border-amber-200'
                        }`}>
                          Approved
                        </span>
                      </td>
                      <td className="py-3 text-right">
                        <div className="flex justify-end gap-1.5">
                          <button
                            onClick={() => handleActionToast(`Opening edit controls for ${l.platform} listing...`)}
                            className="p-1 px-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded border border-slate-200 transition-colors cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => onNavigate('Premium')}
                            className="p-1 px-2 text-indigo-600 hover:bg-indigo-50 hover:text-indigo-800 rounded border border-indigo-150 transition-colors cursor-pointer font-semibold"
                          >
                            Boost
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {/* Mock a draft listing for demoing status transitions requested */}
                  <tr className="hover:bg-slate-50/50 transition-colors bg-slate-50/30">
                    <td className="py-3 opacity-90">
                      <div className="max-w-[160px] sm:max-w-[240px] truncate">
                        <p className="font-bold text-slate-500 truncate">TikTok Business Strategy Course Package</p>
                        <span className="px-1 bg-slate-100 text-slate-500 rounded text-[9px] font-bold border border-slate-200 mt-1 inline-block font-mono">DRAFT</span>
                      </div>
                    </td>
                    <td className="py-3 hidden sm:table-cell opacity-90">
                      <Badge type="course" />
                    </td>
                    <td className="py-3 font-mono text-slate-400 opacity-90">$199</td>
                    <td className="py-3">
                      <span className="px-2 py-0.5 text-[10px] rounded-md font-bold uppercase border bg-slate-50 text-slate-500 border-slate-200">
                        Draft
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <button
                        onClick={() => handleActionToast("Submitting Draft for Administrative Review...")}
                        className="p-1 px-2 bg-slate-900 text-white rounded hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        Submit Review
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Right Column (1/3 Width) */}
        <div className="space-y-6">
          
          {/* 5. Seller Pro / Featured Boost Upgrade Callout Card */}
          <div className="bg-slate-950 border border-slate-900 rounded-2xl p-5 text-white space-y-4 shadow-md relative overflow-hidden" id="seller-pro-upgrade">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none"></div>
            
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 bg-indigo-500/20 text-indigo-400 rounded-lg flex items-center justify-center">
                <Crown className="h-4.5 w-4.5" />
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-white tracking-tight">Seller Pro & Featured placement</h4>
                <p className="text-[10px] text-slate-400 font-mono">SaaS Platform Upgrades</p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed font-normal">
              Elevate your listing visibility, post premium verified badges, and unlock granular metric feeds.
            </p>

            <ul className="space-y-2.5 text-xs text-slate-200 font-normal">
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-indigo-400 shrink-0" />
                <span>Publish up to 20 Active Listings</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-indigo-400 shrink-0" />
                <span>Prominent "Featured Placement" Banner Boost</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-indigo-400 shrink-0" />
                <span>Administrative verification badge validation priority</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-indigo-400 shrink-0" />
                <span>Audience Demographic Analytics Preview tool</span>
              </li>
            </ul>

            <button
              onClick={() => onNavigate('Premium')}
              className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-1 cursor-pointer transition-shadow shadow-xs mt-2"
            >
              Explore Seller Pro <ArrowRight className="h-3 w-3" />
            </button>
          </div>

          {/* 6. Safety Notice Reminder Widget */}
          <SafetyNotice variant="warning" />

          {/* Activity Log Panel for additional dashboard feel */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-3xs space-y-3.5">
            <h4 className="text-xs font-mono font-bold text-slate-400 uppercase select-none flex items-center gap-1.5">
              <History className="h-3.5 w-3.5 text-slate-400" /> Recent Platform Log Actions
            </h4>

            <div className="space-y-3 text-xs leading-normal">
              {mockActivities.map((act) => (
                <div key={act.id} className="flex gap-2.5 items-start">
                  <span className={`h-1.5 w-1.5 rounded-full mt-1.5 shrink-0 ${
                    act.type === 'success' 
                      ? 'bg-emerald-500' 
                      : act.type === 'inquiry' 
                      ? 'bg-indigo-500' 
                      : 'bg-slate-400'
                  }`}></span>
                  <div className="flex-1">
                    <p className="font-bold text-slate-800">{act.event}</p>
                    <p className="text-[11px] text-slate-500 truncate">Asset: {act.target}</p>
                    <span className="text-[10px] text-slate-400 font-mono block mt-0.5">{act.time}</span>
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
