import React from 'react';
import { ShieldCheck, CheckCircle2, Star, Sparkles, Clock, AlertTriangle, Play, HelpCircle, FileSignature } from 'lucide-react';

export type BadgeType =
  | 'verified' | 'verified_ownership'
  | 'reviewed' | 'reviewed_listing'
  | 'premium' | 'premium_listing'
  | 'featured' | 'featured_boost'
  | 'pending' | 'under-review' | 'under_review'
  | 'approved' | 'active'
  | 'sold'
  | 'rejected' | 'canceled'
  | 'draft'
  | 'instagram' | 'tiktok' | 'youtube' | 'twitter' | 'telegram' | 'ebook' | 'course' | 'other'
  | 'seller_pro' | 'buyer_premium'
  | 'direct_deal';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  type: BadgeType;
  label?: string; // Optional custom label override
}

export const Badge: React.FC<BadgeProps> = ({ type, label, className = '', ...props }) => {
  const normType = type.toLowerCase().replace('-', '_') as BadgeType;

  // Render maps
  let styleClasses = '';
  let icon: React.ReactNode = null;
  let text = label || '';

  switch (normType) {
    // Verification badges
    case 'verified':
    case 'verified_ownership':
      styleClasses = 'bg-emerald-50 text-emerald-700 border border-emerald-200';
      icon = <ShieldCheck className="h-3 w-3 text-emerald-500 shrink-0" />;
      text = text || 'Verified Ownership';
      break;
    case 'reviewed':
    case 'reviewed_listing':
      styleClasses = 'bg-blue-50 text-blue-700 border border-blue-200';
      icon = <CheckCircle2 className="h-3 w-3 text-blue-500 shrink-0" />;
      text = text || 'Reviewed Listing';
      break;
    case 'premium':
    case 'premium_listing':
      styleClasses = 'bg-amber-50 text-amber-700 border border-amber-200';
      icon = <Star className="h-3 w-3 text-amber-500 fill-amber-500 shrink-0" />;
      text = text || 'Premium';
      break;
    case 'featured':
    case 'featured_boost':
      styleClasses = 'bg-indigo-50 text-indigo-700 border border-indigo-200';
      icon = <Sparkles className="h-3 w-3 text-indigo-500 shrink-0" />;
      text = text || 'Featured';
      break;

    // Direct Deal (Private Transaction)
    case 'direct_deal':
      styleClasses = 'bg-teal-50 text-teal-700 border border-teal-200';
      icon = <FileSignature className="h-3 w-3 text-teal-500 shrink-0" />;
      text = text || 'Direct Deal';
      break;

    // Review & Queueing status
    case 'pending':
    case 'under_review':
      styleClasses = 'bg-slate-50 text-slate-500 border border-slate-200';
      icon = <Clock className="h-3 w-3 text-slate-400 shrink-0 animate-pulse" />;
      text = text || 'Pending Review';
      break;
    case 'approved':
    case 'active':
      styleClasses = 'bg-emerald-50 text-emerald-700 border border-emerald-200';
      text = text || 'Active';
      break;
    case 'sold':
      styleClasses = 'bg-slate-200 text-slate-600 border border-slate-300';
      text = text || 'Sold';
      break;
    case 'rejected':
    case 'canceled':
      styleClasses = 'bg-rose-50 text-rose-700 border border-rose-200';
      icon = <AlertTriangle className="h-3 w-3 text-rose-500 shrink-0" />;
      text = text || 'Rejected';
      break;
    case 'draft':
      styleClasses = 'bg-slate-100 text-slate-600 border border-slate-200';
      text = text || 'Draft';
      break;

    // Social Platform Badge colors
    case 'instagram':
      styleClasses = 'bg-pink-50 text-pink-700 border border-pink-100';
      text = text || 'Instagram';
      break;
    case 'tiktok':
      styleClasses = 'bg-slate-900 text-white border border-slate-800';
      text = text || 'TikTok';
      break;
    case 'youtube':
      styleClasses = 'bg-rose-50 text-rose-700 border border-rose-100';
      text = text || 'YouTube';
      break;
    case 'twitter':
      styleClasses = 'bg-slate-100 text-slate-800 border border-slate-200';
      text = text || 'Twitter';
      break;
    case 'telegram':
      styleClasses = 'bg-sky-50 text-sky-700 border border-sky-100';
      text = text || 'Telegram';
      break;
    case 'ebook':
      styleClasses = 'bg-violet-50 text-violet-700 border border-violet-100';
      text = text || 'eBook';
      break;
    case 'course':
      styleClasses = 'bg-purple-50 text-purple-700 border border-purple-100';
      text = text || 'Course';
      break;

    // User Tiers
    case 'seller_pro':
      styleClasses = 'bg-indigo-600 text-white font-mono border border-indigo-700';
      text = text || 'Seller Pro';
      break;
    case 'buyer_premium':
      styleClasses = 'bg-amber-600 text-white font-mono border border-amber-700';
      text = text || 'Premium Buyer';
      break;

    default:
      styleClasses = 'bg-slate-100 text-slate-600 border border-slate-200';
      text = text || String(type);
      break;
  }

  return (
    <span
      className={`px-2 py-0.5 rounded-md text-[10px] sm:text-xs font-semibold inline-flex items-center gap-1 shadow-2xs select-none ${styleClasses} ${className}`}
      {...props}
    >
      {icon}
      <span>{text}</span>
    </span>
  );
};

export default Badge;
