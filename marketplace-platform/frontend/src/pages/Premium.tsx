import React, { useState } from 'react';
import { 
  Sparkles, Star, Rocket, CheckCircle2, 
  HelpCircle, Info, ShieldAlert, Check, 
  Minus, Users, ArrowUpRight, ShieldCheck 
} from 'lucide-react';

interface PricingTier {
  id: string;
  name: string;
  price: string;
  period: string;
  target: string;
  icon: React.ReactNode;
  tagline: string;
  features: string[];
  ctaText: string;
  popular?: boolean;
}

export default function Premium() {
  const [activeFAQ, setActiveFAQ] = useState<number | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const tiers: PricingTier[] = [
    {
      id: 'free',
      name: 'Free Buyer',
      price: '$0.00',
      period: 'forever',
      target: 'Casual researchers & prospective buyers',
      icon: <Users className="h-5 w-5 text-slate-500" />,
      tagline: 'Review catalog assets and prepare initial evaluations.',
      features: [
        'Browse all public listings',
        'Save listings to watchlist',
        'Limit: 3 initial inquiries monthly',
        'Basic direct seller message tools',
        'Direct Deals information resources',
      ],
      ctaText: 'Start Browsing',
    },
    {
      id: 'premium-buyer',
      name: 'Buyer Premium',
      price: '$29.00',
      period: 'per month',
      target: 'Active acquirers and scale brokers',
      icon: <Sparkles className="h-5 w-5 text-blue-600 fill-blue-50/20" />,
      tagline: 'Accelerate acquisition with priority contact and deep audit reports.',
      features: [
        'Unlimited listing inquiries',
        'Premium high-contrast search filters',
        'Automated email search alerts',
        'Audience metric report previews',
        'Priority seller inbox listing structure',
      ],
      ctaText: 'Upgrade Buyer Access',
    },
    {
      id: 'basic-listing',
      name: 'Basic Listing Fee',
      price: '$19.00',
      period: 'one-time fee',
      target: 'Sellers offloading a single custom asset',
      icon: <Info className="h-5 w-5 text-teal-600" />,
      tagline: 'Standard cataloging supported by manual admin review.',
      features: [
        'One active listed asset in marketplace',
        'Standard search grid placement',
        'Direct buyer inquiry routing',
        'Ownership telemetry verification support',
        'LGS system admin review audit',
      ],
      ctaText: 'Create Listing',
    },
    {
      id: 'seller-pro',
      name: 'Seller Pro Membership',
      price: '$99.00',
      period: 'per month',
      target: 'Frequent sellers and portfolio managers',
      icon: <Star className="h-5 w-5 text-indigo-600 fill-indigo-50/20" />,
      popular: true,
      tagline: 'Bulk listing management, automatic boosts, and verified badge priority.',
      features: [
        'Post unlimited active listings',
        '2 auto-renewed Featured Boosts monthly',
        'Interactive Pro Seller profile badge',
        'Priority admin queue review (<12h)',
        'Comprehensive listing audience analytics',
      ],
      ctaText: 'Activate Seller Pro',
    },
    {
      id: 'featured-boost',
      name: 'Featured Boost',
      price: '$39.00',
      period: '14-day cycle',
      target: 'Sellers seeking maximum audience eyes',
      icon: <Rocket className="h-5 w-5 text-pink-500" />,
      tagline: 'Pin your asset directly to our high-exposure areas.',
      features: [
        'Pinned placement in search results',
        'Homepage rotating rotating showcase',
        'Visual card color highlight treatment',
        'Temporary social sub-header boosts',
        'Targeted category category display',
      ],
      ctaText: 'Boost Listing Now',
    }
  ];

  const comparisonFeatures = [
    { name: 'Browse Public Catalog', free: true, bPremium: true, basic: true, sPro: true, fBoost: true },
    { name: 'Contact Sellers Directly', free: 'Basic (3/mo)', bPremium: 'Priority (Unlimited)', basic: true, sPro: true, fBoost: true },
    { name: 'Save Favorites Watchlist', free: true, bPremium: true, basic: true, sPro: true, fBoost: true },
    { name: 'Advanced Search Filters', free: false, bPremium: true, basic: false, sPro: true, fBoost: true },
    { name: 'Audience Metrics Preview', free: false, bPremium: true, basic: false, sPro: true, fBoost: true },
    { name: 'Active Listing Limits', free: '0', bPremium: '0', basic: '1 Listing', sPro: 'Unlimited Listings', fBoost: '1 Listing' },
    { name: 'Homepage Boost Highlight', free: false, bPremium: false, basic: false, sPro: '2 per month', fBoost: 'Pinned Banner' },
    { name: 'Verified Badge Priority', free: false, bPremium: false, basic: 'Standard', sPro: 'Fast Queue (<12h)', fBoost: 'Standard' },
    { name: 'Seller Analytics Board', free: false, bPremium: false, basic: false, sPro: true, fBoost: 'Impression Report' },
    { name: 'Direct Deal Formatting Notes', free: false, bPremium: false, basic: true, sPro: true, fBoost: true }
  ];

  const faqs = [
    {
      q: "Does the platform process buyer-seller payments?",
      a: "No. LGS Marketplace is strictly an open listing directory. All billing transfers and digital asset migrations are settled privately and directly between the buyer and the seller. The platform does not take commissions, hold transaction escrow, or charge transaction percentage fees."
    },
    {
      q: "What do listing fees and subscriptions cover?",
      a: "Listing fees, Featured Boosts, and memberships support LGS's catalog maintenance services, automated asset telemetry analytics, original owner identity reviews, and customer support. They represent flat-fee SaaS charges entirely independent of peer transactions."
    },
    {
      q: "How does a Featured Boost increase listing visibility?",
      a: "A Featured Boost pins your listing near the top of filtered searches and rotates it into our homepage showcase sections. On average, boosted listings receive twice the inquiry engagement compared to standard posts."
    },
    {
      q: "What benefits does Seller Pro provide?",
      a: "Seller Pro is built for power brokers. It allows unlimited active listings, includes two complimentary Featured Boost credits every month, grants a 'Pro Seller' indicator on listings, provides detailed metrics on listing impressions, and routes all ownership reviews through an accelerated priority queue."
    },
    {
      q: "Can buyers contact sellers directly without premium privileges?",
      a: "Yes! Free Buyers can submit up to 3 direct inquiries monthly. To maintain message security and discourage robotic spam scraping, higher inquiry volumes or detailed analytical audience reports require a Buyer Premium membership."
    },
    {
      q: "Are peer-to-peer digital transactions guaranteed by the platform?",
      a: "No. Because LGS operates outside buyer-seller transfers, we cannot enforce private contracts or guarantee payouts. We strongly encourage buyers to review channel vintages, audit audience interactions, verify ownership status, and coordinate secure wire processing or legal protections privately."
    }
  ];

  return (
    <div className="space-y-12 max-w-7xl mx-auto pb-10 px-1 font-sans">
      
      {/* Premium page hero */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <h1 className="text-3xl font-bold font-sans text-slate-900 tracking-tight leading-snug">
          Simple Flat SaaS Billing Structure
        </h1>
        <p className="text-sm text-slate-500 leading-relaxed font-sans max-w-2xl mx-auto">
          We do not charge percent-based escrow cuts or sales commission fees. Choose a listing package or subscribe to seller memberships to amplify exposure, verify metadata, and discover accounts.
        </p>
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 border border-slate-200 rounded-full text-[11px] text-slate-650 font-medium font-sans">
          <ShieldCheck className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
          <span>No Payment Holding &bull; Direct Buyer-Seller Peer Arrangements</span>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {tiers.map((tier) => (
          <div
            key={tier.id}
            className={`bg-white border rounded-2xl p-5 shadow-3xs hover:shadow-2xs transition-all duration-150 flex flex-col justify-between space-y-5 relative ${
              tier.popular 
                ? 'border-indigo-600 ring-2 ring-indigo-50/50' 
                : 'border-slate-200 hover:border-slate-300'
            }`}
          >
            {tier.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[9px] font-bold uppercase py-0.5 px-3 rounded-full font-sans tracking-wider border border-white">
                Most Popular
              </span>
            )}

            <div className="space-y-3.5">
              <div className="flex justify-between items-center pb-2 border-b border-slate-50">
                <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 shrink-0">
                  {tier.icon}
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-slate-800 tracking-tight">{tier.price}</span>
                  <span className="block text-[9px] font-mono text-slate-400 font-bold uppercase tracking-wider">{tier.period}</span>
                </div>
              </div>

              <div className="space-y-1">
                <h3 className="text-sm font-bold text-slate-900">{tier.name}</h3>
                <p className="text-[11px] text-slate-400 font-normal leading-relaxed">{tier.target}</p>
              </div>

              <p className="text-xs text-slate-600 leading-normal font-sans border-t border-slate-50 pt-2 pb-1 font-medium italic">
                “{tier.tagline}”
              </p>

              <div className="pt-2">
                <ul className="space-y-2 text-xs text-slate-605">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex gap-2 items-start leading-tight">
                      <CheckCircle2 className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" />
                      <span className="text-[11px] font-normal text-slate-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              onClick={() => setSelectedPlan(tier.name)}
              className={`w-full py-2.5 text-xs font-bold rounded-xl transition-colors cursor-pointer text-center block ${
                tier.popular
                  ? 'bg-indigo-600 hover:bg-indigo-700 text-white border border-indigo-700 shadow-sm'
                  : 'bg-slate-900 hover:bg-slate-800 text-white border border-slate-900'
              }`}
            >
              {tier.ctaText}
            </button>
          </div>
        ))}
      </div>

      {/* Checkout Info Modal / Block */}
      {selectedPlan && (
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 md:p-6 text-slate-700 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 animate-fade-in">
          <div className="space-y-1 font-sans text-left">
            <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-indigo-700 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded">
              Stripe Billing Router
            </span>
            <h4 className="font-bold text-slate-900 text-sm">Review Billing Option: {selectedPlan}</h4>
            <p className="text-xs text-slate-500 max-w-xl leading-relaxed">
              This prototype acts as a functional front-end model for LGS team audits. Standard Stripe credit card checkout portals, billing telemetry reporting pipelines, and membership lifecycle webhooks will be fully connected in the subsequent backend integration phase.
            </p>
          </div>
          <div className="flex gap-2 shrink-0">
            <button
              onClick={() => {
                alert(`Direct link simulation: Stripe session token requested for LGS Flat SaaS: "${selectedPlan}". Demo parameters resolved.`);
                setSelectedPlan(null);
              }}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-lg text-xs cursor-pointer transition-colors"
            >
              Simulate Checkout
            </button>
            <button
              onClick={() => setSelectedPlan(null)}
              className="px-4 py-2 bg-white border border-slate-200 hover:bg-slate-50 text-slate-500 font-semibold rounded-lg text-xs cursor-pointer transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Feature Comparison Table */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-3xs space-y-4">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="text-base font-bold text-slate-900">Comprehensive Operations Comparison</h3>
          <p className="text-xs text-slate-500 mt-1">Cross-check the privileges unlocked across our various service levels.</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-650 border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest bg-slate-50/50">
                <th className="py-2.5 px-3">SaaS Service Detail</th>
                <th className="py-2.5 px-3 text-center">Free Buyer</th>
                <th className="py-2.5 px-3 text-center text-blue-700 font-extrabold">Buyer Premium</th>
                <th className="py-2.5 px-3 text-center">Basic Listing</th>
                <th className="py-2.5 px-3 text-center text-indigo-700 font-extrabold">Seller Pro</th>
                <th className="py-2.5 px-3 text-center">Featured Boost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-105 divide-slate-100">
              {comparisonFeatures.map((feat, i) => (
                <tr key={i} className="hover:bg-slate-50/40 transition-colors">
                  <td className="py-3 px-3 font-medium text-slate-850">{feat.name}</td>
                  <td className="py-3 px-3 text-center text-slate-600">
                    {typeof feat.free === 'boolean' ? (feat.free ? <Check className="h-4 w-4 text-emerald-500 mx-auto" /> : <Minus className="h-4 w-4 text-slate-300 mx-auto" />) : feat.free}
                  </td>
                  <td className="py-3 px-3 text-center bg-blue-50/20 text-slate-600 font-semibold">
                    {typeof feat.bPremium === 'boolean' ? (feat.bPremium ? <Check className="h-4 w-4 text-blue-600 mx-auto" /> : <Minus className="h-4 w-4 text-slate-300 mx-auto" />) : feat.bPremium}
                  </td>
                  <td className="py-3 px-3 text-center text-slate-600">
                    {typeof feat.basic === 'boolean' ? (feat.basic ? <Check className="h-4 w-4 text-emerald-500 mx-auto" /> : <Minus className="h-4 w-4 text-slate-300 mx-auto" />) : feat.basic}
                  </td>
                  <td className="py-3 px-3 text-center bg-indigo-50/20 text-slate-600 font-semibold">
                    {typeof feat.sPro === 'boolean' ? (feat.sPro ? <Check className="h-4 w-4 text-indigo-600 mx-auto" /> : <Minus className="h-4 w-4 text-slate-300 mx-auto" />) : feat.sPro}
                  </td>
                  <td className="py-3 px-3 text-center text-slate-600">
                    {typeof feat.fBoost === 'boolean' ? (feat.fBoost ? <Check className="h-4 w-4 text-emerald-500 mx-auto" /> : <Minus className="h-4 w-4 text-slate-300 mx-auto" />) : feat.fBoost}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Flat operational model billing explanation banner */}
      <div className="bg-slate-100 border border-slate-200 rounded-2xl p-6 flex flex-col md:flex-row items-start gap-4 font-sans text-left">
        <div className="bg-white p-3 rounded-xl border border-slate-200 shrink-0 text-slate-700">
          <ShieldAlert className="h-6 w-6 text-amber-600" />
        </div>
        <div className="space-y-1">
          <h4 className="font-bold text-slate-900 text-sm">Important Platform Revenue & Escrow Boundary Notice</h4>
          <p className="text-xs text-slate-600 leading-relaxed font-normal">
            LGS does not act as a payment proxy, escrow intermediary, or custodial vault between buyers and sellers. All platform packages are upfront flat service fees (boosts, memberships, formatting tools) processed securely via corporate Stripe accounts. Peer-to-peer discussions, funds transfers, and digital access migration details occur outside the platform's custody and remain the sole legal responsibility of the transacting users.
          </p>
        </div>
      </div>

      {/* Complete platform FAQ section */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-900 text-center flex items-center justify-center gap-1.5 font-sans">
          <HelpCircle className="h-5 w-5 text-indigo-600" /> Pricing & Platform Operations FAQ
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto text-left font-sans">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              onClick={() => setActiveFAQ(activeFAQ === index ? null : index)}
              className="bg-white border border-slate-200/80 rounded-xl p-4 cursor-pointer hover:border-slate-300 transition-colors shadow-3xs text-slate-755"
            >
              <h4 className="text-xs sm:text-sm font-bold text-slate-900 flex justify-between items-center gap-2">
                <span>{faq.q}</span>
                <span className="text-[10px] text-slate-400 font-mono font-bold shrink-0">
                  {activeFAQ === index ? '▲' : '▼'}
                </span>
              </h4>
              <p className={`text-xs text-slate-600 leading-relaxed font-normal mt-2 pt-2 border-t border-slate-50 transition-all ${
                activeFAQ === index ? 'block' : 'hidden'
              }`}>
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
