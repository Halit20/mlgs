import React, { useState } from 'react';
import { 
  Scale, ShieldAlert, CheckSquare, XCircle, 
  Info, ShieldCheck, BookOpen, Users, 
  Flag, DollarSign, ArrowUpRight, HelpCircle 
} from 'lucide-react';

export default function Terms() {
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportSuccess, setReportSuccess] = useState(false);
  const [reportForm, setReportForm] = useState({
    target: '',
    reason: 'Suspicious listing',
    details: ''
  });

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setReportSuccess(true);
    setTimeout(() => {
      setReportSuccess(false);
      setReportModalOpen(false);
      setReportForm({ target: '', reason: 'Suspicious listing', details: '' });
    }, 2500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-10 px-1 font-sans text-left">
      
      {/* Terms header */}
      <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-xl">
            <Scale className="h-7 w-7 text-indigo-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight leading-none leading-tight">
              Terms & Platform Responsibility
            </h1>
            <p className="text-xs text-slate-500 mt-1.5 font-sans leading-relaxed">
              This notice outlines the LGS listing model, critical limits of liability, user responsibilities, and prototype parameters.
            </p>
          </div>
        </div>
        <div className="text-[10px] font-mono bg-slate-100 text-slate-500 border border-slate-200 rounded-lg px-2.5 py-1.5 font-bold uppercase tracking-wide">
          Status: Operational Guide Core
        </div>
      </div>

      {/* Critical Core Responsibility Callout */}
      <div className="bg-red-50 text-red-750 p-5 rounded-2xl border border-red-200/60 shadow-3xs flex items-start gap-4">
        <div className="p-2.5 bg-white border border-red-200 rounded-xl shrink-0">
          <ShieldAlert className="h-5 w-5 text-red-600" />
        </div>
        <div className="space-y-1 text-xs">
          <h4 className="font-extrabold text-red-900 uppercase tracking-wide text-[11px] font-mono">
            CRITICAL DIRECT LIABILITY STATEMENT
          </h4>
          <p className="text-red-800 leading-normal font-sans font-medium text-xs">
            No Payment Holding, commission taxation, escrow, or custodial transfer administration is provided on this platform. LGS acts strictly as an informational search directory. Users accept 100% legal and financial responsibility for conducting their own vetting audits, organizing direct peer wires, checking assets, and verifying third-party service credential transfers privately.
          </p>
        </div>
      </div>

      {/* Structured Terms Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left main sections */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* 1. Platform Operational Role */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-3xs space-y-3">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-50 pb-2">
              <BookOpen className="h-4 w-4 text-slate-400" /> 1. Platform Operational Role
            </h3>
            <p className="text-xs text-slate-650 leading-relaxed font-sans">
              LGS (Light Gears SaaS) is an open listing marketplace platform. Our purpose is to help buyers discover live social channels, communities, and digital books/courses, and help sellers publicize their holdings. We provide visual list structures, direct private query channels, and ownership telemetry validation signals.
            </p>
          </div>

          {/* 2. Absolute Limits: What the Platform Does NOT Do */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-3xs space-y-3">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-50 pb-2 text-rose-800">
              <XCircle className="h-4 w-4 text-rose-500" /> 2. Strict Technical Exclusions
            </h3>
            <p className="text-xs text-slate-650 leading-relaxed font-sans">
              We make no guarantees regarding transaction success. For absolute clarity, our software:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs text-slate-650">
              <li className="flex gap-2 items-start bg-slate-50/70 p-2.5 rounded-lg border border-slate-100">
                <span className="text-rose-500 font-extrabold font-mono text-[9px] shrink-0 min-w-[20px] text-center bg-rose-50 rounded border border-rose-100 py-0.5">EXC</span>
                <span>Does NOT hold funds or process buyer-to-seller private trade payouts.</span>
              </li>
              <li className="flex gap-2 items-start bg-slate-50/70 p-2.5 rounded-lg border border-slate-100">
                <span className="text-rose-500 font-extrabold font-mono text-[9px] shrink-0 min-w-[20px] text-center bg-rose-50 rounded border border-rose-100 py-0.5">EXC</span>
                <span>Does NOT guarantee credentials, domains, or asset handovers.</span>
              </li>
              <li className="flex gap-2 items-start bg-slate-50/70 p-2.5 rounded-lg border border-slate-100">
                <span className="text-rose-500 font-extrabold font-mono text-[9px] shrink-0 min-w-[20px] text-center bg-rose-50 rounded border border-rose-100 py-0.5">EXC</span>
                <span>Does NOT enforce private sales agreements or legal obligations.</span>
              </li>
              <li className="flex gap-2 items-start bg-slate-50/70 p-2.5 rounded-lg border border-slate-100">
                <span className="text-rose-500 font-extrabold font-mono text-[9px] shrink-0 min-w-[20px] text-center bg-rose-50 rounded border border-rose-100 py-0.5">EXC</span>
                <span>Does NOT hold custodial status or act as a legal transaction broker.</span>
              </li>
            </ul>
          </div>

          {/* 3. Buyer & Seller Responsibilities */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-3xs space-y-4">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-50 pb-2">
              <Users className="h-4 w-4 text-slate-400" /> 3. Transacting Parties Responsibilities
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2 text-xs bg-blue-50/20 border border-blue-100/50 p-4 rounded-xl">
                <span className="inline-block px-1.5 py-0.5 bg-blue-100 border border-blue-200 text-blue-800 text-[9px] font-bold uppercase tracking-wider rounded">
                  For Buyers
                </span>
                <ul className="space-y-2 text-slate-650 leading-relaxed text-[11px]">
                  <li>&bull; Independently review listing information, audience demographics, and growth history.</li>
                  <li>&bull; Conduct rigorous, direct auditing of traffic levels, screenshot validity, and monetization claims.</li>
                  <li>&bull; Understand that Verified Ownership badges do not remove the absolute need for direct due diligence.</li>
                  <li>&bull; Report suspicious assets or external routing requests immediately.</li>
                </ul>
              </div>

              <div className="space-y-2 text-xs bg-emerald-50/20 border border-emerald-100/50 p-4 rounded-xl">
                <span className="inline-block px-1.5 py-0.5 bg-emerald-100 border border-emerald-200 text-emerald-800 text-[9px] font-bold uppercase tracking-wider rounded">
                  For Sellers
                </span>
                <ul className="space-y-2 text-slate-650 leading-relaxed text-[11px]">
                  <li>&bull; Provide strictly accurate, current statistics and metrics without embellishments.</li>
                  <li>&bull; Complete ownership checks through official platform biological descriptions or matching hashes.</li>
                  <li>&bull; Ensure public listing descriptions contain absolutely no external credit links or payment details.</li>
                  <li>&bull; Reply professionally to all legitimate buyer private queries.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* 4. Complete Listing Rules */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-3xs space-y-3">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-50 pb-2">
              <CheckSquare className="h-4 w-4 text-slate-400" /> 4. Rigid Marketplace Catalog Rules
            </h3>
            <p className="text-xs text-slate-650 leading-relaxed font-sans">
              To preserve the index quality of the LGS catalog, the following standards are strictly enforced:
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-slate-650 list-inside font-normal">
              <li>&bull; <strong className="text-slate-800 font-semibold">No fake metrics:</strong> Sells must disclose true, live analytics data.</li>
              <li>&bull; <strong className="text-slate-800 font-semibold">No duplicate listing:</strong> No multi-posting the same channel.</li>
              <li>&bull; <strong className="text-slate-800 font-semibold">No public payments info:</strong> No wire/wallet info in public text.</li>
              <li>&bull; <strong className="text-slate-800 font-semibold">No prohibited goods:</strong> No illegal tools or trademarked bypass tools.</li>
              <li>&bull; <strong className="text-slate-800 font-semibold">No fake ownership:</strong> Claiming verified tags via hacking is banned.</li>
              <li>&bull; <strong className="text-slate-800 font-semibold">Admin discretion:</strong> Moderators may restrict, reject, or wipe listings.</li>
            </ul>
          </div>

          {/* 5. Direct Deals and Personal Notes Rules */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-3xs space-y-3">
            <h3 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-50 pb-2">
              <Info className="h-4 w-4 text-slate-400" /> 5. Direct Deals Note-Pad Disclaimer
            </h3>
            <p className="text-xs text-slate-650 leading-relaxed font-sans">
              The internal 'Direct Deals' sections have been provided strictly as an educational structure and structured text layout.
            </p>
            <div className="bg-slate-50 p-4 border border-slate-200 rounded-xl text-xs text-slate-650 leading-relaxed font-medium italic">
              “Deal Notes only help users organize private discussion points. The platform does not create, verify, enforce, or guarantee any private agreement between buyers and sellers.”
            </div>
          </div>

        </div>

        {/* Right sidebars */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Action Center Widget */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-3xs space-y-4">
            <h4 className="font-bold text-slate-900 text-sm">Policy Compliance & Safety</h4>
            <p className="text-xs text-slate-500 leading-relaxed font-normal">
              If you identify listed items that violate LGS guidelines, bypass verified channels, or contain private billing coordinates in open text, report them directly for administrator review.
            </p>
            <button
              onClick={() => setReportModalOpen(true)}
              className="w-full py-2.5 bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-xl text-xs transition-colors cursor-pointer text-center flex items-center justify-center gap-1.5 shadow-sm"
            >
              <Flag className="h-4 w-4 shrink-0" /> Report Suspicious Activity
            </button>
          </div>

          {/* Platform Billing rules */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-3xs space-y-3">
            <h4 className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
              <DollarSign className="h-4 w-4 text-indigo-600" /> Platform Billing Notice
            </h4>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              Upfront charges apply for listing publication packages, featured visibility boosts, and buyer search alerts. Membership fees are separate from personal transactions. Stripe is our exclusive system billing processor.
            </p>
          </div>

          {/* Core Prototype disclaimer */}
          <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-5 font-sans space-y-3">
            <h4 className="font-bold text-amber-800 text-xs sm:text-sm">Prototype Legal Disclaimer</h4>
            <p className="text-[11px] text-slate-700 leading-relaxed font-normal">
              This LGS Internal Marketplace application functions exclusively as a product layout mockup and interactive user flow prototype. Real terms of service, comprehensive privacy policy formulations, regulatory billing conditions, and legal liabilities will be verified and authorized prior to production distribution.
            </p>
            <div className="pt-2 text-[10px] text-slate-400 font-mono border-t border-amber-200/50">
              Last Updated: May 21, 2026 &bull; system: mar-tg-01
            </div>
          </div>

        </div>
      </div>

      {/* Interactive Report Abuse Modal (Front-end only interactive) */}
      {reportModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 shadow-xl relative animate-in zoom-in-95 duration-100 ease-out text-left font-sans">
            <button
              onClick={() => setReportModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-650 text-base font-bold font-mono p-1 cursor-pointer select-none"
            >
              ✕
            </button>

            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-3">
              <Flag className="h-5 w-5 text-rose-600 shrink-0" /> File Compliance Abuse Case
            </h3>

            {reportSuccess ? (
              <div className="bg-emerald-50 text-emerald-800 p-4 border border-emerald-100 rounded-xl text-xs space-y-1 my-4">
                <p className="font-bold">Compliance Report Registered Successfully!</p>
                <p>The admin team has queued case ID #{Math.floor(Math.random() * 8000) + 1200} for vetting queue inspection.</p>
              </div>
            ) : (
              <form onSubmit={handleReportSubmit} className="space-y-4 text-xs">
                <div className="space-y-1">
                  <label className="block text-slate-700 font-semibold">Report Target Account Name or Listing ID</label>
                  <input
                    type="text"
                    required
                    value={reportForm.target}
                    onChange={(e) => setReportForm({ ...reportForm, target: e.target.value })}
                    placeholder="e.g. @twitch_legend_88 or list-3"
                    className="w-full p-2.5 border border-slate-200 rounded-lg text-xs leading-none bg-white focus:outline-indigo-600 font-mono"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-slate-700 font-semibold">Violation Category / Code</label>
                  <select
                    value={reportForm.reason}
                    onChange={(e) => setReportForm({ ...reportForm, reason: e.target.value })}
                    className="w-full p-2.5 border border-slate-200 rounded-lg bg-white text-xs leading-none focus:outline-indigo-600 font-sans cursor-pointer"
                  >
                    <option value="Suspicious listing">Suspicious listing activity</option>
                    <option value="Misleading metrics">Misleading metrics or analytics</option>
                    <option value="Duplicate listing">Duplicate listing clones</option>
                    <option value="External payment details">External payment details in public view</option>
                    <option value="Fake ownership claim">Fake ownership claims</option>
                    <option value="Policy violation">General platform policy violation</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-slate-700 font-semibold">Provide Vetting Context Details</label>
                  <textarea
                    rows={3}
                    required
                    value={reportForm.details}
                    onChange={(e) => setReportForm({ ...reportForm, details: e.target.value })}
                    placeholder="Describe specific reasons, timestamps, or suspicious coordinates..."
                    className="w-full p-2.5 border border-slate-200 rounded-lg text-xs focus:outline-indigo-600 font-sans"
                  />
                </div>

                <div className="flex gap-2.5 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-rose-600 hover:bg-rose-700 text-white font-semibold rounded-lg text-xs cursor-pointer transition-colors"
                  >
                    Send File Report To Queue
                  </button>
                  <button
                    type="button"
                    onClick={() => setReportModalOpen(false)}
                    className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-650 font-semibold rounded-lg text-xs cursor-pointer transition-colors"
                  >
                    Dismiss
                  </button>
                </div>
              </form>
            )}

            <p className="text-[10px] text-slate-400 font-mono mt-4 border-t border-slate-100 pt-3 leading-normal">
              Note: This report dispatch flows straight into the local interactive Admin queue for prototype review.
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
