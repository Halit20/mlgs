import React, { useState } from 'react';
import { dummyListings } from '../data/dummy';
import { Listing, PlatformType } from '../types';
import { 
  ShieldCheck, 
  Plus, 
  Sparkles, 
  Layers, 
  Search, 
  Trash2, 
  CheckCircle, 
  RefreshCw,
  Clock,
  ExternalLink,
  PlusCircle,
  HelpCircle,
  FileCheck2,
  AlertTriangle
} from 'lucide-react';
import Badge from '../components/ui/Badge';
import EmptyState from '../components/ui/EmptyState';

// Let's seed initial editable structures from dummyListings
const initialListings: Listing[] = [ ...dummyListings ];

export default function Listings({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [listings, setListings] = useState<Listing[]>(initialListings);
  const [filterType, setFilterType] = useState<string>('All');
  
  // Listing Creator Form toggle
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [platform, setPlatform] = useState<PlatformType>('Instagram');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [followers, setFollowers] = useState('');
  const [description, setDescription] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  // Verification simulation local states
  const [verifyingListingId, setVerifyingListingId] = useState<string | null>(null);
  const [verificationCode, setVerificationCode] = useState('');
  const [isCheckingLicense, setIsCheckingLicense] = useState(false);
  const [licenseCompleted, setLicenseCompleted] = useState(false);

  // Listing Promotions toast
  const [alertText, setAlertText] = useState('');

  const showAlert = (msg: string) => {
    setAlertText(msg);
    setTimeout(() => setAlertText(''), 3000);
  };

  const handleCreateListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price) return;

    // Create a new listing instance
    const newL: Listing = {
      id: `list-custom-${Date.now()}`,
      title,
      description: description || 'No transfer instructions recorded.',
      platform,
      category: category || 'General',
      price: Number(price),
      sellerId: 'u-1',
      sellerName: 'alex_creator',
      isPremium: false,
      isFeatured: false,
      isVerified: false,
      isReviewed: false,
      status: 'under-review', // initial state is Pending Review
      createdAt: new Date().toISOString(),
      metrics: {
        followers: Number(followers) || 0,
        accountAge: 'N/A',
        monetizationStatus: 'Direct Brand Deals'
      }
    };

    setListings([newL, ...listings]);
    setFilterType('Pending Review');
    setIsSuccess(true);
    resetForm();
    setTimeout(() => setIsSuccess(false), 4000);
  };

  const resetForm = () => {
    setTitle('');
    setPlatform('Instagram');
    setCategory('');
    setPrice('');
    setFollowers('');
    setDescription('');
    setShowForm(false);
  };

  // Archive a listing
  const handleArchive = (id: string, name: string) => {
    setListings(listings.map(l => l.id === id ? { ...l, status: 'sold' as any } : l));
    showAlert(`Listing "${name}" has been marked as Sold.`);
  };

  // Promote a listing (Toggle feature)
  const handlePromote = (id: string, name: string) => {
    setListings(listings.map(l => {
      if (l.id === id) {
        return { ...l, isFeatured: !l.isFeatured, isPremium: !l.isPremium };
      }
      return l;
    }));
    showAlert(`Feature Placement Boost updated representing "${name}".`);
  };

  // Submit unverified for verification code check
  const triggerVerifySuite = (listingId: string) => {
    setVerifyingListingId(listingId);
    setVerificationCode(`LGS-${Math.floor(100000 + Math.random() * 900000)}-OWNER`);
    setLicenseCompleted(false);
    setIsCheckingLicense(false);
  };

  const simulateBioCheck = () => {
    setIsCheckingLicense(true);
    setTimeout(() => {
      setIsCheckingLicense(false);
      setLicenseCompleted(true);
      // Update that listing status to Verified!
      setListings(listings.map(l => {
        if (l.id === verifyingListingId) {
          return {
            ...l,
            isVerified: true,
            isReviewed: true,
            status: 'active'
          };
        }
        return l;
      }));
      showAlert("Bio Verification check succeeded! Verified badge attached.");
    }, 2000);
  };

  // Filters mapping
  const filteredListings = listings.filter(l => {
    if (filterType === 'All') return true;
    if (filterType === 'Draft') return l.status as any === 'draft';
    if (filterType === 'Pending Review') return l.status === 'under-review';
    if (filterType === 'Approved') return l.status === 'active';
    if (filterType === 'Rejected') return l.status as any === 'rejected';
    if (filterType === 'Verified') return l.isVerified === true;
    if (filterType === 'Featured') return l.isFeatured === true;
    return true;
  });

  return (
    <div className="space-y-6" id="listings-suite">
      
      {/* Alert toast info */}
      {alertText && (
        <div className="fixed bottom-4 right-4 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-md z-50 text-xs font-semibold border border-slate-800 animate-slide-up select-none">
          {alertText}
        </div>
      )}

      {/* Verification modal overlay simulation */}
      {verifyingListingId && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="verification-overlay">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-md w-full shadow-lg space-y-4">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2">
                <FileCheck2 className="h-5 w-5 text-indigo-600" />
                <h3 className="font-extrabold text-slate-950 text-sm">Simulated channel verification</h3>
              </div>
              <button 
                onClick={() => setVerifyingListingId(null)}
                className="text-slate-400 hover:text-slate-600 text-sm font-bold font-mono border border-transparent hover:border-slate-100 rounded px-1.5"
              >
                ✕
              </button>
            </div>

            <div className="text-xs text-slate-600 space-y-3 leading-relaxed">
              <p>
                To automatically verify ownership of this audience account without needing platform access, place this customized hash code inside your social biology description:
              </p>
              
              <div className="bg-slate-900 text-white rounded-lg p-3 text-center font-mono text-xs select-all font-bold tracking-wider relative">
                {verificationCode}
              </div>

              <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-lg text-[11px] leading-normal text-slate-600">
                <p className="font-semibold text-indigo-900">Platform Checking Instructions:</p>
                <p>Verify that your channel public layout handles contain the hash code, then initiate our simulated metadata bio lookup checks below.</p>
              </div>

              {isCheckingLicense ? (
                <div className="py-2 flex items-center justify-center gap-2 text-indigo-650 font-semibold font-mono">
                  <RefreshCw className="h-4 w-4 animate-spin" /> Retrieving social bio tag...
                </div>
              ) : licenseCompleted ? (
                <div className="bg-emerald-50 text-emerald-700 p-2.5 rounded-lg border border-emerald-100 text-center font-semibold text-[11px] flex items-center justify-center gap-1.5 animate-bounce">
                  <CheckCircle className="h-4 w-4 text-emerald-600" /> Ownership Badge Check Succeeded!
                </div>
              ) : null}
            </div>

            <div className="flex gap-2.5 justify-end text-xs">
              <button
                onClick={() => setVerifyingListingId(null)}
                className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-semibold hover:bg-slate-100 text-slate-700 cursor-pointer"
              >
                Cancel Check
              </button>
              <button
                disabled={licenseCompleted || isCheckingLicense}
                onClick={simulateBioCheck}
                className="px-4 py-2 bg-slate-900 text-white rounded-lg font-semibold hover:bg-slate-800 disabled:opacity-50 cursor-pointer shadow-3xs"
              >
                Simulate Bio Tag verification
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 1. Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-2 border-b border-b-slate-100">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Listings Suite</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Build unverified listings, simulate ownership bio validation, or apply featured placement boosts on active assets.
          </p>
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          {!showForm ? (
            <button
              onClick={() => { setShowForm(true); }}
              className="w-full sm:w-auto justify-center px-4 py-2.5 bg-slate-900 text-white rounded-xl hover:bg-slate-800 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer shadow-sm"
            >
              <Plus className="h-4 w-4" /> Create Listing
            </button>
          ) : (
            <button
              onClick={() => setShowForm(false)}
              className="w-full sm:w-auto justify-center px-4 py-2.5 text-slate-705 bg-slate-100 border border-slate-200 rounded-xl hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
            >
              Cancel Creation
            </button>
          )}
        </div>
      </div>

      {/* Form Area Toggle */}
      {showForm && (
        <div className="bg-slate-50/50 p-5 rounded-2xl border border-slate-200 shadow-3xs animate-fade-in">
          <h3 className="text-xs font-bold font-mono tracking-widest uppercase text-slate-400 mb-4 select-none">
            Compile Social Channel Listing Parameters
          </h3>
          <form onSubmit={handleCreateListing} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div className="space-y-1">
              <label className="block text-[11px] font-bold font-mono text-slate-500 uppercase">Listing Title</label>
              <input
                type="text"
                required
                placeholder="e.g. TikTok Business Strategy Page (82K Following)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full text-xs p-3 bg-white border border-slate-200 rounded-xl text-slate-850 focus:outline-none focus:ring-1 focus:ring-slate-900"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-[11px] font-bold font-mono text-slate-500 uppercase">Channel Platform</label>
              <select
                value={platform}
                onChange={(e) => setPlatform(e.target.value as PlatformType)}
                className="w-full text-xs p-3 bg-white border border-slate-200 rounded-xl text-slate-850 focus:outline-none focus:ring-1 focus:ring-slate-900"
              >
                <option value="Instagram">Instagram</option>
                <option value="TikTok">TikTok</option>
                <option value="YouTube">YouTube</option>
                <option value="Twitter">Twitter</option>
                <option value="Telegram">Telegram</option>
                <option value="Course">Creator Course</option>
                <option value="eBook">eBook / Digital File</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-[11px] font-bold font-mono text-slate-500 uppercase">Niche / Category</label>
              <input
                type="text"
                required
                placeholder="e.g. Business, Cooking, Fashion"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full text-xs p-3 bg-white border border-slate-200 rounded-xl text-slate-850 focus:outline-none focus:ring-1 focus:ring-slate-900"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-[11px] font-bold font-mono text-slate-500 uppercase">Asking Price ($ USD)</label>
              <input
                type="number"
                required
                placeholder="e.g. 1500"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full text-xs p-3 bg-white border border-slate-200 rounded-xl text-slate-850 focus:outline-none focus:ring-1 focus:ring-slate-900"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-[11px] font-bold font-mono text-slate-500 uppercase">Audience Metric (Followers count / Subscriber count)</label>
              <input
                type="number"
                placeholder="e.g. 85000"
                value={followers}
                onChange={(e) => setFollowers(e.target.value)}
                className="w-full text-xs p-3 bg-white border border-slate-200 rounded-xl text-slate-850 focus:outline-none focus:ring-1 focus:ring-slate-900"
              />
            </div>

            <div className="md:col-span-2 space-y-1">
              <label className="block text-[11px] font-bold font-mono text-slate-500 uppercase">Interactive Description & Audits Details</label>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Explain weekly analytics reach, general growth details, and tell buyers whether the clean original Gmail registration account credentials are provided."
                className="w-full text-xs p-3 bg-white border border-slate-200 rounded-xl text-slate-850 focus:outline-none focus:ring-1 focus:ring-slate-900"
              ></textarea>
            </div>

            <div className="md:col-span-2 flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2 bg-slate-105 border border-slate-200 rounded-xl hover:bg-slate-200 text-slate-600 font-bold text-xs cursor-pointer"
              >
                Clear Inputs
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 bg-slate-900 text-white hover:bg-slate-800 font-bold rounded-xl text-xs flex items-center gap-1 cursor-pointer transition-shadow shadow-xs"
              >
                <PlusCircle className="h-4 w-4" /> Post unverified & Review Fees
              </button>
            </div>

          </form>
        </div>
      )}

      {/* Success Notification */}
      {isSuccess && (
        <div className="bg-emerald-50 border border-emerald-250 p-4 rounded-xl text-xs text-slate-700 flex items-start gap-2.5 animate-bounce">
          <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0" />
          <div className="space-y-1">
            <p className="font-extrabold text-emerald-999">Success! Listing Posted for Administrative Moderation</p>
            <p className="text-[11px] text-slate-500 leading-normal">Your asset channel is placed under draft pending code review. Ensure to configure bio ownership verification to bypass queues immediately!</p>
          </div>
        </div>
      )}

      {/* 3. Listings Status Filter */}
      <div className="flex items-center gap-1 overflow-x-auto pb-2 border-b border-b-slate-100 font-sans" id="listings-suite-filters">
        {['All', 'Draft', 'Pending Review', 'Approved', 'Verified', 'Featured'].map((filterName) => {
          const isActive = filterName === filterType;
          return (
            <button
              key={filterName}
              id={`filter-listings-${filterName.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => setFilterType(filterName)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                isActive
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-500 bg-white hover:bg-slate-50 hover:text-slate-800 border border-slate-200'
              }`}
            >
              {filterName}
            </button>
          );
        })}
      </div>

      {/* 2. Listings Table / Grid UI */}
      {filteredListings.length === 0 ? (
        <EmptyState
          title="No listings found"
          description="Try selection filters or formulate a new digital channel upload now!"
          className="py-12"
        />
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl shadow-3xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-100 text-slate-400 font-mono font-bold uppercase py-3 select-none">
                  <th className="p-4 py-3.5">Asset Details</th>
                  <th className="p-4 py-3.5 hidden md:table-cell">Platform</th>
                  <th className="p-4 py-3.5">Price</th>
                  <th className="p-4 py-3.5">Verification</th>
                  <th className="p-4 py-3.5">Status</th>
                  <th className="p-4 py-3.5 text-right">Actions Suite</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-750 font-normal">
                {filteredListings.map((l) => (
                  <tr key={l.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-4">
                      <div className="space-y-1 max-w-[180px] sm:max-w-xs">
                        <h4 className="font-bold text-slate-900 leading-snug">{l.title}</h4>
                        <p className="text-[11px] text-slate-400 font-mono">Category: {l.category} &bull; Updated: Today</p>
                      </div>
                    </td>
                    <td className="p-4 hidden md:table-cell">
                      <Badge type={l.platform.toLowerCase() as any} />
                    </td>
                    <td className="p-4">
                      <span className="font-mono font-extrabold text-slate-900 text-xs">${l.price.toLocaleString()}</span>
                    </td>
                    <td className="p-4">
                      {l.isVerified ? (
                        <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded-md border border-emerald-150 flex items-center gap-0.5 max-w-max select-none">
                          <CheckCircle className="h-3 w-3 text-emerald-600" /> Bio verified
                        </span>
                      ) : (
                        <button
                          onClick={() => triggerVerifySuite(l.id)}
                          className="px-2 py-1 bg-amber-50 text-amber-800 text-[10px] font-bold rounded border border-amber-200 hover:bg-amber-100 transition-colors cursor-pointer block select-none"
                        >
                          Verify Ownership
                        </button>
                      )}
                    </td>
                    <td className="p-4">
                      {l.isFeatured ? (
                        <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] font-bold rounded-md border border-indigo-200 select-none">
                          Featured
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 bg-slate-50 text-slate-500 border border-slate-205 text-[10px] font-bold rounded-md uppercase select-none font-mono">
                          {l.status === 'under-review' ? 'In Review' : 'Active'}
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      <div className="flex gap-2 justify-end items-center flex-wrap md:flex-nowrap">
                        <button
                          onClick={() => handlePromote(l.id, l.title)}
                          className={`px-2 py-1 border rounded text-[10px] font-bold transition-colors cursor-pointer select-none ${
                            l.isFeatured 
                              ? 'bg-indigo-50 border-indigo-200 text-indigo-700' 
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {l.isFeatured ? 'Featured active' : 'Boost Placement'}
                        </button>
                        <button
                          onClick={() => handleArchive(l.id, l.title)}
                          className="p-1 px-2 border border-slate-200 hover:border-slate-350 bg-white hover:bg-slate-50 rounded text-slate-700 hover:text-slate-900 text-[10px] font-bold shrink-0 cursor-pointer"
                        >
                          Mark Sold
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
