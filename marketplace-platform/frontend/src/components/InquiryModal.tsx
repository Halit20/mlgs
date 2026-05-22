import React, { useState } from 'react';
import Modal from './ui/Modal';
import Button from './ui/Button';
import { Mail, CheckCircle, ShieldAlert, AlertTriangle } from 'lucide-react';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  listingTitle: string;
  price: number;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  onClose,
  listingTitle,
  price,
}) => {
  const [message, setMessage] = useState('');
  const [proposedOffer, setProposedOffer] = useState('');
  const [intent, setIntent] = useState('Request more details');
  const [acceptedSafety, setAcceptedSafety] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleReset = () => {
    setMessage('');
    setProposedOffer('');
    setIntent('Request more details');
    setAcceptedSafety(false);
    setIsSuccess(false);
    setError('');
  };

  const handleClose = () => {
    handleReset();
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!message.trim()) {
      setError('Please provide a message containing your inquiry.');
      return;
    }

    if (!acceptedSafety) {
      setError('You must read and check the safety agreement before proceeding.');
      return;
    }

    setIsSubmitting(true);
    // Simulate API delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1000);
  };

  const footer = isSuccess ? (
    <Button variant="primary" onClick={handleClose} fullWidth>
      Close & View Message Center
    </Button>
  ) : (
    <div className="flex w-full gap-3">
      <Button variant="secondary" onClick={handleClose} className="flex-1">
        Cancel
      </Button>
      <Button
        variant="primary"
        onClick={handleSubmit}
        isLoading={isSubmitting}
        className="flex-1"
        icon={<Mail className="h-4 w-4" />}
      >
        Submit Inquiry
      </Button>
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={isSuccess ? "Inquiry Transmitted" : "Submit Inquiry to Seller"}
      footer={footer}
      size="md"
    >
      {isSuccess ? (
        <div className="text-center py-6 space-y-4">
          <div className="mx-auto h-16 w-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center border border-emerald-100">
            <CheckCircle className="h-10 w-10 animate-bounce" />
          </div>
          <div className="space-y-2">
            <h4 className="text-lg font-bold text-slate-900">Your inquiry has been sent!</h4>
            <p className="text-slate-500 max-w-sm mx-auto">
              We have dispatched your direct inquiry details to the seller. You can safely continue the private discussion in the **Seller Dashboard Messages**.
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <span className="text-xs font-mono uppercase tracking-wider text-slate-400">Context Listing</span>
            <div className="mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-800 font-semibold text-sm">
              {listingTitle}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="intent-select" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                Inquiry Intent
              </label>
              <select
                id="intent-select"
                value={intent}
                onChange={(e) => setIntent(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 text-sm focus:outline-hidden focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
              >
                <option value="Request more details">Request more details</option>
                <option value="Ask about transfer process">Ask about transfer process</option>
                <option value="Submit offer for private discussion">Submit offer for private discussion</option>
                <option value="Ask for proof/details">Ask for proof/details</option>
              </select>
            </div>

            <div>
              <label htmlFor="offer-input" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5 flex justify-between">
                <span>Proposed Offer <span className="text-slate-400 font-normal">(Optional)</span></span>
                <span className="text-blue-600 font-normal">Pricing: ${price.toLocaleString()}</span>
              </label>
              <div className="relative rounded-lg shadow-2xs">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <span className="text-slate-400 text-sm">$</span>
                </div>
                <input
                  id="offer-input"
                  type="number"
                  placeholder={price.toString()}
                  value={proposedOffer}
                  onChange={(e) => setProposedOffer(e.target.value)}
                  className="w-full pl-7 pr-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 text-sm focus:outline-hidden focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          <div>
            <label htmlFor="message-textarea" className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
              Your Message <span className="text-rose-500">*</span>
            </label>
            <textarea
              id="message-textarea"
              rows={4}
              required
              placeholder="Hi, I am interested in this listing. Can you please specify whether original creation credentials are ready for private delivery..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg text-slate-700 text-sm focus:outline-hidden focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none font-sans"
            />
          </div>

          {/* Safety Notice Panel */}
          <div className="p-3.5 bg-amber-50/70 border border-amber-200 rounded-xl space-y-2">
            <div className="flex gap-2 items-start text-amber-800">
              <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5 text-amber-600" />
              <div className="text-[12px] font-medium leading-tight">
                Marketplace Disclaimer Notice
              </div>
            </div>
            <p className="text-[11px] text-slate-600 leading-normal pl-6">
              This platform operates solely as a matching list system. We support **No Payment Holding, and carry No Buyer-Seller Payment Processing or safe purchase guarantees**. Both buyers and sellers are solely and individually responsible for conducting their own vetting and proceeding with direct wire, digital transfer, or private discussions outside this platform.
            </p>
          </div>

          {/* Accept Safety Agreement */}
          <div className="flex items-start gap-2.5">
            <input
              id="safety-checkbox"
              type="checkbox"
              required
              checked={acceptedSafety}
              onChange={(e) => setAcceptedSafety(e.target.checked)}
              className="mt-1 h-4 w-4 rounded-sm border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
            />
            <label htmlFor="safety-checkbox" className="text-xs text-slate-600 leading-relaxed font-medium select-none cursor-pointer">
              I explicitly understand and agree that this platform does not provide payment holding, active buyer-seller payment processing, verification guarantees, or transaction holding.
            </label>
          </div>

          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-lg text-xs font-semibold flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              {error}
            </div>
          )}
        </form>
      )}
    </Modal>
  );
};

export default InquiryModal;
