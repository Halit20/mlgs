import { useState } from 'react';
import { 
  Database, ShieldCheck, FileText, CheckCircle2, 
  AlertTriangle, XCircle, UserX, Clock, 
  UserCheck, BadgeAlert, TrendingUp, Coins, 
  Users, BarChart3, ArrowUpRight, Search, 
  ShieldAlert, RefreshCw, Eye
} from 'lucide-react';

interface MockListing {
  id: string;
  title: string;
  sellerName: string;
  platform: string;
  category: string;
  price: number;
  verificationStatus: 'Pending Review' | 'Approved' | 'Rejected' | 'Changes Requested';
  submittedDate: string;
  riskFlag?: string;
}

interface MockReport {
  id: string;
  reportedItem: string;
  reason: string;
  submittedBy: string;
  severity: 'low' | 'medium' | 'high';
  date: string;
  status: 'Open' | 'Resolved' | 'Escalated' | 'Dismissed';
}

interface MockUser {
  id: string;
  username: string;
  role: 'buyer' | 'seller' | 'admin';
  status: 'Active' | 'Restricted' | 'Banned';
  joinedDate: string;
  activeListings: number;
  reportsCount: number;
}

interface MockFeaturedPlacement {
  id: string;
  title: string;
  seller: string;
  placementType: 'Homepage Pin' | 'Category Banner' | 'Premium Highlight';
  expiryDate: string;
  status: 'Active' | 'Expired';
}

export default function Admin() {
  // Local state for interactive dashboard prototype
  const [activeTab, setActiveTab] = useState<'listings' | 'reports' | 'users' | 'featured'>('listings');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // 1. Pending Listings Review Queue
  const [listings, setListings] = useState<MockListing[]>([
    {
      id: 'list-r1',
      title: 'YouTube Gaming Account (45K Subs, Adsense Enabled)',
      sellerName: 'twitch_legend_88',
      platform: 'YouTube',
      category: 'Gaming',
      price: 1800,
      verificationStatus: 'Pending Review',
      submittedDate: '2026-05-20',
      riskFlag: 'IP Address Mismatch'
    },
    {
      id: 'list-r2',
      title: 'Instagram Cuteness Cats Page (110K Organic Followers)',
      sellerName: 'feline_photos',
      platform: 'Instagram',
      category: 'Animals',
      price: 2400,
      verificationStatus: 'Pending Review',
      submittedDate: '2026-05-21',
    },
    {
      id: 'list-r3',
      title: 'TikTok Fitness Motivation Handle (92K Followers)',
      sellerName: 'legacy_physique',
      platform: 'TikTok',
      category: 'Fitness',
      price: 1100,
      verificationStatus: 'Pending Review',
      submittedDate: '2026-05-19',
      riskFlag: 'Suspicious Growth Spike'
    },
    {
      id: 'list-r4',
      title: 'E-commerce Dropship Blueprints & Supplier List',
      sellerName: 'supply_boss',
      platform: 'eBook',
      category: 'Business',
      price: 89,
      verificationStatus: 'Pending Review',
      submittedDate: '2026-05-18'
    }
  ]);

  // 2. Report Abuse Queue
  const [reports, setReports] = useState<MockReport[]>([
    {
      id: 'rep-1',
      reportedItem: 'YouTube Tech Channel (34K Subs)',
      reason: 'External payment details in public description',
      submittedBy: 'skeptic_buyer_2',
      severity: 'high',
      date: '2026-05-21',
      status: 'Open'
    },
    {
      id: 'rep-2',
      reportedItem: 'twitch_legend_88',
      reason: 'Misleading metrics shown in screenshots',
      submittedBy: 'fairplay_mod',
      severity: 'medium',
      date: '2026-05-20',
      status: 'Open'
    },
    {
      id: 'rep-3',
      reportedItem: 'Travel Theme Page (142K Followers)',
      reason: 'Duplicate listing / spam cloning',
      submittedBy: 'original_owner_99',
      severity: 'low',
      date: '2026-05-19',
      status: 'Open'
    }
  ]);

  // 3. User Management Preview
  const [users, setUsers] = useState<MockUser[]>([
    {
      id: 'usr-m1',
      username: 'alex_creator',
      role: 'seller',
      status: 'Active',
      joinedDate: 'Jan 2026',
      activeListings: 5,
      reportsCount: 0
    },
    {
      id: 'usr-m2',
      username: 'digital_investor',
      role: 'buyer',
      status: 'Active',
      joinedDate: 'Feb 2026',
      activeListings: 0,
      reportsCount: 0
    },
    {
      id: 'usr-m3',
      username: 'scammy_mc_scam',
      role: 'seller',
      status: 'Restricted',
      joinedDate: 'May 2026',
      activeListings: 2,
      reportsCount: 4
    }
  ]);

  // 4. Featured Listing Controls
  const [featured, setFeatured] = useState<MockFeaturedPlacement[]>([
    {
      id: 'feat-1',
      title: 'Instagram Travel & Adventure Theme Page (142K Followers)',
      seller: 'alex_creator',
      placementType: 'Homepage Pin',
      expiryDate: '2026-06-18',
      status: 'Active'
    },
    {
      id: 'feat-2',
      title: 'Verified Tech Review & Gadget Channel (34K Subs)',
      seller: 'alex_creator',
      placementType: 'Premium Highlight',
      expiryDate: '2026-06-05',
      status: 'Active'
    }
  ]);

  // 5. Admin Activity Log Tracker
  const [logs, setLogs] = useState<string[]>([
    'Sam approved ownership verification for list-1.',
    'System flagged "twitch_legend_88" for IP location variance.',
    'Sam closed ticket #9034 following seller verification email audit.',
    'Stripe processed Seller Membership tier billing for User ID: u-1 ($99.00).'
  ]);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Interactions
  const handleApproveListing = (id: string, title: string) => {
    setListings(listings.map(l => l.id === id ? { ...l, verificationStatus: 'Approved' } : l));
    setLogs([`Approved and published listing: "${title}"`, ...logs]);
    showToast(`Listing "${title}" is now APPROVED & published.`);
  };

  const handleRejectListing = (id: string, title: string) => {
    setListings(listings.map(l => l.id === id ? { ...l, verificationStatus: 'Rejected' } : l));
    setLogs([`Rejected listing: "${title}"`, ...logs]);
    showToast(`Listing "${title}" has been REJECTED.`);
  };

  const handleRequestChanges = (id: string, title: string) => {
    setListings(listings.map(l => l.id === id ? { ...l, verificationStatus: 'Changes Requested' } : l));
    setLogs([`Requested changes on listing: "${title}"`, ...logs]);
    showToast(`Changes Requested status dispatched for "${title}".`);
  };

  const handleResolveReport = (id: string, item: string) => {
    setReports(reports.map(r => r.id === id ? { ...r, status: 'Resolved' } : r));
    setLogs([`Resolved abuse report against: "${item}"`, ...logs]);
    showToast(`Report on "${item}" marked RESOLVED.`);
  };

  const handleDismissReport = (id: string, item: string) => {
    setReports(reports.map(r => r.id === id ? { ...r, status: 'Dismissed' } : r));
    setLogs([`Dismissed abuse report against: "${item}"`, ...logs]);
    showToast(`Report on "${item}" DISMISSED.`);
  };

  const handleRestrictUser = (id: string, name: string) => {
    setUsers(users.map(u => u.id === id ? { ...u, status: 'Restricted' } : u));
    setLogs([`Restricted user privileges: @${name}`, ...logs]);
    showToast(`User @${name} restricted from creating new listings.`);
  };

  const handleBanUser = (id: string, name: string) => {
    setUsers(users.map(u => u.id === id ? { ...u, status: 'Banned' } : u));
    setLogs([`Banned user from platform: @${name}`, ...logs]);
    showToast(`User @${name} account status changed to BANNED.`);
  };

  const handleExtendFeatured = (id: string, title: string) => {
    setFeatured(featured.map(f => f.id === id ? { ...f, expiryDate: '2026-07-18' } : f));
    setLogs([`Extended Featured Boost placement for "${title}"`, ...logs]);
    showToast(`Featured residency extended by 30 additional days.`);
  };

  const handleRemoveFeatured = (id: string, title: string) => {
    setFeatured(featured.map(f => f.id === id ? { ...f, status: 'Expired' } : f));
    setLogs([`De-assigned Featured status for "${title}"`, ...logs]);
    showToast(`Finished Featured Boost assignment for "${title}".`);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-10">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white rounded-lg px-4 py-3 shadow-lg border border-slate-700 text-xs flex items-center gap-2 animate-fade-in font-sans">
          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Admin overview header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-200 pb-5 font-sans">
        <div>
          <h1 className="text-2xl font-bold text-slate-950 tracking-tight flex items-center gap-2">
            <ShieldCheck className="h-7 w-7 text-indigo-600" /> Admin Review Center
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Conduct listings vetting, resolve abuse reports, manage user memberships, and control search boosting flags.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 p-2 bg-indigo-50 border border-indigo-100 rounded-xl">
            <div className="h-8 w-8 rounded-full bg-indigo-600 text-white font-extrabold text-xs flex items-center justify-center">
              SAM
            </div>
            <div className="text-left">
              <span className="block text-[11px] font-bold text-indigo-900 leading-none">Sam Administrator</span>
              <span className="text-[9px] font-mono text-indigo-500 font-bold uppercase tracking-wider">Level: Super Admin</span>
            </div>
          </div>
          <span className="text-[10px] font-mono bg-slate-100 border border-slate-200 text-slate-600 rounded-lg px-2.5 py-1.5 font-bold uppercase">
            Internal Preview Mode
          </span>
        </div>
      </div>

      {/* Admin metric cards */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 font-sans">
        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-3xs">
          <div className="flex justify-between items-start text-slate-400">
            <span className="text-xs font-semibold">Pending Reviews</span>
            <Clock className="h-4 w-4 text-amber-500" />
          </div>
          <p className="text-2xl font-black text-slate-800 mt-2">{listings.filter(l => l.verificationStatus === 'Pending Review').length}</p>
          <span className="text-[10px] text-slate-400 block mt-1 font-mono">Vetting Queue</span>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-3xs">
          <div className="flex justify-between items-start text-slate-400">
            <span className="text-xs font-semibold">Active Listings</span>
            <Database className="h-4 w-4 text-blue-500" />
          </div>
          <p className="text-2xl font-black text-slate-800 mt-2">142</p>
          <span className="text-[10px] text-slate-400 block mt-1 font-mono">Live in Search</span>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-3xs">
          <div className="flex justify-between items-start text-slate-400">
            <span className="text-xs font-semibold">Open Abuse Reports</span>
            <BadgeAlert className="h-4 w-4 text-rose-500" />
          </div>
          <p className="text-2xl font-black text-rose-600 mt-2">{reports.filter(r => r.status === 'Open').length}</p>
          <span className="text-[10px] text-slate-400 block mt-1 font-mono">Requires Dispatch</span>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-3xs">
          <div className="flex justify-between items-start text-slate-400">
            <span className="text-xs font-semibold">Verified Signals</span>
            <UserCheck className="h-4 w-4 text-emerald-500" />
          </div>
          <p className="text-2xl font-black text-slate-800 mt-2">68</p>
          <span className="text-[10px] text-slate-400 block mt-1 font-mono">Audience Checked</span>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-3xs">
          <div className="flex justify-between items-start text-slate-400">
            <span className="text-xs font-semibold">Premium Members</span>
            <BarChart3 className="h-4 w-4 text-indigo-500" />
          </div>
          <p className="text-2xl font-black text-slate-800 mt-2">12</p>
          <span className="text-[10px] text-slate-400 block mt-1 font-mono">Seller Pro/Premium</span>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-3xs bg-slate-50/50">
          <div className="flex justify-between items-start text-slate-400">
            <span className="text-xs font-semibold">Platform Billing</span>
            <Coins className="h-4 w-4 text-emerald-600" />
          </div>
          <p className="text-xl font-black text-slate-800 mt-2">$1,235.00</p>
          <span className="text-[9px] text-slate-500 block mt-1 leading-normal font-sans">
            Listed fees & memberships only. No peer payouts.
          </span>
        </div>
      </div>

      {/* Admin Tabbed Navigation */}
      <div className="border-b border-slate-200 flex flex-wrap gap-2 font-sans pt-2">
        <button
          onClick={() => setActiveTab('listings')}
          className={`px-4 py-2 text-xs font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === 'listings' 
              ? 'border-indigo-600 text-indigo-700 font-extrabold' 
              : 'border-transparent text-slate-550 hover:text-slate-900'
          }`}
        >
          Listing Reviews Queue ({listings.filter(l => l.verificationStatus === 'Pending Review').length})
        </button>
        <button
          onClick={() => setActiveTab('reports')}
          className={`px-4 py-2 text-xs font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === 'reports' 
              ? 'border-indigo-600 text-indigo-700 font-extrabold' 
              : 'border-transparent text-slate-550 hover:text-slate-900'
          }`}
        >
          Abuse Reports ({reports.filter(r => r.status === 'Open').length})
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`px-4 py-2 text-xs font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === 'users' 
              ? 'border-indigo-600 text-indigo-700 font-extrabold' 
              : 'border-transparent text-slate-550 hover:text-slate-900'
          }`}
        >
          User Accounts Directory ({users.length})
        </button>
        <button
          onClick={() => setActiveTab('featured')}
          className={`px-4 py-2 text-xs font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === 'featured' 
              ? 'border-indigo-600 text-indigo-700 font-extrabold' 
              : 'border-transparent text-slate-550 hover:text-slate-900'
          }`}
        >
          Featured Placement Controls ({featured.filter(f => f.status === 'Active').length})
        </button>
      </div>

      {/* Primary Dashboard Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start font-sans">
        
        {/* Main Work queue list */}
        <div className="lg:col-span-8 space-y-4">
          
          {/* TAB 1: Pending Listings Vetting Queue */}
          {activeTab === 'listings' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-3xs space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-indigo-600" /> Raw Listings Vetting Queue
                </h3>
                <span className="text-[10px] text-slate-400 font-mono">Manual Approval Signal Required</span>
              </div>

              <div className="space-y-4">
                {listings.length === 0 ? (
                  <p className="text-xs text-slate-400 text-center py-6">All submitted listings reviewed! Queue is empty.</p>
                ) : (
                  listings.map((l) => (
                    <div 
                      key={l.id} 
                      className={`p-4 rounded-xl border transition-all ${
                        l.verificationStatus === 'Approved' 
                          ? 'bg-emerald-50/20 border-emerald-100' 
                          : l.verificationStatus === 'Rejected'
                          ? 'bg-rose-50/10 border-rose-100 opacity-60'
                          : l.verificationStatus === 'Changes Requested'
                          ? 'bg-amber-50/20 border-amber-200'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row justify-between items-start gap-3">
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-[10px] font-mono font-bold">{l.platform}</span>
                            <span className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-[10px] font-mono font-bold">{l.category}</span>
                            <span className="text-xs font-mono font-bold text-slate-900">${l.price} USD</span>
                            {l.riskFlag && (
                              <span className="px-1.5 py-0.5 bg-rose-50 border border-rose-100 text-rose-700 rounded text-[9px] font-semibold flex items-center gap-0.5 font-mono">
                                <AlertTriangle className="h-2.5 w-2.5 shrink-0 text-rose-500" /> {l.riskFlag}
                              </span>
                            )}
                          </div>
                          <h4 className="font-bold text-slate-900 text-sm leading-snug">{l.title}</h4>
                          <span className="text-[11px] font-normal text-slate-500 block">
                            Submitted by <span className="text-slate-700 font-medium font-mono">@{l.sellerName}</span> &bull; Received {l.submittedDate}
                          </span>
                        </div>
                        
                        <div className="flex flex-col items-end gap-1 font-mono text-[10px]">
                          <span className={`px-2 py-0.5 rounded font-bold ${
                            l.verificationStatus === 'Approved'
                              ? 'bg-emerald-100 text-emerald-800'
                              : l.verificationStatus === 'Rejected'
                              ? 'bg-rose-100 text-rose-800'
                              : l.verificationStatus === 'Changes Requested'
                              ? 'bg-amber-100 text-amber-850'
                              : 'bg-slate-100 text-slate-500'
                          }`}>
                            {l.verificationStatus}
                          </span>
                        </div>
                      </div>

                      {/* Vetting Queue Controls */}
                      {l.verificationStatus === 'Pending Review' && (
                        <div className="flex flex-wrap gap-2 mt-4 pt-3 border-t border-slate-100">
                          <button
                            onClick={() => handleApproveListing(l.id, l.title)}
                            className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold cursor-pointer transition-colors"
                          >
                            Approve Listing
                          </button>
                          <button
                            onClick={() => handleRequestChanges(l.id, l.title)}
                            className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
                          >
                            Request Changes
                          </button>
                          <button
                            onClick={() => handleRejectListing(l.id, l.title)}
                            className="px-3 py-1.5 bg-white border border-rose-200 text-rose-700 hover:bg-rose-50 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
                          >
                            Reject Listing
                          </button>
                          <span className="ml-auto text-[10px] text-slate-400 font-mono self-center">
                            Queue ID: {l.id}
                          </span>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 2: Abuse Reports Queue */}
          {activeTab === 'reports' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-3xs space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <BadgeAlert className="h-5 w-5 text-rose-600" /> Abuse & Policy Infraction Audit Center
                </h3>
                <span className="text-[10px] text-slate-400 font-mono">User self-policing queue</span>
              </div>

              <div className="space-y-4">
                {reports.map((r) => (
                  <div 
                    key={r.id} 
                    className={`p-4 rounded-xl border transition-all ${
                      r.status === 'Resolved' 
                        ? 'bg-emerald-50/20 border-emerald-100 opacity-60' 
                        : r.status === 'Dismissed'
                        ? 'bg-slate-50 border-slate-200 opacity-50'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded text-[10px] font-mono font-bold uppercase">{r.id}</span>
                          <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold font-mono uppercase tracking-wider ${
                            r.severity === 'high' 
                              ? 'bg-red-50 text-red-700 border border-red-100' 
                              : r.severity === 'medium' 
                              ? 'bg-amber-50 text-amber-700 border border-amber-100'
                              : 'bg-slate-50 text-slate-550 border border-slate-150'
                          }`}>
                            Severity: {r.severity}
                          </span>
                        </div>
                        <h4 className="font-bold text-slate-950 text-sm">Reason: {r.reason}</h4>
                        <div className="text-[11px] text-slate-500 font-normal leading-relaxed">
                          TARGET: <span className="font-semibold text-slate-850 font-mono">{r.reportedItem}</span> &bull; Submitted by <span className="font-mono text-slate-700 font-semibold">{r.submittedBy}</span> &bull; {r.date}
                        </div>
                      </div>

                      <div className="font-mono text-[10px]">
                        <span className={`px-2 py-0.5 rounded font-bold ${
                          r.status === 'Resolved'
                            ? 'bg-emerald-100 text-emerald-800'
                            : r.status === 'Dismissed'
                            ? 'bg-slate-200 text-slate-600'
                            : 'bg-red-100 text-red-800 font-black animate-pulse'
                        }`}>
                          {r.status}
                        </span>
                      </div>
                    </div>

                    {r.status === 'Open' && (
                      <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-slate-100">
                        <button
                          onClick={() => handleResolveReport(r.id, r.reportedItem)}
                          className="px-2.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg text-xs cursor-pointer transition-colors"
                        >
                          Mark Resolved
                        </button>
                        <button
                          onClick={() => handleDismissReport(r.id, r.reportedItem)}
                          className="px-2.5 py-1.5 bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 font-semibold rounded-lg text-xs cursor-pointer transition-colors"
                        >
                          Dismiss / Policy Allowed
                        </button>
                        <button
                          onClick={() => {
                            setReports(reports.map(rep => rep.id === r.id ? { ...rep, status: 'Escalated' } : rep));
                            setLogs([`Escalated abuse report filed against @${r.reportedItem}`, ...logs]);
                            showToast(`Escalated report ${r.id} to Legal-Compliance Admin queue.`);
                          }}
                          className="px-2.5 py-1.5 bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-100 font-semibold rounded-lg text-xs cursor-pointer transition-colors"
                        >
                          Escalate Ticket
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: User Standing Directory */}
          {activeTab === 'users' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-3xs space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Users className="h-5 w-5 text-indigo-600" /> User Directory
                </h3>
                <span className="text-[10px] text-slate-400 font-mono">Platform Accounts Standing</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-650 border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 text-[10px] font-bold font-mono text-slate-400 uppercase tracking-wider">
                      <th className="py-3 px-2">Member Unit</th>
                      <th className="py-3 px-2">Assigned Role</th>
                      <th className="py-3 px-2">Standing Status</th>
                      <th className="py-3 px-2 text-center">Active Listings</th>
                      <th className="py-3 px-2 text-center">Filed Reports</th>
                      <th className="py-3 px-2 text-right">Moderations Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-normal">
                    {users.map((u) => (
                      <tr key={u.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-3.5 px-2">
                          <span className="font-extrabold text-slate-900 font-mono">@{u.username}</span>
                          <span className="block text-[10px] text-slate-400">Joined: {u.joinedDate}</span>
                        </td>
                        <td className="py-3.5 px-2 font-mono text-[10px] capitalize font-semibold">{u.role}</td>
                        <td className="py-3.5 px-2">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                            u.status === 'Active' 
                              ? 'bg-emerald-50 text-emerald-800 border border-emerald-100' 
                              : u.status === 'Restricted'
                              ? 'bg-amber-50 text-amber-800 border border-amber-200'
                              : 'bg-rose-50 text-rose-800 border border-rose-100'
                          }`}>
                            {u.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-2 text-center font-mono font-bold text-slate-700">{u.activeListings}</td>
                        <td className="py-3.5 px-2 text-center font-mono font-bold text-rose-600">{u.reportsCount}</td>
                        <td className="py-3.5 px-2 text-right space-x-1.5 whitespace-nowrap">
                          {u.status === 'Active' ? (
                            <>
                              <button
                                onClick={() => handleRestrictUser(u.id, u.username)}
                                className="px-2 py-1 bg-white border border-slate-200 text-slate-650 hover:bg-slate-50 rounded text-[10px] font-bold cursor-pointer transition-colors"
                              >
                                Restrict Account
                              </button>
                              <button
                                onClick={() => handleBanUser(u.id, u.username)}
                                className="px-2 py-1 bg-white border border-rose-200 text-rose-700 hover:bg-rose-50 rounded text-[10px] font-bold cursor-pointer transition-colors"
                              >
                                Ban Profile
                              </button>
                            </>
                          ) : (
                            <span className="text-[10px] text-slate-400 font-mono">Remediation Case Open</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: Featured Placement Control Panel */}
          {activeTab === 'featured' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-3xs space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-indigo-600" /> Featured & Highlights Placement Console
                </h3>
                <span className="text-[10px] text-slate-400 font-mono">Paid Booster Allocations</span>
              </div>

              <div className="space-y-4">
                {featured.map((f) => (
                  <div 
                    key={f.id} 
                    className={`p-4 rounded-xl border transition-all ${
                      f.status === 'Expired' 
                        ? 'opacity-50 bg-slate-50 border-slate-200' 
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 bg-slate-900 text-white rounded text-[9px] font-mono font-bold uppercase">{f.placementType}</span>
                          <span className="text-[10px] text-slate-400 font-mono font-bold uppercase">{f.id}</span>
                        </div>
                        <h4 className="font-bold text-slate-900 text-sm">{f.title}</h4>
                        <span className="text-xs text-slate-500 block">
                          Assigned to: <span className="font-semibold text-slate-700 font-mono">@{f.seller}</span> &bull; Current Expiry: <span className="font-mono text-indigo-700 font-bold">{f.expiryDate}</span>
                        </span>
                      </div>

                      <div className="font-mono text-[10px]">
                        <span className={`px-2 py-0.5 rounded font-bold ${
                          f.status === 'Active'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-200 text-slate-500'
                        }`}>
                          {f.status}
                        </span>
                      </div>
                    </div>

                    {f.status === 'Active' && (
                      <div className="flex justify-end gap-2 mt-4 pt-3 border-t border-slate-100">
                        <button
                          onClick={() => handleExtendFeatured(f.id, f.title)}
                          className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-semibold cursor-pointer transition-colors"
                        >
                          Extend (+30 days)
                        </button>
                        <button
                          onClick={() => handleRemoveFeatured(f.id, f.title)}
                          className="px-2.5 py-1.5 bg-white border border-rose-200 text-rose-700 hover:bg-rose-50 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
                        >
                          Remove Placement
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Sidebar panels */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Recent Auditing History Registry */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-3xs space-y-4">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Database className="h-5 w-5 text-indigo-600" /> System Action Operations Registry
            </h3>

            <div className="space-y-3 font-sans">
              {logs.map((log, i) => (
                <div key={i} className="p-3 bg-slate-50 rounded-xl border border-slate-100 text-xs text-slate-600 flex flex-col gap-1">
                  <div className="flex justify-between text-[9px] font-mono text-slate-400 font-semibold uppercase">
                    <span>Audit Entry</span>
                    <span>Just Now</span>
                  </div>
                  <p className="font-medium text-slate-850 leading-relaxed font-sans">{log}</p>
                </div>
              ))}
            </div>

            <div className="pt-2 text-center text-[10px] text-slate-400 border-t border-slate-150 font-mono">
              Operational logs synced across local context nodes.
            </div>
          </div>

          {/* Safety Notice block */}
          <div className="bg-amber-50/75 border border-amber-300 rounded-2xl p-5 shadow-3xs space-y-3">
            <div className="flex items-center gap-2 text-amber-800">
              <ShieldAlert className="h-5 w-5 shrink-0" />
              <h4 className="font-bold text-xs sm:text-sm">Internal Safety Notice</h4>
            </div>
            <p className="text-[11px] text-slate-700 leading-relaxed font-sans font-normal">
              Admin tools in this prototype are visual and interactive front-end states only. Real moderation actions and billing operations require authenticated administrator access, secure audit logging, role-based backend permissions, and server-side safety checks during full production launch.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
