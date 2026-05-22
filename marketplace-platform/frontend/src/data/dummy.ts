import { Listing, User, Inquiry, Message, DirectDeal, AdminLog } from '../types';

export const dummyUsers: User[] = [
  {
    id: 'u-1',
    username: 'alex_creator',
    email: 'alex@example.com',
    role: 'seller',
    isPremium: true,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces',
    createdAt: '2026-01-15T08:00:00Z',
    sellerRating: 4.9,
    sellerLevel: 'Pro Seller',
    joinedDate: 'Jan 2026',
    responseTime: '< 2 Hours',
    activeListingsCount: 5
  },
  {
    id: 'u-2',
    username: 'digital_investor',
    email: 'investor@example.com',
    role: 'buyer',
    isPremium: false,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces',
    createdAt: '2026-02-10T14:30:00Z',
    sellerRating: 4.5,
    sellerLevel: 'Verified Buyer',
    joinedDate: 'Feb 2026',
    responseTime: '< 1 Hour',
    activeListingsCount: 0
  },
  {
    id: 'u-admin',
    username: 'lgs_admin_sam',
    email: 'sam@light-gears.de',
    role: 'admin',
    isPremium: true,
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=faces',
    createdAt: '2025-11-01T09:00:00Z',
    sellerRating: 5.0,
    sellerLevel: 'Super Administrator',
    joinedDate: 'Nov 2025',
    responseTime: 'Instant',
    activeListingsCount: 0
  }
];

export const dummyListings: Listing[] = [
  {
    id: 'list-1',
    title: 'Instagram Travel & Adventure Theme Page (142K Followers)',
    description: 'Highly active travel niche theme page focused on stunning landscapes, itinerary advice, and luxury hotel reviews. Demographics are extremely solid, consisting primarily of United States, United Kingdom, and Australian audiences. The account has a history of organic growth through reels and carousel posts. Monetized with premium sponsorships, direct brand listings, and affiliate links. Complete primary registration Gmail account is included in this private deal.',
    platform: 'Instagram',
    category: 'Travel',
    price: 2900,
    sellerId: 'u-1',
    sellerName: 'alex_creator',
    isPremium: true,
    isFeatured: true,
    isVerified: true,
    isReviewed: true,
    status: 'active',
    country: 'Global',
    metrics: {
      followers: 142000,
      engagementRate: 3.8,
      averageViews: 65000,
      monthlyReach: 480000,
      accountAge: '3 Years',
      monetizationStatus: 'Direct Brand Deals & Shoutouts'
    },
    createdAt: '2026-05-18T10:15:00Z'
  },
  {
    id: 'list-2',
    title: 'Motivation Clips & Wisdom TikTok Channel (210K Followers)',
    description: 'High-reach TikTok channel posturing stoicism animations, modern motivational speech combinations, and business education clips. This channel commands phenomenal viral power with several videos crossing the million-view milestone. Monetization pipelines are robust, including the TikTok Creator Rewards Program and direct music promoter sponsorships. Completely clean copyright status and ready for direct buyer-seller transfer.',
    platform: 'TikTok',
    category: 'Motivation',
    price: 4500,
    sellerId: 'u-1',
    sellerName: 'alex_creator',
    isPremium: false,
    isFeatured: false,
    isVerified: true,
    isReviewed: true,
    status: 'active',
    country: 'United States',
    metrics: {
      followers: 210000,
      engagementRate: 5.1,
      averageViews: 120000,
      monthlyReach: 980000,
      accountAge: '2 Years',
      monetizationStatus: 'Creator Rewards Program & Direct Sponsors'
    },
    createdAt: '2026-05-20T11:45:00Z'
  },
  {
    id: 'list-3',
    title: 'Verified Tech Review & Gadget YouTube Channel (34K Subs)',
    description: 'Enthusiast-level tech review YouTube channel reviewing smartphones, smart devices, custom mechanical keyboards, and general workspaces. Monetized with custom Google AdSense payouts and premium affiliate networks. Content has stable ranking power in search fields. Complete creative assets, video project files, and channel access transfer will be shared privately between the parties upon inquiry.',
    platform: 'YouTube',
    category: 'Tech',
    price: 3200,
    sellerId: 'u-1',
    sellerName: 'alex_creator',
    isPremium: false,
    isFeatured: false,
    isVerified: false,
    isReviewed: true,
    status: 'active',
    country: 'Germany',
    metrics: {
      subscribers: 34000,
      engagementRate: 4.2,
      averageViews: 12000,
      monthlyReach: 140000,
      accountAge: '4 Years',
      monetizationStatus: 'Google AdSense & Sponsored Placements'
    },
    createdAt: '2026-05-15T09:30:00Z'
  },
  {
    id: 'list-4',
    title: 'Instagram Fitness & Workout Community Page (82K Followers)',
    description: 'Hyper-focused community focusing on calisthenics programs, lifting forms, and diet plans. Highly engaged female/male split audience interested in premium activewear and sports nutrition. Great asset for anyone looking to plug an existing online sports store or coaching programs. Ownership verified by the platform administrators.',
    platform: 'Instagram',
    category: 'Fitness',
    price: 1250,
    sellerId: 'u-1',
    sellerName: 'alex_creator',
    isPremium: true,
    isFeatured: false,
    isVerified: true,
    isReviewed: true,
    status: 'active',
    country: 'European Union',
    metrics: {
      followers: 82000,
      engagementRate: 2.9,
      averageViews: 25000,
      monthlyReach: 190000,
      accountAge: '1.5 Years',
      monetizationStatus: 'Athlete Brand affiliate & shoutouts'
    },
    createdAt: '2026-05-19T12:00:00Z'
  },
  {
    id: 'list-5',
    title: 'Digital Marketing Blueprint & Masterclass eBook Bundle',
    description: 'All-inclusive premium digital resource product with complete Master Resell Rights (MRR) and Private Label Rights (PLR). Covering list building, modern funnel building, and paid traffic strategies. Excellent digital asset to upload straight to custom storefronts or bundle as a paid course bonus. No audience transfer needed—immediate digital delivery of complete editable templates.',
    platform: 'Digital Product',
    category: 'Education',
    price: 149,
    sellerId: 'u-1',
    sellerName: 'alex_creator',
    isPremium: true,
    isFeatured: true,
    isVerified: false,
    isReviewed: true,
    status: 'active',
    country: 'Global',
    metrics: {
      accountAge: 'N/A',
      monetizationStatus: 'Direct Sales (100% Profits)'
    },
    createdAt: '2026-05-21T09:30:00Z'
  },
  {
    id: 'list-6',
    title: 'Instagram Fashion & Streetwear Style Guide Page (18K Followers)',
    description: 'Clean aesthetics streetwear and apparel outfit curation handle. Sourced organic growth using reels highlight strategies. Receives monthly product seeding from emerging clothing brands. Transition includes extensive list of apparel suppliers and contact files.',
    platform: 'Instagram',
    category: 'Fashion',
    price: 650,
    sellerId: 'u-1',
    sellerName: 'alex_creator',
    isPremium: false,
    isFeatured: false,
    isVerified: true,
    isReviewed: true,
    status: 'active',
    country: 'United Kingdom',
    metrics: {
      followers: 18000,
      engagementRate: 3.1,
      averageViews: 6000,
      monthlyReach: 45000,
      accountAge: '1 Year',
      monetizationStatus: 'Product sponsorships & Affiliate links'
    },
    createdAt: '2026-05-21T08:00:00Z'
  },
  {
    id: 'list-7',
    title: 'YouTube Gaming Shorts & Highlights Channel (76K Subscribers)',
    description: 'Popular short-form channel highlighting top clips from popular battle royale, strategy, and retro games. Excellent organic reach on YouTube Shorts feed. Direct deal can be agreed privately between buyer and seller.',
    platform: 'YouTube',
    category: 'Gaming',
    price: 2200,
    sellerId: 'u-1',
    sellerName: 'alex_creator',
    isPremium: true,
    isFeatured: true,
    isVerified: true,
    isReviewed: true,
    status: 'active',
    country: 'United States',
    metrics: {
      subscribers: 76000,
      engagementRate: 4.8,
      averageViews: 35000,
      monthlyReach: 280000,
      accountAge: '1 Year',
      monetizationStatus: 'AdSense & Channel Memberships'
    },
    createdAt: '2026-05-20T09:00:00Z'
  },
  {
    id: 'list-8',
    title: 'Premium Online Course: AI Automation Basics & No-Code Systems',
    description: 'Professional video course structure with high-definition chapters, transcripts, ready-to-run Zapier templates, and notion worksheets. High demand business guide for modern agency builders looking to deliver scalable AI implementations. Seller provides complete native assets.',
    platform: 'Course / eBook',
    category: 'Business',
    price: 299,
    sellerId: 'u-1',
    sellerName: 'alex_creator',
    isPremium: false,
    isFeatured: false,
    isVerified: false,
    isReviewed: true,
    status: 'active',
    country: 'Global',
    metrics: {
      accountAge: 'N/A',
      monetizationStatus: 'Direct Sales (100% Profits)'
    },
    createdAt: '2026-05-10T12:00:00Z'
  }
];

export const dummyInquiries: Inquiry[] = [
  {
    id: 'inq-1',
    listingId: 'list-1',
    listingTitle: 'Instagram Travel & Adventure Theme Page (142K Followers)',
    buyerId: 'u-2',
    buyerName: 'digital_investor',
    sellerId: 'u-1',
    message: 'Hello, I am interested in your Travel themed page. Could you share some insights on your weekly growth rate and demographic distribution by country? I look forward to your response.',
    createdAt: '2026-05-21T10:00:00Z',
    status: 'pending'
  }
];

export const dummyDirectDeals: DirectDeal[] = [
  {
    id: 'dd-1',
    listingId: 'list-1',
    listingTitle: 'Instagram Travel & Adventure Theme Page (142K Followers)',
    buyerId: 'u-2',
    sellerId: 'u-1',
    dealTerms: 'Sellers transfers original creation email account along with standard ownership handle credentials. Buyer will complete direct wire transfer instructions. Private transaction initiated after mutual consent.',
    price: 2900,
    status: 'proposed',
    createdAt: '2026-05-21T11:00:00Z'
  }
];

export const dummyMessages: Message[] = [
  {
    id: 'msg-1',
    senderId: 'u-2',
    receiverId: 'u-1',
    listingId: 'list-1',
    content: 'Hi Alex, is the original email included for the travel page?',
    createdAt: '2026-05-21T10:05:00Z',
    isRead: true
  },
  {
    id: 'msg-2',
    senderId: 'u-1',
    receiverId: 'u-2',
    listingId: 'list-1',
    content: 'Yes, original Gmail registration account is included in the deal.',
    createdAt: '2026-05-21T10:15:00Z',
    isRead: false
  }
];

export const dummyAdminLogs: AdminLog[] = [
  {
    id: 'log-1',
    adminId: 'u-admin',
    action: 'VERIFIED_OWNERSHIP',
    targetId: 'list-1',
    targetType: 'Listing',
    timestamp: '2026-05-18T12:00:00Z'
  },
  {
    id: 'log-2',
    adminId: 'u-admin',
    action: 'REVIEWED_AND_PUBLISHED',
    targetId: 'list-5',
    targetType: 'Listing',
    timestamp: '2026-05-21T10:00:00Z'
  }
];
