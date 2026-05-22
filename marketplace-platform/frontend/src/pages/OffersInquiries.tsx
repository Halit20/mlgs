import React, { useState } from 'react';
import { 
  ClipboardList, 
  ShieldAlert, 
  MessageCircle, 
  CheckCircle, 
  XCircle, 
  HelpCircle,
  ArrowRight,
  ExternalLink,
  Info
} from 'lucide-react';
import Badge from '../components/ui/Badge';

// Detailed dummy inquiry registers covering all required fields
const initialInquiries = [
  {
    id: 'inq-101',
    listingTitle: 'Instagram Travel & Adventure Theme Page (142K Followers)',
    buyerName: 'digital_investor',
    sellerName: 'alex_creator',
    proposedAmount: 2800,
    messagePreview: 'Hello! I love the engagement numbers. Could you share some insights on your weekly growth rate?',
    inquiryIntent: 'Verify Stats & Demographics',
    status: 'New Inquiry', 
    date: '2026-05-21',
    direction: 'incoming', // Seller's incoming
    category: 'incoming'
  },
  {
    id: 'inq-102',
    listingTitle: 'Motivation Clips & Wisdom TikTok Channel (210K Followers)',
    buyerName: 'digital_investor',
    sellerName: 'alex_creator',
    proposedAmount: 4100,
    messagePreview: 'Wonderful account. Would you accept $4,100 for a swift direct bank wire deal?',
    inquiryIntent: 'Negotiating Price',
    status: 'Seller Replied',
    date: '2026-05-20',
    direction: 'incoming', 
    category: 'incoming'
  },
  {
    id: 'inq-103',
    listingTitle: 'Digital Marketing Blueprint & Masterclass eBook Bundle',
    buyerName: 'Brand Builder',
    sellerName: 'alex_creator',
    proposedAmount: 149,
    messagePreview: 'We require immediate delivery folders. Do you provide resell certificates?',
    inquiryIntent: 'Asset Ingress Validation',
    status: 'Accepted for Private Discussion',
    date: '2026-05-18',
    direction: 'incoming',
    category: 'accepted'
  },
  {
    id: 'inq-104',
    listingTitle: 'Verified Tech Review & Gadget YouTube Channel (34K Subs)',
    buyerName: 'Ecom Growth Team',
    sellerName: 'alex_creator',
    proposedAmount: 3000,
    messagePreview: 'Hello, what about original registration email status?',
    inquiryIntent: 'Email Security Verification',
    status: 'Offer Received',
    date: '2026-05-17',
    direction: 'incoming',
    category: 'incoming'
  },
  // Buyer's outgoing / Sent inquiries
  {
    id: 'inq-105',
    listingTitle: 'Premium Online Course: AI Automation Basics & No-Code Systems',
    buyerName: 'digital_investor', // current simulated buyer
    sellerName: 'Creative Assets Corp',
    proposedAmount: 250,
    messagePreview: 'Hi! Is the video course immediately downloadable upon agreement?',
    inquiryIntent: 'Asset delivery timeline checks',
    status: 'New Inquiry',
    date: '2026-05-21',
    direction: 'outgoing', // Buyer's outgoing
    category: 'outgoing'
  },
  {
    id: 'inq-106',
    listingTitle: 'Instagram Fashion & Streetwear Style Guide Page (18K Followers)',
    buyerName: 'digital_investor',
    sellerName: 'OutfitCurators',
    proposedAmount: 600,
    messagePreview: 'Yes, setting up wire routing now if terms stand.',
    inquiryIntent: 'Negotiate price parameters',
    status: 'Accepted for Private Discussion',
    date: '2026-05-19',
    direction: 'outgoing',
    category: 'accepted'
  },
  {
    id: 'inq-107',
    listingTitle: 'YouTube Gaming Shorts & Highlights Channel (76K Subscribers)',
    buyerName: 'digital_investor',
    sellerName: 'GamingMaster',
    proposedAmount: 2000,
    messagePreview: 'Can you show AdSense log history checks?',
    inquiryIntent: 'Request monetization details',
    status: 'Declined',
    date: '2026-05-12',
    direction: 'outgoing',
    category: 'closed'
  }
];

export default function OffersInquiries({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [inquiriesList, setInquiriesList] = useState(initialInquiries);
  const [activeTab, setActiveTab] = useState<'incoming' | 'outgoing' | 'accepted' | 'closed'>('incoming');
  const [lastActionText, setLastActionText] = useState('');

  const showActionToast = (msg: string) => {
    setLastActionText(msg);
    setTimeout(() => setLastActionText(''), 3000);
  };

  // State manipulation to update statuses dynamically
  const handleSellerAction = (id: string, newCategory: 'incoming' | 'accepted' | 'closed', statusText: string) => {
    const list = inquiriesList.map(inq => {
      if (inq.id === id) {
        return {
          ...inq,
          category: newCategory,
          status: statusText
        };
      }
      return inq;
    });
    setInquiriesList(list);
    showActionToast(`Inquiry status updated successfully to "${statusText}".`);
  };

  // Filter inquiry streams
  const itemsToDisplay = inquiriesList.filter(item => item.category === activeTab);

  return (
    <div className="space-y-6" id="offers-inquiries-page">
      {/* Toast popup */}
      {lastActionText && (
        <div className="fixed bottom-4 right-4 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-md z-50 text-xs font-semibold border border-slate-800 animate-slide-up select-none">
          {lastActionText}
        </div>
      )}

      {/* Page Header */}
      <div className="border-b border-slate-200 pb-3">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Inquiries Board</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Review buy proposals, accept direct deal routing opportunities, and manage outgoing inquiries.
        </p>
      </div>

      {/* Safety Notice as requested (Strictly worded, no Start Payment, direct deal layout) */}
      <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4 flex gap-3.5 items-start">
        <ShieldAlert className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-700 space-y-1.5 flex-1 leading-normal">
          <p className="font-bold text-amber-800">Peer-to-Peer Communication Protocol Only</p>
          <p className="text-slate-650 leading-relaxed font-normal">
            “Accepted inquiries only open direct conversation between buyer and seller. The platform does not process private transaction payments or guarantee completion.” Any terms must be self-regulated privately standard check handle.
          </p>
          <div className="flex gap-4 text-[10px] font-mono font-bold text-slate-400">
            <span>● No Payment Holding</span>
            <span>● No Commission Cuts</span>
          </div>
        </div>
      </div>

      {/* Tabs navigation list */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-b-slate-100 font-sans" id="inquiry-board-tabs">
        {[
          { id: 'incoming', label: 'Incoming Inquiries' },
          { id: 'outgoing', label: 'Sent Inquiries' },
          { id: 'accepted', label: 'Accepted for Private Discussion' },
          { id: 'closed', label: 'Closed' }
        ].map(tab => (
          <button
            key={tab.id}
            id={`tab-inq-${tab.id}`}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors ${
              activeTab === tab.id
                ? 'bg-slate-900 text-white'
                : 'text-slate-500 bg-white hover:bg-slate-50 hover:text-slate-800 border border-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Action Area Lists */}
      {itemsToDisplay.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center" id="empty-inquiry-state">
          <ClipboardList className="h-10 w-10 text-slate-300 mx-auto mb-2" />
          <h3 className="text-sm font-bold text-slate-900">No Inquiries Found</h3>
          <p className="text-xs text-slate-500 mt-1">There are no inquiries matching this category at this moment.</p>
        </div>
      ) : (
        <div className="space-y-4" id="inquiry-cards">
          {itemsToDisplay.map((inq) => {
            const isIncoming = inq.direction === 'incoming';
            return (
              <div
                key={inq.id}
                id={`inq-item-${inq.id}`}
                className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-3xs hover:shadow-2xs transition-shadow space-y-4"
              >
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-2.5 border-b border-slate-100">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-slate-400 uppercase font-bold tracking-wider">Regarding Asset Channel</span>
                    <h4 className="text-xs sm:text-xs font-bold text-slate-900">{inq.listingTitle}</h4>
                  </div>
                  
                  {/* Status labels */}
                  <span className={`px-2.5 py-1 text-[10px] font-mono rounded-lg border font-bold uppercase tracking-wider self-start sm:self-auto ${
                    inq.status === 'New Inquiry' ? 'bg-indigo-50 text-indigo-700 border-indigo-200' :
                    inq.status === 'Seller Replied' ? 'bg-emerald-50 text-emerald-700 border-emerald-250' :
                    inq.status === 'Accepted for Private Discussion' ? 'bg-teal-50 text-teal-700 border-teal-200' :
                    inq.status === 'Declined' ? 'bg-rose-50 text-rose-700 border-rose-250' :
                    'bg-slate-100 text-slate-600 border-slate-200'
                  }`}>
                    {inq.status}
                  </span>
                </div>

                {/* Body Proposal Details */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs font-normal">
                  <div className="md:col-span-8 space-y-2.5">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-bold text-slate-800">Sender: @{inq.buyerName}</span>
                      <span className="text-slate-400">&bull;</span>
                      <span className="text-slate-500">Target Seller: @{inq.sellerName}</span>
                      <span className="text-slate-400">&bull;</span>
                      <span className="text-slate-400 font-mono">Date: {inq.date}</span>
                    </div>

                    <p className="p-3 bg-slate-50 rounded-xl italic leading-relaxed text-slate-600 border border-slate-100 font-sans text-xs">
                      “{inq.messagePreview}”
                    </p>
                  </div>

                  <div className="md:col-span-4 bg-slate-50/50 rounded-xl p-3 border border-slate-100 select-none flex flex-col justify-center text-center space-y-1">
                    <span className="text-[9px] font-mono font-bold uppercase text-slate-400">Proposed Purchase Value</span>
                    <span className="text-xl font-extrabold text-slate-900 font-mono">${inq.proposedAmount.toLocaleString()}</span>
                    <span className="text-[10px] font-mono text-slate-500 bg-slate-100 py-1.5 rounded-lg border border-slate-150 inline-block">
                      Intent: {inq.inquiryIntent}
                    </span>
                  </div>
                </div>

                {/* Footer Action items */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 text-xs">
                  <span className="text-slate-450 text-[11px] leading-relaxed flex items-center gap-1">
                    <Info className="h-3.5 w-3.5 text-indigo-650 shrink-0" /> No billing transaction elements are handled on platform.
                  </span>

                  <div className="flex gap-2 self-end">
                    
                    {/* Action buttons list based on direction (Buyer or Seller) */}
                    {isIncoming ? (
                      // Actions for Seller Role (alex_creator dashboard)
                      <>
                        {activeTab === 'incoming' && (
                          <>
                            <button
                              onClick={() => handleSellerAction(inq.id, 'closed', 'Declined')}
                              className="px-2.5 py-1.5 text-rose-600 hover:bg-rose-50 border border-rose-150 hover:border-transparent rounded-lg font-semibold cursor-pointer text-xs"
                            >
                              Decline
                            </button>
                            <button
                              onClick={() => handleSellerAction(inq.id, 'accepted', 'Accepted for Private Discussion')}
                              className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-xs cursor-pointer shadow-3xs"
                            >
                              Accept for Private Discussion
                            </button>
                          </>
                        )}
                        
                        {activeTab === 'accepted' && (
                          <button
                            onClick={() => onNavigate('Messages')}
                            className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-xs flex items-center gap-1 cursor-pointer transition-colors shadow-3xs"
                          >
                            <MessageCircle className="h-3.5 w-3.5" /> Continue Conversation
                          </button>
                        )}

                        {activeTab === 'closed' && (
                          <span className="text-[10px] bg-slate-100 text-slate-500 font-mono px-2 py-1 rounded select-none">Record Archived</span>
                        )}
                      </>
                    ) : (
                      // Actions for Buyer Role (outgoing sent check)
                      <>
                        <button
                          onClick={() => onNavigate('Messages')}
                          className="px-3 py-1.5 bg-indigo-650 text-indigo-750 font-bold bg-indigo-50 border border-indigo-200 rounded-lg text-xs flex items-center gap-1 cursor-pointer"
                        >
                          <MessageCircle className="h-3.5 w-3.5" /> View Response
                        </button>
                        
                        {activeTab !== 'closed' && (
                          <button
                            onClick={() => handleSellerAction(inq.id, 'closed', 'Closed')}
                            className="px-2.5 py-1.5 text-slate-600 hover:bg-slate-100 border border-slate-200 rounded-lg font-semibold text-xs cursor-pointer"
                          >
                            Close Inquiry
                          </button>
                        )}
                      </>
                    )}

                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
