import React, { useState } from 'react';
import { 
  Handshake, 
  HelpCircle, 
  ShieldCheck, 
  X,
  FileText, 
  ShieldAlert, 
  CheckSquare, 
  AlertTriangle, 
  AlertCircle,
  MessageSquare, 
  Compass,
  ArrowRight,
  Info,
  ShieldAlert as AlertIcon,
  Download,
  CheckCircle2,
  Lock
} from 'lucide-react';

export default function DirectDeals({ onNavigate }: { onNavigate: (page: string) => void }) {
  // Mock states
  const [showReportModal, setShowReportModal] = useState(false);
  const [reportSuccess, setReportSuccess] = useState(false);
  const [reportListingUrl, setReportListingUrl] = useState('');
  const [reportReason, setReportReason] = useState('');

  // Private discussion notes mock parameters
  const [contractSeller, setContractSeller] = useState('alex_creator');
  const [contractBuyer, setContractBuyer] = useState('digital_investor');
  const [contractPrice, setContractPrice] = useState('2,900');
  const [contractDetails, setContractDetails] = useState(
    'The Seller agrees to hand over all credential details for the referenced Instagram Travel community handle, including the original creation (OGE) Gmail address. The Buyer agrees to transfer the specified amount privately via direct bank wire routing upon mutual understanding.'
  );
  const [generatedDoc, setGeneratedDoc] = useState(false);

  const handleReportAbuse = (e: React.FormEvent) => {
    e.preventDefault();
    setReportSuccess(true);
    setTimeout(() => {
      setReportSuccess(false);
      setShowReportModal(false);
      setReportListingUrl('');
      setReportReason('');
    }, 2500);
  };

  return (
    <div className="space-y-6" id="direct-deals-suite">
      
      {/* Mock modal overlay for Abuse/Vetting reporting */}
      {showReportModal && (
        <div className="fixed inset-0 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" id="report-abuse-modal">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-md w-full shadow-lg space-y-4 font-sans text-xs">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-2 text-rose-600">
                <AlertCircle className="h-5 w-5" />
                <h3 className="font-extrabold text-slate-950 text-sm">Report Suspicious Activity</h3>
              </div>
              <button 
                onClick={() => setShowReportModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold border border-transparent rounded h-6 w-6 inline-flex items-center justify-center text-xs"
              >
                ✕
              </button>
            </div>

            {reportSuccess ? (
              <div className="py-8 text-center space-y-3">
                <div className="h-12 w-12 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h4 className="font-extrabold text-slate-950">Report Submitted</h4>
                <p className="text-slate-500 text-[11px] leading-relaxed max-w-xs mx-auto">
                  Administrative review queue is notified check handle. Suspicious uploads are reviewed for compliance verification. Thank you for maintaining marketplace safety.
                </p>
              </div>
            ) : (
              <form onSubmit={handleReportAbuse} className="space-y-4">
                <p className="text-slate-600 leading-relaxed text-[11px]">
                  Provide listing URLs, handles, or usernames that violate platform standards or present high-risk credentials discrepancies.
                </p>

                <div className="space-y-1">
                  <label className="block text-[10px] font-bold font-mono text-slate-400 uppercase">Suspicious Asset URL / Profile</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Travel Theme handle Instagram ID"
                    value={reportListingUrl}
                    onChange={(e) => setReportListingUrl(e.target.value)}
                    className="w-full text-xs p-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-slate-900"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-bold font-mono text-slate-400 uppercase">Reason for Notification</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Provide details representing potential scam, mismatched engagement metric claims, or refusal to grant original registration email access..."
                    value={reportReason}
                    onChange={(e) => setReportReason(e.target.value)}
                    className="w-full text-xs p-3 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-slate-900"
                  ></textarea>
                </div>

                <div className="flex gap-2.5 justify-end">
                  <button
                    type="button"
                    onClick={() => setShowReportModal(false)}
                    className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-semibold text-slate-700 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-lg shadow-sm cursor-pointer"
                  >
                    Submit Abuse Report
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 1. Page Header */}
      <div className="border-b border-slate-200 pb-3">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-1.5 justify-center sm:justify-start">
          <Handshake className="h-5.5 w-5.5 text-slate-700 mt-1" /> Direct Deals Panel
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 text-center sm:text-left">
          Understand how private buyer-seller discussions work on this open marketplace.
        </p>
      </div>

      {/* Main Grid educational containers */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: WHAT WE DO & WHAT WE DONT DO (8 columns) */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Main Business model checks: What the platform does vs What the platform does not do */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 font-sans">
            
            {/* 2. What the platform does */}
            <div className="bg-slate-50/50 p-4 sm:p-5 rounded-2xl border border-slate-200 space-y-4">
              <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400 select-none">
                What the platform does
              </h3>
              <ul className="space-y-3 text-xs text-slate-650 font-normal">
                <li className="flex gap-2 bg-white p-2.5 rounded-xl border border-slate-100">
                  <span className="text-indigo-600 font-bold shrink-0">✓</span>
                  <span><strong>Listing Discovery</strong> &mdash; Helps prospective buyers discover niche social audience catalogs.</span>
                </li>
                <li className="flex gap-2 bg-white p-2.5 rounded-xl border border-slate-100">
                  <span className="text-indigo-600 font-bold shrink-0">✓</span>
                  <span><strong>Standardized Uploads</strong> &mdash; Lets verified creators publish reviewed listing profiles.</span>
                </li>
                <li className="flex gap-2 bg-white p-2.5 rounded-xl border border-slate-100">
                  <span className="text-indigo-600 font-bold shrink-0">✓</span>
                  <span><strong>Communication Tools</strong> &mdash; Provides responsive direct messaging chat spaces.</span>
                </li>
                <li className="flex gap-2 bg-white p-2.5 rounded-xl border border-slate-100">
                  <span className="text-indigo-600 font-bold shrink-0">✓</span>
                  <span><strong>Verification Signals</strong> &mdash; Stamps verified ownership labels by biography check.</span>
                </li>
                <li className="flex gap-2 bg-white p-2.5 rounded-xl border border-slate-100">
                  <span className="text-indigo-600 font-bold shrink-0">✓</span>
                  <span><strong>Review & Flagging</strong> &mdash; Allows immediate reporting of malicious or inconsistent claims.</span>
                </li>
                <li className="flex gap-2 bg-white p-2.5 rounded-xl border border-slate-100">
                  <span className="text-indigo-600 font-bold shrink-0">✓</span>
                  <span><strong>Platform Billing</strong> &mdash; Provides premium featured listing boosts and priority queue memberships.</span>
                </li>
              </ul>
            </div>

            {/* 3. What the platform does not do */}
            <div className="bg-white p-4 sm:p-5 border border-slate-200 rounded-2xl space-y-4">
              <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-rose-500/80 select-none">
                What the platform does not do
              </h3>
              <ul className="space-y-3 text-xs text-slate-650 font-normal">
                <li className="flex gap-2 bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                  <span className="text-rose-600 font-bold shrink-0">✕</span>
                  <span><strong>No Payment Holding</strong> &mdash; The platform never routes or processes peer transaction capitals.</span>
                </li>
                <li className="flex gap-2 bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                  <span className="text-rose-600 font-bold shrink-0">✕</span>
                  <span><strong>No Custody of Funds</strong> &mdash; We practice No Payment Holding, nor do we handle wire deposits or security collateral.</span>
                </li>
                <li className="flex gap-2 bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                  <span className="text-rose-600 font-bold shrink-0">✕</span>
                  <span><strong>No Managed Asset Transfer</strong> &mdash; Under no condition do we enforce credential handovers or transfers.</span>
                </li>
                <li className="flex gap-2 bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                  <span className="text-rose-600 font-bold shrink-0">✕</span>
                  <span><strong>No Intermediary Guarantee</strong> &mdash; All discussions are Private Transactions, with Private Deal Responsibility remaining bilateral.</span>
                </li>
                <li className="flex gap-2 bg-slate-50 border border-slate-100 p-2.5 rounded-xl">
                  <span className="text-rose-600 font-bold shrink-0">✕</span>
                  <span><strong>No Exhaustive Vetting</strong> &mdash; We do not verify or guarantee the accuracy of unverified listings beyond public biography audits.</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Interactive Private Discussion Notes Tool */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-3xs space-y-4 font-sans">
            <div className="border-b border-b-slate-100 pb-2">
              <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-1.5">
                <FileText className="h-4.5 w-4.5 text-slate-550" /> Organize Private Discussion Notes (Conversation Summary)
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                This tool only helps users organize private discussion notes. The platform does not create, verify, enforce, or guarantee any private agreement between buyers and sellers.
              </p>
            </div>

            {generatedDoc ? (
              <div className="p-5 bg-emerald-50/70 border border-emerald-250 rounded-xl space-y-4 text-center select-none animate-fade-in">
                <div className="h-10 w-10 bg-emerald-100 border border-emerald-200 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-slate-950 text-xs">Conversation Summary Assembled</h4>
                  <p className="text-slate-500 text-[11px] max-w-sm mx-auto">
                    Discussion notes are organized. Use these summaries to align expectations between @{contractSeller} and @{contractBuyer}. This tool only helps users organize private discussion notes. The platform does not create, verify, enforce, or guarantee any private agreement between buyers and sellers.
                  </p>
                </div>
                
                <div className="bg-white border border-slate-200 rounded-lg p-3 text-left font-mono text-[11px] text-slate-650 max-h-[160px] overflow-y-auto leading-relaxed">
                  <p className="font-bold border-b border-slate-100 pb-1.5 mb-2 text-slate-900 flex justify-between items-center text-[10px]">
                    <span>MEMORANDUM OF DISCUSSION NOTES</span>
                    <span className="text-amber-700 px-1 bg-amber-50 rounded">UNOFFICIAL DISCUSSION NOTES</span>
                  </p>
                  <p><strong>Seller Unit:</strong> @{contractSeller}</p>
                  <p><strong>Buyer Unit:</strong> @{contractBuyer}</p>
                  <p><strong>Proposed Direct Transaction Value:</strong> ${contractPrice} USD</p>
                  <p className="mt-2.5"><strong>Core Notes:</strong> {contractDetails}</p>
                </div>

                <div className="flex gap-2.5 justify-center">
                  <button
                    onClick={() => setGeneratedDoc(false)}
                    className="px-3.5 py-1.5 bg-white border border-slate-200 text-slate-700 font-bold rounded-lg text-xs cursor-pointer hover:bg-slate-50"
                  >
                    Modify Parameters
                  </button>
                  <button
                    onClick={() => { alert("This simulates discussion notes text copy. In real system, this handles a clean copy of your notes."); }}
                    className="px-3.5 py-1.5 bg-slate-900 text-white font-semibold rounded-lg text-xs flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <Download className="h-3.5 w-3.5" /> Copy Conversation Summary
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4 text-xs font-normal">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold font-mono text-slate-400 uppercase">Seller Username</label>
                    <input
                      type="text"
                      value={contractSeller}
                      onChange={(e) => setContractSeller(e.target.value)}
                      className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold font-mono text-slate-400 uppercase">Buyer Username</label>
                    <input
                      type="text"
                      value={contractBuyer}
                      onChange={(e) => setContractBuyer(e.target.value)}
                      className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold font-mono text-slate-400 uppercase">Proposed Purchase Price ($)</label>
                    <input
                      type="text"
                      value={contractPrice}
                      onChange={(e) => setContractPrice(e.target.value)}
                      className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-bold font-mono text-slate-400 uppercase">Handover Details & Private Transaction Notes</label>
                  <textarea
                    rows={4}
                    value={contractDetails}
                    onChange={(e) => setContractDetails(e.target.value)}
                    className="w-full text-xs p-2.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-slate-900 font-sans leading-relaxed"
                  ></textarea>
                </div>

                <button
                  onClick={() => setGeneratedDoc(true)}
                  className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-1 cursor-pointer transition-colors shadow-3xs"
                >
                  Assemble Conversation Summary &rarr;
                </button>
              </div>
            )}
          </div>

        </div>

        {/* RIGHT COLUMN: BUYER & SELLER CHECKLISTS (4 columns) */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Direct Deals Checklist details */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-3xs space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-4050 select-none flex items-center gap-1">
              <Lock className="h-3.5 w-3.5" /> Buyer Safe Checklist
            </h3>
            <div className="space-y-3.5 text-xs text-slate-600 font-normal leading-relaxed">
              <div className="flex items-start gap-2">
                <span className="text-indigo-600 font-bold">●</span>
                <p><strong>Review metrics</strong> &mdash; Look closely at engagement averages, viewing statistics, and age parameters. Verify claims manually.</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-indigo-600 font-bold">●</span>
                <p><strong>Request live validation</strong> &mdash; Always request screenshots or short videos verifying active engagement analytics inside the app layout.</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-indigo-600 font-bold">●</span>
                <p><strong>Validate seller profiles</strong> &mdash; Prefer trading with users displaying Reviewed Listing labels or high rating records.</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-indigo-600 font-bold">●</span>
                <p><strong>Verify original email history</strong> &mdash; Request original creation email credentials (OGE) to minimize the possibility of page retrieval.</p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-3xs space-y-4">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-4050 select-none flex items-center gap-1">
              <Lock className="h-3.5 w-3.5" /> Seller Safe Checklist
            </h3>
            <div className="space-y-3.5 text-xs text-slate-600 font-normal leading-relaxed font-sans">
              <div className="flex items-start gap-2">
                <span className="text-indigo-600 font-bold">●</span>
                <p><strong>Post accurate metrics</strong> &mdash; Providing precise screenshots and statistics guarantees credibility and fast review approvals.</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-indigo-600 font-bold">●</span>
                <p><strong>Secure verified signals</strong> &mdash; Complete public biography checks to bypass standard auditing filters.</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-indigo-600 font-bold">●</span>
                <p><strong>Avoid public banking layout details</strong> &mdash; Never place sensitive payment credentials directly inside public listing sheets.</p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-indigo-600 font-bold">●</span>
                <p><strong>Observe brand rules</strong> &mdash; Observe social platform policies regarding custom transferring constraints.</p>
              </div>
            </div>
          </div>

          {/* Vetting Suspicious Indicators - Abuse Button */}
          <div className="p-4 bg-rose-50 border border-rose-250 rounded-2xl space-y-3.5">
            <div className="flex items-start gap-2.5">
              <AlertIcon className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
              <div className="space-y-1.5 leading-relaxed">
                <h4 className="font-bold text-rose-950 text-xs">Observe Suspicious Indicators?</h4>
                <p className="text-slate-650 text-[11px] font-normal leading-relaxed">
                  Help standard administrative review and compliance checks. If any seller refuses original email handovers or demands bypassing private safety steps, report them.
                </p>
              </div>
            </div>
            <button
              onClick={() => { setShowReportModal(true); }}
              className="w-full py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl text-xs cursor-pointer transition-colors shadow-3xs text-center"
            >
              Report Suspicious Activity
            </button>
          </div>

        </div>

      </div>

      {/* 7. Action Link back to Browse and Messages */}
      <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-6 select-none" id="direct-deals-suite-nav">
        <button
          onClick={() => onNavigate('Browse')}
          className="w-full sm:w-auto px-5 py-2.5 bg-slate-100 hover:bg-slate-205 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
        >
          <Compass className="h-4 w-4 text-slate-400" /> Browse Active Listings
        </button>
        <button
          onClick={() => onNavigate('Messages')}
          className="w-full sm:w-auto px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-all shadow-sm"
        >
          <MessageSquare className="h-4 w-4 text-slate-300" /> Open Chat Messages
        </button>
      </div>

    </div>
  );
}
