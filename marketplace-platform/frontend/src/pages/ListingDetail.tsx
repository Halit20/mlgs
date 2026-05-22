import { useState } from 'react';
import { dummyListings, dummyUsers } from '../data/dummy';
import { InquiryModal } from '../components/InquiryModal';
import { SafetyNotice } from '../components/ui/SafetyNotice';
import { User } from '../types';
import { 
  ArrowLeft, 
  ShieldCheck, 
  Mail, 
  Globe, 
  Sparkles, 
  CheckCircle, 
  Star, 
  Clock, 
  Users, 
  Briefcase, 
  MapPin, 
  Eye, 
  Share2,
  Lock,
  MessageSquare
} from 'lucide-react';

interface ListingDetailProps {
  id: string;
  onBack: () => void;
  onNavigate: (page: string) => void;
}

export default function ListingDetail({ id, onBack, onNavigate }: ListingDetailProps) {
  const listing = dummyListings.find(item => item.id === id) || dummyListings[0];
  
  // Find associated seller
  const seller = (dummyUsers.find(u => u.id === listing.sellerId) || {
    id: 'u-1',
    username: listing.sellerName,
    email: 'seller@example.com',
    role: 'seller' as const,
    isPremium: false,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces',
    createdAt: new Date().toISOString(),
    sellerRating: 4.8,
    sellerLevel: 'Pro Seller',
    joinedDate: 'Jan 2026',
    responseTime: '< 2 Hours',
    activeListingsCount: 3
  }) as User;

  // Inquiry modal state
  const [contactModalOpen, setContactModalOpen] = useState(false);

  const formatAudienceSize = (num?: number) => {
    if (!num) return 'N/A';
    return num.toLocaleString();
  };

  const isSocial = ['Instagram', 'TikTok', 'YouTube', 'Twitter'].includes(listing.platform);
  const audienceMetric = isSocial 
    ? (listing.metrics.followers || listing.metrics.subscribers || 0)
    : 0;

  return (
    <div className="space-y-6 font-sans py-2">
      {/* Return Navigation Button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-xs sm:text-sm text-slate-650 hover:text-slate-900 transition-colors font-semibold border border-slate-200 bg-white shadow-3xs rounded-xl px-4 py-2 w-max cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4 text-slate-500" /> Back to Discover Catalog
      </button>

      {/* Main Grid: Details on Left, Seller Profile Meta on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* LEFT COMPREHENSIVE DETAIL PANEL */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs space-y-6">
            
            {/* Title / Platform Banner Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4 border-b border-slate-100 pb-5">
              <div className="space-y-2">
                <span className={`inline-block px-3 py-1 text-[10px] font-mono font-bold rounded-lg uppercase tracking-wider ${
                  listing.platform === 'Instagram' ? 'bg-pink-50 text-pink-700 border border-pink-100' :
                  listing.platform === 'TikTok' ? 'bg-slate-950 text-white' :
                  listing.platform === 'YouTube' ? 'bg-rose-50 text-rose-700 border border-rose-100' :
                  'bg-indigo-50 text-indigo-700 border border-indigo-110'
                }`}>
                  {listing.platform} Asset Link
                </span>
                
                <h1 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug tracking-tight">
                  {listing.title}
                </h1>
                
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                  <span className="font-semibold text-slate-700">Niche: {listing.category}</span>
                  <span>•</span>
                  <span className="flex items-center gap-0.5">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" />
                    Top Location: {listing.country || 'Global'}
                  </span>
                </div>
              </div>

              {/* Asking Price Card */}
              <div className="bg-slate-50/80 border border-slate-200 rounded-xl px-5 py-3 text-center shrink-0 self-start sm:self-center min-w-[150px]">
                <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">Asking Price</span>
                <span className="text-xl sm:text-2xl font-black text-slate-900">${listing.price.toLocaleString()}</span>
                <span className="block text-[9px] text-emerald-600 font-mono font-bold uppercase mt-0.5">Direct Deal pricing</span>
              </div>
            </div>

            {/* Verification & Trust Badges Row */}
            <div className="flex flex-wrap gap-2 pt-1">
              {listing.isVerified && (
                <div className="bg-emerald-50 text-emerald-800 border border-emerald-100 px-3 py-1 rounded-lg text-[11px] sm:text-xs font-semibold flex items-center gap-1.5 shadow-2xs">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" /> Verified Ownership Badge
                </div>
              )}
              {listing.isReviewed && (
                <div className="bg-blue-50 text-blue-800 border border-blue-100 px-3 py-1 rounded-lg text-[11px] sm:text-xs font-semibold flex items-center gap-1.5 shadow-2xs">
                  <CheckCircle className="h-4 w-4 text-blue-600" /> Reviewed Listing Audit
                </div>
              )}
              {listing.isPremium && (
                <div className="bg-amber-50 text-amber-850 border border-amber-200/60 px-3 py-1 rounded-lg text-[11px] sm:text-xs font-semibold flex items-center gap-1.5 shadow-2xs">
                  <Star className="h-4 w-4 text-amber-500 fill-amber-500" /> Premium Boosted
                </div>
              )}
              {listing.isFeatured && (
                <div className="bg-indigo-50 text-indigo-850 border border-indigo-200/50 px-3 py-1 rounded-lg text-[11px] sm:text-xs font-semibold flex items-center gap-1.5 shadow-2xs">
                  <Sparkles className="h-4 w-4 text-indigo-500" /> Featured Placement
                </div>
              )}
            </div>

            {/* Dynamic Audience Analytics Bento-Grid */}
            <div className="space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Users className="h-4 w-4 text-slate-400" />
                Vetting Metrics Dashboard
              </h2>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                
                {isSocial ? (
                  <>
                    <div className="bg-slate-50/60 border border-slate-200/60 p-3 rounded-xl">
                      <span className="block text-[10px] text-slate-400 uppercase font-semibold tracking-wider">Followers / Subs</span>
                      <span className="text-base font-black text-slate-800">{formatAudienceSize(audienceMetric)}</span>
                    </div>

                    <div className="bg-slate-50/60 border border-slate-200/60 p-3 rounded-xl">
                      <span className="block text-[10px] text-slate-400 uppercase font-semibold tracking-wider">Engagement Rate</span>
                      <span className="text-base font-black text-slate-800">{listing.metrics.engagementRate || 'N/A'}%</span>
                    </div>

                    <div className="bg-slate-50/60 border border-slate-200/60 p-3 rounded-xl">
                      <span className="block text-[10px] text-slate-400 uppercase font-semibold tracking-wider">Average Video Views</span>
                      <span className="text-base font-black text-slate-800">{formatAudienceSize(listing.metrics.averageViews)}</span>
                    </div>

                    <div className="bg-slate-50/60 border border-slate-200/60 p-3 rounded-xl">
                      <span className="block text-[10px] text-slate-400 uppercase font-semibold tracking-wider">Monthly Core Reach</span>
                      <span className="text-base font-black text-slate-850">{formatAudienceSize(listing.metrics.monthlyReach)}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="bg-slate-50/60 border border-slate-200/60 p-3 rounded-xl col-span-2">
                      <span className="block text-[10px] text-slate-400 uppercase font-semibold tracking-wider">Product Type</span>
                      <span className="text-sm font-extrabold text-blue-700 tracking-tight">Full Licensing Rights</span>
                    </div>
                  </>
                )}

                <div className="bg-slate-50/60 border border-slate-200/60 p-3 rounded-xl">
                  <span className="block text-[10px] text-slate-400 uppercase font-semibold tracking-wider">Account Vintage</span>
                  <span className="text-base font-black text-slate-800">{listing.metrics.accountAge || 'N/A'}</span>
                </div>

                <div className="bg-slate-50/60 border border-slate-200/60 p-3 rounded-xl sm:col-span-3">
                  <span className="block text-[10px] text-slate-400 uppercase font-semibold tracking-wider">Monetization Pipeline</span>
                  <span className="text-xs font-bold text-slate-800">{listing.metrics.monetizationStatus || 'None / Not declared'}</span>
                </div>

              </div>
            </div>

            {/* Overview / Description Description */}
            <div className="space-y-3.5 pt-2">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Asset Specifications & Logistics
              </h2>
              <p className="text-slate-650 text-sm leading-relaxed whitespace-pre-line bg-slate-50/50 p-4 rounded-xl border border-slate-100">
                {listing.description}
              </p>
            </div>

            {/* Asset Handover Checkboxes */}
            <div className="p-4 bg-blue-50/30 border border-blue-105 rounded-xl space-y-3">
              <h4 className="text-xs font-bold text-blue-800 flex items-center gap-1.5 uppercase font-mono tracking-wider">
                <Briefcase className="h-4 w-4" />
                Review Transference Checklist
              </h4>
              <ul className="text-xs text-slate-650 space-y-1.5 list-disc list-inside">
                <li>Primary registration email login coordinates (fully original creation Gmail).</li>
                <li>Instant credential update instructions safely packaged.</li>
                <li>Direct support from the original owner for seamless private transition handshakes.</li>
                <li>Ownership validation has been physically logged and signed off by LGS administrators.</li>
              </ul>
            </div>

          </div>

          {/* No Payment Holding Safety block */}
          <SafetyNotice variant="warning" />
        </div>

        {/* RIGHT ACTION SIDEBAR */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Action Call Card */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs space-y-5">
            <div className="space-y-1.5">
              <h3 className="font-extrabold text-slate-900 text-sm uppercase tracking-wider">Marketplace Deal Deck</h3>
              <p className="text-xs text-slate-500 leading-normal">
                Submit an inquiry directly to the seller to negotiate numbers or ask questions securely.
              </p>
            </div>

            <div className="space-y-3">
              <button
                onClick={() => setContactModalOpen(true)}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-3xs"
              >
                <Mail className="h-4 w-4" /> Contact Seller
              </button>
              
              <button
                onClick={() => onNavigate('Messages')}
                className="w-full py-3 bg-white border border-slate-205 text-slate-705 hover:bg-slate-50 font-semibold rounded-xl text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageSquare className="h-4 w-4 text-slate-400" />
                Private Messages Center
              </button>
            </div>

            {/* Secure direct deal proposal option */}
            <div className="border-t border-slate-100 pt-3.5 select-none font-sans flex flex-col items-center">
              <button
                onClick={() => onNavigate('DirectDeals')}
                className="text-xs text-blue-600 hover:text-blue-700 font-bold flex items-center gap-1.5 cursor-pointer"
              >
                Propose Direct Deal terms &rarr;
              </button>
            </div>
          </div>

          {/* Detailed Seller Profile Dashboard */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-xs space-y-4">
            
            <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
              <img
                src={seller.avatarUrl || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces"}
                alt={seller.username}
                className="h-10 w-10 rounded-full border border-slate-100 shadow-3xs hover:scale-105 transition-transform"
                referrerPolicy="no-referrer"
              />
              <div>
                <span className="text-[10px] font-mono font-bold text-blue-600 uppercase block leading-none mb-1">Listed By</span>
                <span className="font-extrabold text-slate-800 text-sm block leading-none">{seller.username}</span>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-slate-600 leading-normal">
              
              <div className="flex justify-between items-center text-slate-500">
                <span>Seller Trust Tier</span>
                <span className="font-bold text-slate-800 bg-slate-50 border border-slate-200/60 px-2 py-0.5 rounded-sm">
                  {seller.sellerLevel || 'Member'}
                </span>
              </div>

              <div className="flex justify-between items-center text-slate-500">
                <span>Seller Feedbacks</span>
                <span className="font-bold text-amber-700 flex items-center gap-0.5">
                  <Star className="h-3.5 w-3.5 fill-amber-55 text-amber-500" />
                  {seller.sellerRating || '4.8'} / 5.0
                </span>
              </div>

              <div className="flex justify-between items-center text-slate-500">
                <span>Response Speed</span>
                <span className="font-bold text-slate-800 flex items-center gap-0.5">
                  <Clock className="h-3.5 w-3.5 text-slate-450" />
                  {seller.responseTime || '< 2 Hours'}
                </span>
              </div>

              <div className="flex justify-between items-center text-slate-500">
                <span>Active Listings Count</span>
                <span className="font-bold text-blue-700">{seller.activeListingsCount || '3'} active</span>
              </div>

              <div className="flex justify-between items-center text-slate-500">
                <span>Platform Joined Date</span>
                <span className="font-bold text-slate-800">{seller.joinedDate || 'Jan 2026'}</span>
              </div>
            </div>

          </div>

          {/* Vetting telemetry audits */}
          <div className="bg-slate-50 border border-slate-250 p-5 rounded-2xl space-y-3.5">
            <h4 className="text-xs font-black uppercase text-slate-700 tracking-wider">
              Asset Vetting Logs
            </h4>
            <div className="space-y-2.5 text-xs">
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-850">Live API Ownership Proof</p>
                  <p className="text-slate-500 text-[10px] leading-snug">The platform has verified authorization tokens associated with this asset.</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-850">Hand-reviewed Metadata</p>
                  <p className="text-slate-500 text-[10px] leading-snug">LGS administrators review all metrics fields and account statuses manually.</p>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Inquiry Modal container */}
      <InquiryModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        listingTitle={listing.title}
        price={listing.price}
      />
    </div>
  );
}
