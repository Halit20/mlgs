import React, { useState } from 'react';
import { dummyListings } from '../data/dummy';
import { SafetyNotice } from '../components/ui/SafetyNotice';
import { InquiryModal } from '../components/InquiryModal';
import { 
  Search, 
  ArrowRight, 
  Instagram, 
  Video, 
  Youtube, 
  BookOpen, 
  Award, 
  Globe, 
  Users, 
  ShieldCheck, 
  Building2, 
  User, 
  DollarSign, 
  ArrowUpRight,
  TrendingUp,
  FileText
} from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
  onSelectListing: (id: string) => void;
}

export default function Home({ onNavigate, onSelectListing }: HomeProps) {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Contact Seller State
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [activeContactListing, setActiveContactListing] = useState({ title: '', price: 0 });

  // Filter listings to only show Featured ones (max 6)
  const featuredListings = dummyListings.filter(l => l.isFeatured).slice(0, 6);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('search_query', searchQuery);
    onNavigate('Browse');
  };

  const handleQuickPlatformSearch = (platformValue: string) => {
    localStorage.setItem('quick_filter_platform', platformValue);
    onNavigate('Browse');
  };

  const handleQuickCategorySearch = (categoryValue: string) => {
    localStorage.setItem('quick_filter_category', categoryValue);
    onNavigate('Browse');
  };

  const handleOpenContactModal = (title: string, price: number) => {
    setActiveContactListing({ title, price });
    setContactModalOpen(true);
  };

  const formatAudienceSize = (num?: number) => {
    if (!num) return 'N/A';
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(0) + 'K';
    return num.toString();
  };

  return (
    <div className="space-y-10 py-2">
      {/* Hero Section */}
      <section className="bg-[#f8fafc] border border-slate-200/80 rounded-2xl py-14 px-6 md:px-12 relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-800 rounded-full border border-blue-100">
            <TrendingUp className="h-3.5 w-3.5" />
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider">
              LGS Internal Marketplace Platform
            </span>
          </div>
          
          <h1 className="text-3xl md:text-[42px] font-extrabold tracking-tight text-slate-900 leading-[1.15]">
            Discover social media assets, theme pages, <br className="hidden md:inline" />
            and digital products in one open marketplace.
          </h1>
          
          <p className="text-sm md:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Browse verified listings, compare audience engagement stats, and contact sellers directly. 
            All buyer-seller discussions and transactions are handled privately outside the platform.
          </p>

          {/* Quick Search Input */}
          <form onSubmit={handleSearchSubmit} className="max-w-xl mx-auto bg-white p-1.5 rounded-xl border border-slate-200 shadow-xs flex items-center gap-2 mt-4">
            <div className="flex-1 flex items-center pl-3">
              <Search className="h-4 w-4 text-slate-400 shrink-0" />
              <input
                type="text"
                placeholder="Search Instagram pages, TikToks, eBooks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-0 text-sm py-2 px-2 text-slate-800 placeholder-slate-401 outline-hidden focus:ring-0"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs sm:text-sm rounded-lg transition-colors cursor-pointer shrink-0"
            >
              Search
            </button>
          </form>

          {/* Core Trust Badges */}
          <div className="flex flex-wrap justify-center items-center gap-y-2 gap-x-6 pt-5 text-xs text-slate-500 font-medium">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              Reviewed Listings
            </span>
            <span className="text-slate-300">•</span>
            <span className="flex items-center gap-1.5">
              <Award className="h-4 w-4 text-amber-500" />
              Verified Ownership
            </span>
            <span className="text-slate-300">•</span>
            <span className="flex items-center gap-1.5">
              <DollarSign className="h-4 w-4 text-blue-500" />
              No Payment Holding
            </span>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 pt-4">
            <button
              onClick={() => onNavigate('Browse')}
              className="w-full sm:w-auto px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm rounded-lg flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              Browse All Listings
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => onNavigate('Listings')}
              className="w-full sm:w-auto px-6 py-2.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-medium text-sm rounded-lg cursor-pointer transition-colors"
            >
              Start Selling
            </button>
          </div>
        </div>
      </section>

      {/* Quick Platform Filters */}
      <section className="space-y-4">
        <h2 className="text-xs font-mono uppercase tracking-wider text-slate-400 text-center">
          Filter Marketplace by Asset Platform
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { name: 'Instagram Accounts', icon: <Instagram className="h-5 w-5 text-pink-600" />, value: 'Instagram' },
            { name: 'TikTok Accounts', icon: <Video className="h-5 w-5 text-slate-900" />, value: 'TikTok' },
            { name: 'YouTube Channels', icon: <Youtube className="h-5 w-5 text-rose-600" />, value: 'YouTube' },
            { name: 'X / Twitter Profiles', icon: <Globe className="h-5 w-5 text-sky-500" />, value: 'Twitter' },
            { name: 'Digital Products', icon: <FileText className="h-5 w-5 text-indigo-600" />, value: 'Digital Product' },
            { name: 'Courses & eBooks', icon: <BookOpen className="h-5 w-5 text-emerald-650" />, value: 'Course' }
          ].map((pf) => (
            <button
              key={pf.name}
              onClick={() => handleQuickPlatformSearch(pf.value)}
              className="flex flex-col items-center justify-center p-4 bg-white border border-slate-200/80 rounded-xl hover:border-slate-300 hover:-translate-y-0.5 text-center transition-all duration-150 cursor-pointer group shadow-3xs hover:shadow-2xs"
            >
              <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-slate-100 transition-colors">
                {pf.icon}
              </div>
              <span className="mt-2.5 text-xs font-semibold text-slate-800">
                {pf.name}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Listings Preview */}
      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-slate-900 font-sans tracking-tight">
              Featured Listings Boost
            </h2>
            <p className="text-xs text-slate-500">
              Hand-reviewed assets and guides actively listed by verified digital owners.
            </p>
          </div>
          <button
            onClick={() => onNavigate('Browse')}
            className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
          >
            See all listings
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredListings.map((listing) => {
            const isSocial = ['Instagram', 'TikTok', 'YouTube', 'Twitter'].includes(listing.platform);
            const audienceMetric = isSocial 
              ? (listing.metrics.followers || listing.metrics.subscribers || 0)
              : 0;

            return (
              <div 
                key={listing.id}
                className="bg-white border border-slate-200/80 shadow-3xs hover:shadow-2xs hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-150 rounded-xl p-5 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  {/* Status badges */}
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold text-blue-600 px-2.5 py-0.5 bg-blue-50/55 rounded-full border border-blue-100/30 flex items-center gap-1 max-w-max">
                      {listing.platform}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {listing.isFeatured && (
                        <span className="px-2 py-0.5 bg-amber-50 text-amber-800 border border-amber-200 font-mono text-[9px] font-bold rounded-sm tracking-wide uppercase">
                          Featured
                        </span>
                      )}
                      {listing.isVerified && (
                        <span className="px-2 py-0.5 bg-emerald-50 text-emerald-800 border border-emerald-100 font-mono text-[9px] font-black rounded-sm tracking-wide uppercase">
                          Verified
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="font-bold text-slate-900 leading-snug line-clamp-2 text-sm md:text-base hover:text-blue-600 cursor-pointer min-h-[44px]" onClick={() => onSelectListing(listing.id)}>
                    {listing.title}
                  </h3>

                  <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                    {listing.description}
                  </p>

                  {/* Core stats parameters */}
                  <div className="pt-2 grid grid-cols-2 gap-2 border-t border-slate-50 text-[12px] text-slate-600">
                    <div>
                      <span className="text-slate-400 block text-[10px] font-semibold uppercase tracking-wider">Category</span>
                      <span className="font-semibold text-slate-800">{listing.category}</span>
                    </div>
                    {isSocial ? (
                      <div>
                        <span className="text-slate-400 block text-[10px] font-semibold uppercase tracking-wider">Audience Size</span>
                        <span className="font-bold text-slate-800">{formatAudienceSize(audienceMetric)}</span>
                      </div>
                    ) : (
                      <div>
                        <span className="text-slate-400 block text-[10px] font-semibold uppercase tracking-wider">Delivery</span>
                        <span className="font-semibold text-slate-800 text-[11px]">Instant Download</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="text-left">
                    <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">Price</span>
                    <span className="text-base font-black text-slate-900">${listing.price.toLocaleString()}</span>
                  </div>

                  <div className="flex gap-1.5 shrink-0">
                    <button
                      onClick={() => onSelectListing(listing.id)}
                      className="px-3 py-1.5 border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                    >
                      View
                    </button>
                    <button
                      onClick={() => handleOpenContactModal(listing.title, listing.price)}
                      className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-lg transition-colors cursor-pointer"
                    >
                      Contact Seller
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Popular Categories */}
      <section className="space-y-6">
        <div className="space-y-1 text-center font-sans">
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Popular Listing Categories</h2>
          <p className="text-xs text-slate-500">Fast explore of niches and assets currently requested by digital acquirers</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {[
            { name: 'Instagram Accounts', count: '14,200 listed', icon: <Instagram className="h-4 w-4" />, search: 'Instagram' },
            { name: 'TikTok Accounts', count: '9,810 listed', icon: <Video className="h-4 w-4" />, search: 'TikTok' },
            { name: 'YouTube Channels', count: '4,520 listed', icon: <Youtube className="h-4 w-4" />, search: 'YouTube' },
            { name: 'Theme Pages', count: '3,100 listed', icon: <Users className="h-4 w-4" />, search: 'Instagram' },
            { name: 'Digital Products', count: '1,890 listed', icon: <FileText className="h-4 w-4" />, search: 'Digital Product' },
            { name: 'Courses & eBooks', count: '1,250 listed', icon: <BookOpen className="h-4 w-4" />, search: 'Course' },
            { name: 'Business Accounts', count: '5,800 listed', icon: <Building2 className="h-4 w-4" />, search: 'Twitter' },
            { name: 'Personal Brand Accounts', count: '940 listed', icon: <User className="h-4 w-4" />, search: 'Instagram' }
          ].map((cat) => (
            <button
              key={cat.name}
              onClick={() => handleQuickPlatformSearch(cat.search)}
              className="flex items-center gap-3 p-3.5 bg-white border border-slate-200/80 hover:border-slate-300 hover:-translate-y-0.5 rounded-xl transition-all duration-150 cursor-pointer shadow-3xs hover:shadow-2xs group"
            >
              <div className="p-2 bg-slate-50 rounded-lg group-hover:bg-slate-100 transition-colors text-slate-500 shrink-0">
                {cat.icon}
              </div>
              <div className="text-left font-sans">
                <div className="text-xs font-semibold text-slate-800 block leading-tight group-hover:text-blue-600 transition-colors">{cat.name}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">{cat.count}</div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* How It Works Preview */}
      <section className="space-y-8 bg-slate-50 border border-slate-200/60 rounded-2xl p-8 max-w-5xl mx-auto">
        <div className="space-y-1 text-center">
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">Direct Connection Model</h2>
          <p className="text-xs text-slate-500">How the platform functions with zero fees and private deal contracts</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* For Buyers */}
          <div className="space-y-3 bg-white p-5 rounded-xl border border-slate-200/80 shadow-3xs hover:shadow-2xs transition-all duration-150">
            <span className="inline-block px-2.5 py-0.5 bg-blue-50 text-blue-700 text-[10px] font-bold font-mono uppercase tracking-wide rounded-sm border border-blue-100/50">
              For Buyers
            </span>
            <h3 className="text-sm font-bold text-slate-800">1. Browse & Evaluate</h3>
            <p className="text-xs text-slate-600 leading-normal font-sans">
              Filter through verified social accounts, niche communities, and course guides. Contact the seller directly via private message with Direct Buyer-Seller Discussion.
            </p>
          </div>

          {/* For Sellers */}
          <div className="space-y-3 bg-white p-5 rounded-xl border border-slate-200/80 shadow-3xs hover:shadow-2xs transition-all duration-150">
            <span className="inline-block px-2.5 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold font-mono uppercase tracking-wide rounded-sm border border-emerald-100/50">
              For Sellers
            </span>
            <h3 className="text-sm font-bold text-slate-800">2. Verify & List</h3>
            <p className="text-xs text-slate-600 leading-normal font-sans">
              Post your social handles and course materials. Provide audience stats and verify handle credentials with administrators to display verified trust badges.
            </p>
          </div>

          {/* For Platform */}
          <div className="space-y-3 bg-white p-5 rounded-xl border border-slate-200/80 shadow-3xs hover:shadow-2xs transition-all duration-150">
            <span className="inline-block px-2.5 py-0.5 bg-slate-100 text-slate-700 text-[10px] font-bold font-mono uppercase tracking-wide rounded-sm border border-slate-200/50">
              For Platform
            </span>
            <h3 className="text-sm font-bold text-slate-800">3. Match & Assist</h3>
            <p className="text-xs text-slate-600 leading-normal font-sans">
              Our service verifies ownership telemetry and organizes discovery. We support clean matching but are based on **No Payment Holding, with No Buyer-Seller Payment Processing**.
            </p>
          </div>
        </div>
      </section>

      {/* Safety Notice block */}
      <section className="max-w-4xl mx-auto">
        <SafetyNotice variant="warning" />
      </section>

      {/* Footer CTA Section */}
      <section className="py-12 bg-slate-900 rounded-2xl text-center px-4 space-y-5 text-white">
        <h3 className="text-xl md:text-2xl font-bold tracking-tight">Ready to transfer or discover digital assets?</h3>
        <p className="text-xs text-slate-400 max-w-md mx-auto leading-normal font-sans">
          Post listings absolutely fee-free, or get in touch with verified digital owners across direct private deals easily.
        </p>
        <div className="flex justify-center items-center gap-3 pt-2">
          <button
            onClick={() => onNavigate('Browse')}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg cursor-pointer transition-colors"
          >
            Explore Active Listings
          </button>
          <button
            onClick={() => onNavigate('Listings')}
            className="px-5 py-2.5 bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700 font-semibold text-xs rounded-lg cursor-pointer transition-colors"
          >
            Create Free Listing
          </button>
        </div>
      </section>

      {/* Inquiry Modal */}
      <InquiryModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        listingTitle={activeContactListing.title}
        price={activeContactListing.price}
      />
    </div>
  );
}
