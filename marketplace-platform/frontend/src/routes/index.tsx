import { Compass, Sparkles, HelpCircle, Scale, Mail, FileText, Database, ShieldAlert, User, Key, Home } from 'lucide-react';

export interface RouteConfig {
  name: string;
  label: string;
  roleRequired?: 'buyer' | 'seller' | 'admin';
  isPublic: boolean;
  description: string;
}

export const PLATFORM_ROUTES: RouteConfig[] = [
  {
    name: 'Home',
    label: 'Home',
    isPublic: true,
    description: 'Direct landing portal with core platform pillars and metrics review.'
  },
  {
    name: 'Browse',
    label: 'Browse Listings',
    isPublic: true,
    description: 'Explore social channels, audience metrics, verified themes and digital books.'
  },
  {
    name: 'ListingDetail',
    label: 'Listing Details',
    isPublic: true,
    description: 'Deep dive metrics display, owner information badges, and Inquiry forms.'
  },
  {
    name: 'SellerDashboard',
    label: 'Seller Dashboard',
    roleRequired: 'seller',
    isPublic: false,
    description: 'Post and amplify active channels, monitor listing boosts and verification state.'
  },
  {
    name: 'BuyerDashboard',
    label: 'Buyer Dashboard',
    roleRequired: 'buyer',
    isPublic: false,
    description: 'Maintain list of submitted inquiries, review custom Direct Deals.'
  },
  {
    name: 'Messages',
    label: 'Channel Messages',
    isPublic: false,
    description: 'Private peer-to-peer room for transfer coordinates and payout agreements.'
  },
  {
    name: 'Listings',
    label: 'Add Listing',
    roleRequired: 'seller',
    isPublic: false,
    description: 'Create social asset listings with followers count and niche indicators.'
  },
  {
    name: 'OffersInquiries',
    label: 'Offers & Inquiries',
    isPublic: false,
    description: 'Review interest and quotes from prospective audience purchasers.'
  },
  {
    name: 'DirectDeals',
    label: 'Direct Deals',
    isPublic: false,
    description: 'Draft bilateral transaction agreements with zero platform taxes.'
  },
  {
    name: 'Premium',
    label: 'Featured Upgrades',
    isPublic: true,
    description: 'Boost visual cards and secure premium listings via integrated Stripe billing.'
  },
  {
    name: 'HowItWorks',
    label: 'Operational Map',
    isPublic: true,
    description: 'Roadmap of verified ownership, reviewed listings, and handovers.'
  },
  {
    name: 'Admin',
    label: 'Admin Panel',
    roleRequired: 'admin',
    isPublic: false,
    description: 'Execute administrative logs audits, verify owner handles, moderate catalog posts.'
  },
  {
    name: 'Login',
    label: 'Login Portal',
    isPublic: true,
    description: 'Core sign in routing portal matching session presets.'
  },
  {
    name: 'Register',
    label: 'Register Account',
    isPublic: true,
    description: 'Sign up for Fameswap-inspired SaaS capabilities.'
  },
  {
    name: 'Terms',
    label: 'SaaS Conditions',
    isPublic: true,
    description: 'No held custody disclaimers and billing compliance rules.'
  }
];
