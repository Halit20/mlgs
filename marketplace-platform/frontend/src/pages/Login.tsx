import React, { useState } from 'react';
import { User } from '../types';
import { dummyUsers } from '../data/dummy';
import { LogIn, Key, HelpCircle } from 'lucide-react';

export default function Login({ onLogin }: { onLogin: (user: User) => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSelectPreset = (user: User) => {
    onLogin(user);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Default to Alex the seller
    onLogin(dummyUsers[0]);
  };

  return (
    <div className="max-w-md mx-auto space-y-8 py-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Access Marketplace</h1>
        <p className="text-sm text-slate-500">Sign in to list social channels, request boosts, or submit buyer inquiries.</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="block text-xs font-bold font-mono text-slate-400 uppercase">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full text-xs p-3 bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold font-mono text-slate-400 uppercase">Secret Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full text-xs p-3 bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-sm"
          >
            <LogIn className="h-4 w-4" /> Sign In
          </button>
        </form>

        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-slate-150"></div>
          <span className="flex-shrink mx-4 text-xs font-mono text-slate-400 font-bold uppercase">Or Choose Role Preset</span>
          <div className="flex-grow border-t border-slate-150"></div>
        </div>

        {/* Dynamic presets selector */}
        <div className="space-y-3">
          {dummyUsers.map((user) => (
            <button
              key={user.id}
              onClick={() => handleSelectPreset(user)}
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-3 hover:border-indigo-500 cursor-pointer text-left transition-colors"
            >
              <img src={user.avatarUrl} className="h-8 w-8 rounded-full border border-slate-200 shadow-xs shrink-0" alt="avatar" referrerPolicy="no-referrer" />
              <div>
                <p className="text-xs font-bold text-slate-850">@{user.username}</p>
                <p className="text-[10px] text-slate-500 uppercase font-semibold font-mono">Role: {user.role} &bull; {user.isPremium ? 'Premium Seller' : 'Basic Member'}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
