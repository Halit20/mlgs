import React from 'react';
import { Search, Inbox, MessageSquare, AlertTriangle, Bookmark } from 'lucide-react';

export type EmptyStateType = 'listings' | 'messages' | 'inquiries' | 'reports' | 'saved' | 'generic';

interface EmptyStateProps {
  type?: EmptyStateType;
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  type = 'generic',
  title,
  description,
  icon,
  action,
  className = '',
}) => {
  // Built-in presets for ease of use
  let defaultIcon: React.ReactNode;
  let defaultTitle = '';
  let defaultDescription = '';

  switch (type) {
    case 'listings':
      defaultIcon = <Search className="h-10 w-10 text-slate-350" />;
      defaultTitle = 'No listings found';
      defaultDescription = 'Try adjusting your filters, searching different keywords, or changing categories.';
      break;
    case 'messages':
      defaultIcon = <MessageSquare className="h-10 w-10 text-slate-350" />;
      defaultTitle = 'No messages yet';
      defaultDescription = 'When you start a discussion with a seller or a buyer, your messages will appear here.';
      break;
    case 'inquiries':
      defaultIcon = <Inbox className="h-10 w-10 text-slate-350" />;
      defaultTitle = 'No inquiries yet';
      defaultDescription = 'Sellers will see inquiries from interested buyers cataloged in this feed.';
      break;
    case 'reports':
      defaultIcon = <AlertTriangle className="h-10 w-10 text-slate-350" />;
      defaultTitle = 'No reports submitted';
      defaultDescription = 'Listing reports or potential platform abuse issues are clean.';
      break;
    case 'saved':
      defaultIcon = <Bookmark className="h-10 w-10 text-slate-350" />;
      defaultTitle = 'No saved listings';
      defaultDescription = 'Bookmark interesting social pages or digital products to view them later.';
      break;
    default:
      defaultIcon = <Inbox className="h-10 w-10 text-slate-350" />;
      defaultTitle = 'No records found';
      defaultDescription = 'This view is currently empty. Check back again later.';
      break;
  }

  return (
    <div className={`flex flex-col items-center justify-center py-12 px-6 text-center border border-dashed border-slate-200 bg-white rounded-2xl ${className}`}>
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-50 border border-slate-100 mb-4 animate-fade-in shadow-3xs">
        {icon || defaultIcon}
      </div>
      <h3 className="text-base font-semibold text-slate-900 font-sans tracking-tight mb-1.5">
        {title || defaultTitle}
      </h3>
      <p className="text-xs sm:text-sm text-slate-500 max-w-sm font-normal mb-5 leading-relaxed">
        {description || defaultDescription}
      </p>
      {action && <div className="animate-fade-in">{action}</div>}
    </div>
  );
};

export default EmptyState;
