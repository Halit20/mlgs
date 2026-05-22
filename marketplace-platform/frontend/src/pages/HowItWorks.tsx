import { CheckSquare, UserPlus, FileSignature, Sparkles } from 'lucide-react';

export default function HowItWorks({ onNavigate }: { onNavigate: (page: string) => void }) {
  const buyerSteps = [
    { title: '1. Explore Catalog', text: 'Browse channels, filter by platform and audience size, inspect premium badges.' },
    { title: '2. Contact Seller', text: 'Submit Inquiry with proposed metrics requests directly to listing authors.' },
    { title: '3. Form Private Transaction', text: 'Build Direct Deal templates with the seller and verify creation credentials.' }
  ];

  const sellerSteps = [
    { title: '1. Create Asset Listing', text: 'Post social pages, course packages, or digital books to the community index.' },
    { title: '2. Enable Verified Badging', text: 'Validate account ownership to secure the Reviewed Listing stamp.' },
    { title: '3. Collect Payouts', text: 'Accept wire transfers from vetted digital asset buyers privately.' }
  ];

  return (
    <div className="space-y-12 max-w-4xl mx-auto">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Peer-to-Peer Operations Map</h1>
        <p className="text-sm text-slate-500 max-w-2xl mx-auto leading-relaxed">
          Learn how the LGS Internal Marketplace streamlines social page acquisition and listing boosting under completely direct private transitions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Buyer column */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
          <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">The Buyer Journey</h3>
          <div className="space-y-4">
            {buyerSteps.map((step, idx) => (
              <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-1.5">
                <p className="font-bold text-xs text-indigo-700 font-mono">{step.title}</p>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">{step.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Seller column */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
          <h3 className="text-lg font-bold text-slate-2002 bg-slate-900 text-white p-3 rounded-xl shadow-xs">The Seller Protocol</h3>
          <div className="space-y-4">
            {sellerSteps.map((step, idx) => (
              <div key={idx} className="p-4 bg-slate-50 rounded-xl border border-slate-100 space-y-1.5">
                <p className="font-bold text-xs text-indigo-700 font-mono">{step.title}</p>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Warning/FAQ */}
      <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-5 text-xs text-slate-700 space-y-2 leading-relaxed">
        <p className="font-bold text-amber-800">Is Payment Holding or Payout Processing Provided?</p>
        <p>
          No, payment holding and billing transfers between buyers and sellers are completely excluded. To enjoy 100% commissions relief, users are expected to verify reputations, coordinate private transactions, and execute direct wire routing independently. LGS only charges SaaS listing boosts and premium memberships.
        </p>
      </div>
    </div>
  );
}
