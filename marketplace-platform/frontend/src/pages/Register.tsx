import React, { useState } from 'react';
import { User } from '../types';
import { UserPlus, Sparkles, HelpCircle } from 'lucide-react';

export default function Register({ onRegister }: { onRegister: (user: User) => void }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'buyer' | 'seller'>('seller');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser: User = {
      id: `u-${Date.now()}`,
      username: username || 'new_account',
      email: email || 'user@example.com',
      role: role,
      isPremium: false,
      createdAt: new Date().toISOString()
    };
    onRegister(newUser);
  };

  return (
    <div className="max-w-md mx-auto space-y-8 py-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Register Access</h1>
        <p className="text-sm text-slate-500">Become a member to buy, list, configure direct deals or boost social channels.</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
        <form onSubmit={handleRegister} className="space-y-4">
          <div className="space-y-1">
            <label className="block text-xs font-bold font-mono text-slate-400 uppercase">Username Handle</label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="e.g. social_broker"
              className="w-full text-xs p-3 bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold font-mono text-slate-400 uppercase">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. you@market.light-gears.de"
              className="w-full text-xs p-3 bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold font-mono text-slate-400 uppercase">Account Focus Type</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setRole('seller')}
                className={`py-3 rounded-xl border font-bold text-xs cursor-pointer transition-colors ${
                  role === 'seller' ? 'bg-slate-900 text-white border-slate-800' : 'bg-white text-slate-650 border-slate-250 hover:bg-slate-50'
                }`}
              >
                Seller (List Assets)
              </button>
              <button
                type="button"
                onClick={() => setRole('buyer')}
                className={`py-3 rounded-xl border font-bold text-xs cursor-pointer transition-colors ${
                  role === 'buyer' ? 'bg-slate-900 text-white border-slate-800' : 'bg-white text-slate-650 border-slate-250 hover:bg-slate-50'
                }`}
              >
                Buyer (Browse & Inquiry)
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
          >
            <UserPlus className="h-4 w-4" /> Finalize Registration
          </button>
        </form>

        <div className="bg-indigo-50/50 p-4 border border-indigo-100 rounded-xl text-[11px] text-slate-600 space-y-1">
          <p className="font-bold text-slate-800">No Payment Holding or Custodial Hold</p>
          <p>By creating an account, you agree to coordinate and settle transactions directly with sellers. The platform facilitates premium listings cataloging and ownership verification checks ONLY.</p>
        </div>
      </div>
    </div>
  );
}
