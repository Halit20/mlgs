/**
 * LGS Internal Marketplace SaaS Types
 */

export type PlatformType = 'Instagram' | 'TikTok' | 'YouTube' | 'Twitter' | 'Telegram' | 'eBook' | 'Course' | 'Digital Product' | 'Course / eBook' | 'Other';

export interface User {
  id: string;
  username: string;
  email: string;
  role: 'buyer' | 'seller' | 'admin';
  isPremium: boolean;
  avatarUrl?: string;
  createdAt: string;
  sellerRating?: number;
  sellerLevel?: string;
  joinedDate?: string;
  responseTime?: string;
  activeListingsCount?: number;
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  platform: PlatformType;
  category: string;
  price: number;
  sellerId: string;
  sellerName: string;
  isPremium: boolean; // Premium Listing badge
  isFeatured: boolean; // Featured Boost status
  isVerified: boolean; // Verified Ownership badge
  isReviewed: boolean; // Reviewed Listing badge
  status: 'active' | 'sold' | 'under-review';
  country?: string;
  metrics: {
    followers?: number;
    engagementRate?: number;
    monthlyRevenue?: number;
    subscribers?: number;
    averageViews?: number;
    monthlyReach?: number;
    accountAge?: string;
    monetizationStatus?: string;
  };
  createdAt: string;
}

export interface Inquiry {
  id: string;
  listingId: string;
  listingTitle: string;
  buyerId: string;
  buyerName: string;
  sellerId: string;
  message: string;
  createdAt: string;
  status: 'pending' | 'responded' | 'closed';
}

export interface DirectDeal {
  id: string;
  listingId: string;
  listingTitle: string;
  buyerId: string;
  sellerId: string;
  dealTerms: string;
  price: number;
  status: 'proposed' | 'accepted' | 'completed' | 'canceled';
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  listingId?: string;
  content: string;
  createdAt: string;
  isRead: boolean;
}

export interface AdminLog {
  id: string;
  adminId: string;
  action: string;
  targetId?: string;
  targetType?: string;
  timestamp: string;
}
