import React, { useState, useEffect } from 'react';
import { dummyListings } from '../data/dummy';
import { PlatformType, Listing } from '../types';
import { EmptyState } from '../components/ui/EmptyState';
import { InquiryModal } from '../components/InquiryModal';
import { 
  Search, 
  SlidersHorizontal, 
  Star, 
  ShieldCheck, 
  ArrowRight, 
  Heart, 
  MapPin, 
  Users, 
  Share2, 
  RotateCcw,
  CheckCircle,
  HelpCircle
} from 'lucide-react';

interface BrowseProps {
  onNavigate: (page: string) => void;
  onSelectListing: (id: string) => void;
}

export default function Browse({ onNavigate, onSelectListing }: BrowseProps) {
  // Main Search and Sort State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPriceRange, setSelectedPriceRange] = useState('All');
  const [selectedAudienceSize, setSelectedAudienceSize] = useState('All');
  const [selectedCountry, setSelectedCountry] = useState('All');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [sortBy, setSortBy] = useState('newest');

  // Interactive Saved States (Bookmarks)
  const [savedListings, setSavedListings] = useState<string[]>([]);
  
  // Mobile filter visibility
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Contact Seller modal state
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [activeContactListing, setActiveContactListing] = useState({ title: '', price: 0 });

  // Load quick searches from homepage redirect
  useEffect(() => {
    const savedQuery = localStorage.getItem('search_query');
    if (savedQuery) {
      setSearchQuery(savedQuery);
      localStorage.removeItem('search_query');
    }

    const savedPlatform = localStorage.getItem('quick_filter_platform');
    if (savedPlatform) {
      setSelectedPlatform(savedPlatform);
      localStorage.removeItem('quick_filter_platform');
    }

    const savedCategory = localStorage.getItem('quick_filter_category');
    if (savedCategory) {
      setSelectedCategory(savedCategory);
      localStorage.removeItem('quick_filter_category');
    }
  }, []);

  const handleOpenContactModal = (e: React.MouseEvent, title: string, price: number) => {
    e.stopPropagation(); // prevent card click navigation
    setActiveContactListing({ title, price });
    setContactModalOpen(true);
  };

  const handleToggleSave = (e: React.MouseEvent, id: string) => {
    e.stopPropagation(); // prevent card click navigation
    if (savedListings.includes(id)) {
      setSavedListings(prev => prev.filter(item => item !== id));
    } else {
      setSavedListings(prev => [...prev, id]);
    }
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedPlatform('All');
    setSelectedCategory('All');
    setSelectedPriceRange('All');
    setSelectedAudienceSize('All');
    setSelectedCountry('All');
    setVerifiedOnly(false);
    setFeaturedOnly(false);
    setSortBy('newest');
  };

  // Filter lists matching
  const filteredListings = dummyListings.filter(listing => {
    // Search keyword
    const lowerQuery = searchQuery.toLowerCase();
    const matchesSearch = !searchQuery || 
                          listing.title.toLowerCase().includes(lowerQuery) ||
                          listing.category.toLowerCase().includes(lowerQuery) ||
                          listing.description.toLowerCase().includes(lowerQuery) ||
                          listing.platform.toLowerCase().includes(lowerQuery);

    // Platform
    const matchesPlatform = selectedPlatform === 'All' || listing.platform === selectedPlatform;

    // Category
    const matchesCategory = selectedCategory === 'All' || 
                            listing.category.toLowerCase() === selectedCategory.toLowerCase();

    // Price Range
    let matchesPrice = true;
    if (selectedPriceRange !== 'All') {
      const p = listing.price;
      if (selectedPriceRange === 'under-500') matchesPrice = p < 500;
      else if (selectedPriceRange === '500-1000') matchesPrice = p >= 500 && p <= 1000;
      else if (selectedPriceRange === '1000-5000') matchesPrice = p >= 1000 && p <= 5000;
      else if (selectedPriceRange === '5000-plus') matchesPrice = p >= 5000;
    }

    // Audience Size
    let matchesAudience = true;
    if (selectedAudienceSize !== 'All') {
      // For social, grab followers or subs. Digital products match 'All' unless they fall under N/A
      const aud = listing.metrics.followers || listing.metrics.subscribers || 0;
      if (selectedAudienceSize === '2k-5k') matchesAudience = aud >= 2000 && aud <= 5000;
      else if (selectedAudienceSize === '5k-20k') matchesAudience = aud >= 5000 && aud <= 20000;
      else if (selectedAudienceSize === '20k-100k') matchesAudience = aud >= 20000 && aud <= 100000;
      else if (selectedAudienceSize === '100k-plus') matchesAudience = aud >= 100000;
    }

    // Country
    const matchesCountry = selectedCountry === 'All' || listing.country === selectedCountry;

    // Verified
    const matchesVerified = !verifiedOnly || listing.isVerified;

    // Featured
    const matchesFeatured = !featuredOnly || listing.isFeatured;

    return matchesSearch && matchesPlatform && matchesCategory && matchesPrice && matchesAudience && matchesCountry && matchesVerified && matchesFeatured;
  });

  // Sort lists
  const sortedListings = [...filteredListings].sort((a, b) => {
    if (sortBy === 'newest') {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
    if (sortBy === 'price_asc') {
      return a.price - b.price;
    }
    if (sortBy === 'price_desc') {
      return b.price - a.price;
    }
    if (sortBy === 'audience_desc') {
      const audB = b.metrics.followers || b.metrics.subscribers || 0;
      const audA = a.metrics.followers || a.metrics.subscribers || 0;
      return audB - audA;
    }
    if (sortBy === 'engagement_desc') {
      const engB = b.metrics.engagementRate || 0;
      const engA = a.metrics.engagementRate || 0;
      return engB - engA;
    }
    return 0;
  });

  const formatAudienceSize = (num?: number) => {
    if (!num) return 'N/A';
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(0) + 'K';
    return num.toString();
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Top Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">Marketplace Asset Catalog</h1>
          <p className="text-xs sm:text-sm text-slate-500">Discover vetted social assets, channels, and course materials. Transact privately with zero system commissions.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-semibold text-slate-500 bg-slate-50 border border-slate-200/50 px-3 py-1.5 rounded-lg shrink-0">
            {sortedListings.length} Products listed
          </span>
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="md:hidden flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-250 text-slate-705 text-xs font-semibold rounded-lg shadow-2xs hover:bg-slate-50 cursor-pointer text-slate-650"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Filters
          </button>
        </div>
      </div>

      {/* Main Grid: Filters on Left, Grid Catalog on Right */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* LEFT FILTER SIDEBAR (Desktop) */}
        <aside className={`md:col-span-3 space-y-5 bg-[#f8fafc] border border-slate-200/60 p-5 rounded-xl ${showMobileFilters ? 'block' : 'hidden md:block'}`}>
          <div className="flex justify-between items-center pb-3 border-b border-slate-200">
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
              <SlidersHorizontal className="h-3.5 w-3.5 text-slate-500" />
              Filter Catalog
            </span>
            <button
              onClick={handleResetFilters}
              className="text-[11px] font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Reset All
            </button>
          </div>

          {/* Search phrase inside filters */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              Search Phrase
            </label>
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Keywords..."
                value={searchQuery}
                aria-label="Search Phrase"
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-250 rounded-lg text-xs text-slate-850 placeholder-slate-401 outline-hidden focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Filter by Platform */}
          <div className="space-y-1.5">
            <label htmlFor="platform-select" className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              Platform Type
            </label>
            <select
              id="platform-select"
              value={selectedPlatform}
              onChange={(e) => setSelectedPlatform(e.target.value)}
              className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 focus:outline-hidden focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            >
              <option value="All">All Platforms</option>
              <option value="Instagram">Instagram</option>
              <option value="TikTok">TikTok</option>
              <option value="YouTube">YouTube</option>
              <option value="Twitter">X / Twitter</option>
              <option value="Digital Product">Digital Product</option>
              <option value="Course / eBook">Course / eBook</option>
            </select>
          </div>

          {/* Filter by Category */}
          <div className="space-y-1.5">
            <label htmlFor="category-select" className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              Niche Category
            </label>
            <select
              id="category-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 focus:outline-hidden focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            >
              <option value="All">All Niches</option>
              <option value="Travel">Travel & Adventure</option>
              <option value="Motivation">Motivation & Self-Growth</option>
              <option value="Tech">Technology & Gadgets</option>
              <option value="Fitness">Fitness & Health</option>
              <option value="Education">Education & Resources</option>
              <option value="Fashion">Fashion & Streetwear</option>
              <option value="Gaming">Gaming & Shorts</option>
              <option value="Business">Business & No-Code</option>
            </select>
          </div>

          {/* Filter by Price Range */}
          <div className="space-y-1.5">
            <label htmlFor="price-select" className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              Asking Price
            </label>
            <select
              id="price-select"
              value={selectedPriceRange}
              onChange={(e) => setSelectedPriceRange(e.target.value)}
              className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 focus:outline-hidden focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            >
              <option value="All">All prices</option>
              <option value="under-500">Under $500</option>
              <option value="500-1000">$500 - $1,000</option>
              <option value="1000-5000">$1,000 - $5,000</option>
              <option value="5000-plus">$5,000+</option>
            </select>
          </div>

          {/* Filter by Audience Size */}
          <div className="space-y-1.5">
            <label htmlFor="audience-select" className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              Audience Size
            </label>
            <select
              id="audience-select"
              value={selectedAudienceSize}
              onChange={(e) => setSelectedAudienceSize(e.target.value)}
              className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 focus:outline-hidden focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            >
              <option value="All">All sizes</option>
              <option value="2k-5k">2K - 5K</option>
              <option value="5k-20k">5K - 20K</option>
              <option value="20k-100k">20K - 100K</option>
              <option value="100k-plus">100K+</option>
            </select>
          </div>

          {/* Filter by Country */}
          <div className="space-y-1.5">
            <label htmlFor="country-select" className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              Top Country
            </label>
            <select
              id="country-select"
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 focus:outline-hidden focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            >
              <option value="All">Global / Any</option>
              <option value="Global">Global Brand</option>
              <option value="United States">United States</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="Germany">Germany</option>
              <option value="European Union">European Union</option>
            </select>
          </div>

          {/* Core Toggles */}
          <div className="space-y-2.5 pt-2 border-t border-slate-200/60">
            <label htmlFor="verified-checkbox" className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer select-none">
              <input
                id="verified-checkbox"
                type="checkbox"
                checked={verifiedOnly}
                onChange={(e) => setVerifiedOnly(e.target.checked)}
                className="h-4 w-4 rounded-sm border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
              Verified Ownership only
            </label>

            <label htmlFor="featured-checkbox" className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer select-none">
              <input
                id="featured-checkbox"
                type="checkbox"
                checked={featuredOnly}
                onChange={(e) => setFeaturedOnly(e.target.checked)}
                className="h-4 w-4 rounded-sm border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
              Featured Boosts only
            </label>
          </div>
        </aside>

        {/* RIGHT CATALOG VIEWER */}
        <section className="md:col-span-9 space-y-4">
          
          {/* Controls: Search keyword, sorts, count */}
          <div className="flex flex-col sm:flex-row justify-between items-center bg-white border border-slate-200/80 p-3 rounded-xl gap-3 text-xs">
            <div className="w-full sm:w-auto flex items-center gap-2 text-slate-400 pl-1.5">
              <span>Displaying <b>{sortedListings.length}</b> matches</span>
            </div>
            
            <div className="w-full sm:w-auto flex items-center justify-end gap-2 shrink-0">
              <label htmlFor="sort-select" className="text-slate-500 font-medium shrink-0">Sort By:</label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-blue-500 focus:border-blue-500 pr-7"
              >
                <option value="newest">Listing Rank: Newest</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="audience_desc">Audience: Largest</option>
                <option value="engagement_desc">Highest Engagement</option>
              </select>
            </div>
          </div>

          {/* Products stack */}
          {sortedListings.length > 0 ? (
            <div className="space-y-4">
              {sortedListings.map((listing) => {
                const isSocial = ['Instagram', 'TikTok', 'YouTube', 'Twitter'].includes(listing.platform);
                const audienceMetric = isSocial 
                  ? (listing.metrics.followers || listing.metrics.subscribers || 0)
                  : 0;
                
                return (
                  <div
                    key={listing.id}
                    onClick={() => onSelectListing(listing.id)}
                    className="bg-white border border-slate-200/80 hover:border-slate-300 hover:shadow-2xs hover:-translate-y-0.5 transition-all duration-150 p-4 sm:p-5 rounded-xl cursor-pointer relative flex flex-col justify-between gap-4"
                  >
                    {/* Header: Title, Platforms badge, Boosts indicators */}
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-2 border-b border-slate-50 pb-3">
                      <div className="space-y-1 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className={`font-mono font-bold text-[10px] px-2 py-0.5 rounded-full border ${
                            listing.platform === 'Instagram' ? 'bg-pink-50 text-pink-700 border-pink-100' :
                            listing.platform === 'TikTok' ? 'bg-slate-900 text-white border-slate-800' :
                            listing.platform === 'YouTube' ? 'bg-rose-50 text-rose-700 border-rose-100' :
                            listing.platform === 'Twitter' ? 'bg-sky-50 text-sky-750 border-sky-100' :
                            'bg-indigo-50 text-indigo-700 border-indigo-100'
                          }`}>
                            {listing.platform}
                          </span>
                          <span className="text-slate-400 font-semibold">•</span>
                          <span className="text-slate-500 font-semibold">{listing.category}</span>
                          
                          {listing.country && (
                            <>
                              <span className="text-slate-400 font-semibold">•</span>
                              <span className="text-slate-500 font-semibold flex items-center gap-0.5">
                                <MapPin className="h-3 w-3 text-slate-400" />
                                {listing.country}
                              </span>
                            </>
                          )}
                        </div>

                        <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-snug line-clamp-1 hover:text-blue-600">
                          {listing.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-start">
                        {listing.isFeatured && (
                          <span className="px-2 py-0.5 bg-amber-55 text-amber-800 border border-amber-200 font-mono text-[9px] font-bold rounded-sm tracking-wide uppercase shadow-3xs">
                            Featured
                          </span>
                        )}
                        {listing.isVerified && (
                          <span className="px-2 py-0.5 bg-emerald-55 text-emerald-800 border border-emerald-100 font-mono text-[9px] font-black rounded-sm tracking-wide uppercase shadow-3xs">
                            Verified
                          </span>
                        )}
                        <button
                          onClick={(e) => handleToggleSave(e, listing.id)}
                          aria-label="Save listing"
                          className={`p-1.5 rounded-lg border cursor-pointer transition-colors ${
                            savedListings.includes(listing.id)
                              ? 'bg-rose-50 border-rose-200 text-rose-500 hover:bg-rose-100/60'
                              : 'bg-slate-50 border-slate-205 text-slate-400 hover:text-slate-600 hover:bg-slate-100/80'
                          }`}
                        >
                          <Heart className={`h-4 w-4 ${savedListings.includes(listing.id) ? 'fill-current' : ''}`} />
                        </button>
                      </div>
                    </div>

                    {/* Middle grid parameters */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-1 text-xs text-slate-600 leading-normal">
                      {isSocial ? (
                        <>
                          <div className="bg-slate-50/50 p-2 rounded-lg border border-slate-100">
                            <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Audience</span>
                            <span className="font-extrabold text-slate-800 flex items-center gap-1">
                              <Users className="h-3.5 w-3.5 text-slate-400" />
                              {formatAudienceSize(audienceMetric)}
                            </span>
                          </div>
                          <div className="bg-slate-50/50 p-2 rounded-lg border border-slate-100">
                            <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Engagement</span>
                            <span className="font-bold text-slate-800">{listing.metrics.engagementRate || 'N/A'}%</span>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="bg-slate-50/50 p-2 rounded-lg border border-slate-100 col-span-2">
                            <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Product Scope</span>
                            <span className="font-semibold text-slate-800">Master Reseller Rights (MRR) Included</span>
                          </div>
                        </>
                      )}

                      <div className="bg-slate-50/50 p-2 rounded-lg border border-slate-100">
                        <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Seller Level</span>
                        <span className="font-semibold text-slate-700">Pro Creator</span>
                      </div>
                      
                      <div className="bg-slate-50/50 p-2 rounded-lg border border-slate-100">
                        <span className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Verification State</span>
                        <span className="font-semibold text-emerald-750 flex items-center gap-0.5">
                          <CheckCircle className="h-3.5 w-3.5 text-emerald-500" />
                          Reviewed Page
                        </span>
                      </div>
                    </div>

                    {/* Short excerpt */}
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed font-normal">
                      {listing.description}
                    </p>

                    {/* Footer Row: Price, Buyer Actions */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="text-[9px] font-bold text-slate-400 block uppercase tracking-wider">Asking Price</span>
                        <span className="text-lg font-black text-slate-900">${listing.price.toLocaleString()}</span>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => onSelectListing(listing.id)}
                          className="px-4 py-2 border border-slate-205 hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                        >
                          View Listings Metrics
                        </button>
                        <button
                          onClick={(e) => handleOpenContactModal(e, listing.title, listing.price)}
                          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-lg transition-colors cursor-pointer"
                        >
                          Contact Seller
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <EmptyState type="listings" className="py-16 bg-white" />
          )}
        </section>
      </div>

      {/* Reusable Inquiry Modal */}
      <InquiryModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
        listingTitle={activeContactListing.title}
        price={activeContactListing.price}
      />
    </div>
  );
}
