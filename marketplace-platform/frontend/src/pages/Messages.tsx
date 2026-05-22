import React, { useState } from 'react';
import { dummyMessages } from '../data/dummy';
import { 
  Send, 
  ShieldAlert, 
  ExternalLink,
  MessageCircle,
  Clock,
  User,
  Check,
  CheckCheck,
  Globe,
  Plus
} from 'lucide-react';
import Badge from '../components/ui/Badge';

// Expanded dummy conversations for a real, live feel
const mockThreads = [
  {
    threadId: 'thread-1',
    participantName: 'alex_creator',
    participantRole: 'Seller',
    participantAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=50&h=50',
    listingTitle: 'Instagram Travel & Adventure Theme Page (142K Followers)',
    listingPlatform: 'Instagram',
    listingPrice: 2900,
    listingStatus: 'active',
    lastMessage: 'Yes, original Gmail registration account is included in the deal.',
    timestamp: '10:15 AM',
    unreadCount: 1,
    statusBadge: 'Seller Replied',
    messages: [
      { id: 'm-1', senderName: 'digital_investor', senderId: 'u-2', content: 'Hi Alex, is the original email included for the travel page?', time: '10:05 AM' },
      { id: 'm-2', senderName: 'alex_creator', senderId: 'u-1', content: 'Yes, original Gmail registration account is included in the deal.', time: '10:15 AM' }
    ]
  },
  {
    threadId: 'thread-2',
    participantName: 'Nina Keller',
    participantRole: 'Seller',
    participantAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=50&h=50',
    listingTitle: 'Motivation Clips & Wisdom TikTok Channel (210K Followers)',
    listingPlatform: 'TikTok',
    listingPrice: 4500,
    listingStatus: 'active',
    lastMessage: 'Can you wire the funds directly?',
    timestamp: 'Yesterday',
    unreadCount: 0,
    statusBadge: 'Sent',
    messages: [
      { id: 'm-3', senderName: 'digital_investor', senderId: 'u-2', content: 'Hello Nina, are there any copyright strikes on the Stoic Motivation channel?', time: 'Yesterday 3:12 PM' },
      { id: 'm-4', senderName: 'Nina Keller', senderId: 'u-1', content: 'Absolutely none. Organic stats only, and standard platform parameters apply.', time: 'Yesterday 3:45 PM' },
      { id: 'm-5', senderName: 'Nina Keller', senderId: 'u-1', content: 'Can you wire the funds directly?', time: 'Yesterday 4:00 PM' }
    ]
  },
  {
    threadId: 'thread-3',
    participantName: 'Creative Assets Co.',
    participantRole: 'Buyer',
    participantAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=50&h=50',
    listingTitle: 'eBook Bundle Masterclass & Digital Blueprint',
    listingPlatform: 'eBook',
    listingPrice: 149,
    listingStatus: 'active',
    lastMessage: 'Awesome, sent the inquiry!',
    timestamp: '2 days ago',
    unreadCount: 0,
    statusBadge: 'Accepted for Private Discussion',
    messages: [
      { id: 'm-6', senderName: 'Creative Assets Co.', senderId: 'u-3', content: 'Do you provide resellers rights certificates with this bundle?', time: '2 days ago' },
      { id: 'm-7', senderName: 'digital_investor', senderId: 'u-2', content: 'Yes, full Master Resell Rights (MRR) are included in the downloadable bundle folder.', time: '2 days ago' },
      { id: 'm-8', senderName: 'Creative Assets Co.', senderId: 'u-3', content: 'Awesome, sent the inquiry!', time: '2 days ago' }
    ]
  }
];

export default function Messages({ onNavigate }: { onNavigate: (page: string) => void }) {
  const [threads, setThreads] = useState(mockThreads);
  const [activeThreadId, setActiveThreadId] = useState('thread-1');
  const [typedMessage, setTypedMessage] = useState('');

  // Selected thread data
  const activeThread = threads.find(t => t.threadId === activeThreadId) || threads[0];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim()) return;

    // Build new massage block
    const newMsg = {
      id: `msg-custom-${Date.now()}`,
      senderName: 'digital_investor',
      senderId: 'u-2', // current simulated buyer
      content: typedMessage,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Append to thread messages
    const updatedThreads = threads.map(t => {
      if (t.threadId === activeThreadId) {
        return {
          ...t,
          lastMessage: typedMessage,
          unreadCount: 0,
          messages: [...t.messages, newMsg]
        };
      }
      return t;
    });

    setThreads(updatedThreads);
    setTypedMessage('');
  };

  return (
    <div className="space-y-6" id="messages-page">
      {/* Page Header */}
      <div className="border-b border-slate-200 pb-3">
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Private Communications</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Coordinate handovers, clarify demographics, and negotiate terms directly with sellers and buyers.
        </p>
      </div>

      {/* Main Messaging Canvas layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-50/50 rounded-2xl border border-slate-200 shadow-3xs overflow-hidden h-[620px] max-h-[80vh]">
        
        {/* Left Column: Chat Threads List (4 of 12 columns on desktop) */}
        <div className="lg:col-span-4 border-r border-slate-200 bg-white flex flex-col h-full min-w-0" id="conversations-sidebar">
          <div className="p-3.5 border-b border-slate-100 bg-slate-50/40">
            <h3 className="text-xs font-mono font-bold text-slate-400 uppercase select-none tracking-widest">
              Available Conversations
            </h3>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-100 min-h-0">
            {threads.map((thread) => {
              const isActive = thread.threadId === activeThreadId;
              return (
                <div
                  key={thread.threadId}
                  id={`thread-item-${thread.threadId}`}
                  onClick={() => {
                    setActiveThreadId(thread.threadId);
                    // Mark as read visually
                    setThreads(threads.map(t => t.threadId === thread.threadId ? { ...t, unreadCount: 0 } : t));
                  }}
                  className={`p-3 sm:p-4 flex gap-3 cursor-pointer transition-colors max-w-full truncate ${
                    isActive ? 'bg-slate-900 text-white' : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <img
                    src={thread.participantAvatar}
                    className="h-9 w-9 sm:h-10 sm:w-10 rounded-full object-cover shrink-0 ring-1 ring-slate-150"
                    alt={thread.participantName}
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-1 flex-wrap sm:flex-nowrap">
                      <span className="text-xs font-bold truncate">@{thread.participantName}</span>
                      <span className={`text-[9px] font-mono px-1 rounded uppercase tracking-wider shrink-0 ${
                        isActive ? 'bg-slate-800 text-slate-3050' : 'bg-slate-100 text-slate-500 border border-slate-200'
                      }`}>
                        {thread.participantRole}
                      </span>
                    </div>

                    <p className={`text-[11px] truncate ${isActive ? 'text-slate-300' : 'text-slate-500 font-semibold'}`}>
                      {thread.listingTitle}
                    </p>

                    <p className={`text-[11px] truncate ${isActive ? 'text-slate-400' : 'text-slate-400'}`}>
                      {thread.lastMessage}
                    </p>

                    <div className="flex justify-between items-center pt-1 text-[10px] font-mono">
                      <span className={isActive ? 'text-slate-400' : 'text-slate-400'}>{thread.timestamp}</span>
                      {thread.unreadCount > 0 && (
                        <span className="h-4 px-1.5 bg-indigo-600 text-white font-bold rounded-full text-[9px] flex items-center justify-center shrink-0">
                          {thread.unreadCount} Unread
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Middle Column: Chat Pane (5 of 12 columns on desktop) */}
        <div className="lg:col-span-5 flex flex-col h-full bg-white relative">
          
          {/* Active Chat Header */}
          <div className="p-4 border-b border-b-slate-100 flex items-center gap-3.5 bg-slate-50/50 shrink-0">
            <img
              src={activeThread.participantAvatar}
              className="h-10 w-10 rounded-full object-cover shrink-0 border border-slate-200"
              alt={activeThread.participantName}
              referrerPolicy="no-referrer"
            />
            <div className="min-w-0 flex-1">
              <span className="text-xs font-bold text-slate-9050">@{activeThread.participantName} ({activeThread.participantRole})</span>
              <p className="text-[10px] text-slate-450 font-mono truncate">Regarding Travel Theme Page...</p>
            </div>
          </div>

          {/* Messages scroll feed */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0 bg-slate-50/20 font-sans" id="messages-list">
            
            {/* Direct Deal disclaimer inside conversation pane */}
            <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-3 text-[11px] text-slate-650 space-y-1 select-none">
              <span className="font-bold text-amber-900 flex items-center gap-1">
                <ShieldAlert className="h-3 w-3" /> Peer-to-Peer Discussion Outlet Only
              </span>
              <p className="leading-relaxed">
                This conversation supports direct buyer-seller discussion only. The platform does not process private transaction payments or guarantee outcome completions. Protect yourself by validating original registration email handles.
              </p>
            </div>

            {activeThread.messages.map((m, idx) => {
              const isMe = m.senderId === 'u-2'; // Simulated as logged-in buyer
              return (
                <div
                  key={m.id || idx}
                  className={`flex flex-col max-w-[85%] space-y-1 ${
                    isMe ? 'ml-auto items-end' : 'mr-auto items-start'
                  }`}
                >
                  <div className={`p-3 rounded-2xl text-xs leading-relaxed ${
                    isMe 
                      ? 'bg-slate-900 text-white rounded-br-none' 
                      : 'bg-slate-100 text-slate-800 rounded-bl-none border border-slate-200/50'
                  }`}>
                    {m.content}
                  </div>
                  <div className="flex items-center gap-1.5 text-[9px] font-mono text-slate-4050 select-none">
                    <span>{m.time}</span>
                    {isMe && <CheckCheck className="h-3 w-3 text-indigo-500" />}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Form input field */}
          <form onSubmit={handleSendMessage} className="p-3 border-t border-t-slate-100 flex gap-2 bg-white shrink-0">
            <input
              type="text"
              value={typedMessage}
              onChange={(e) => setTypedMessage(e.target.value)}
              placeholder="Type message, clarify handle details..."
              className="flex-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-5050"
            />
            <button
              type="submit"
              className="bg-slate-900 hover:bg-slate-800 text-white rounded-xl p-2.5 transition-colors flex items-center justify-center cursor-pointer shrink-0"
              aria-label="Send Message"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>

        {/* Right Column: Listing Context Area (3 of 12 columns on desktop) */}
        <div className="lg:col-span-3 bg-slate-50/50 border-l border-l-slate-200 p-4 space-y-4 flex flex-col h-full overflow-y-auto">
          <h3 className="text-xs font-mono font-bold text-slate-400 uppercase select-none tracking-widest pb-1 border-b border-slate-200">
            Asset Deal Context
          </h3>

          {/* Context Card as requested */}
          <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-3.5 shadow-3xs" id="listing-context-card">
            <div>
              <Badge type={activeThread.listingPlatform.toLowerCase() as any} />
              <h4 className="text-xs font-bold text-slate-900 mt-1.5 leading-snug">
                {activeThread.listingTitle}
              </h4>
            </div>

            <div className="flex justify-between items-center text-xs">
              <span className="text-[11px] text-slate-400 font-bold uppercase font-mono">Asking Price</span>
              <span className="font-mono font-extrabold text-slate-900">${activeThread.listingPrice.toLocaleString()}</span>
            </div>

            <div className="space-y-1 text-[11px] text-slate-500 leading-normal">
              <p>● Status: <span className="font-bold text-emerald-650">Active Catalog</span></p>
              <p>● Verification: <span className="font-semibold text-indigo-600">Pending Code Check</span></p>
              <p>● Delivery: <span className="text-slate-650">Private Transfer Account</span></p>
            </div>

            <div className="space-y-2 pt-2 select-none">
              <button
                onClick={() => onNavigate('Browse')}
                className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg text-xs flex items-center justify-center gap-1 transition-colors border border-slate-200 cursor-pointer"
              >
                View Catalog Listing <ExternalLink className="h-3 w-3" />
              </button>
              
              <button
                onClick={() => onNavigate('DirectDeals')}
                className="w-full py-2 bg-indigo-6050 hover:bg-indigo-700 text-indigo-700 border border-indigo-200 bg-indigo-50 font-semibold rounded-lg text-xs flex items-center justify-center gap-1 transition-all cursor-pointer shadow-3xs"
              >
                Initiate Direct Deal Draft
              </button>
            </div>

          </div>

          {/* Handy Handovers Bullet Checklist */}
          <div className="bg-white border border-slate-200 rounded-xl p-3.5 space-y-2.5">
            <h4 className="text-xs font-bold text-slate-900">Direct Conversations Tips:</h4>
            <ul className="space-y-1.5 text-[11px] text-slate-500 leading-relaxed font-normal">
              <li>1. Request high-resolution screenshots of audience statistics from within the app.</li>
              <li>2. Complete standard tests with live links beforehand.</li>
              <li>3. Confirm the presence of the original, non-reclaimable creator OGE email credentials.</li>
              <li>4. Always sign a bilateral direct deal agreement template before routing funds.</li>
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}
