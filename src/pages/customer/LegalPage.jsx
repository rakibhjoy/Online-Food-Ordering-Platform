import React from 'react';
import { useStore } from '../../context/StoreContext';

export default function LegalPage({ type = 'privacy' }) {
  const { settings } = useStore();
  const isPrivacy = type === 'privacy';

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="card-surface p-8 sm:p-10 space-y-5">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-ember-600">Legal</p>
        <h1 className="font-serif text-4xl font-semibold text-ink-900">
          {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        </h1>
        <p className="text-xs text-stone-400">Last updated: December 2026</p>

        {isPrivacy ? (
          <div className="space-y-4 text-sm leading-relaxed text-stone-600">
            <p>
              {settings.restaurantName} respects your privacy. Information collected during online
              ordering or table reservation (name, phone number, email, and delivery address) is
              used strictly to fulfill your orders and improve hospitality.
            </p>
            <h2 className="font-serif text-2xl font-semibold text-ink-900">Payment Security</h2>
            <p>
              We never store credit card numbers, CVVs, or mobile wallet PINs. All online payment
              integrations (bKash, Nagad, SSLCommerz, and Card payments) are architected around
              tokenized hosted payment gateways.
            </p>
            <h2 className="font-serif text-2xl font-semibold text-ink-900">Contact</h2>
            <p>
              For data access or deletion requests, email us at {settings.email} or call{' '}
              {settings.phone}.
            </p>
          </div>
        ) : (
          <div className="space-y-4 text-sm leading-relaxed text-stone-600">
            <p>
              By placing an order or reserving a table through {settings.restaurantName}, you agree
              to provide accurate contact and delivery information.
            </p>
            <h2 className="font-serif text-2xl font-semibold text-ink-900">
              Orders, Cancellations &amp; Refunds
            </h2>
            <p>
              Orders may be modified or cancelled prior to kitchen preparation. Refunds for
              eligible issues are processed by our management team and reflected on your order
              record.
            </p>
            <h2 className="font-serif text-2xl font-semibold text-ink-900">Demo Notice</h2>
            <p>
              This frontend application runs with simulated demo checkout and local state
              persistence until connected to your production Node.js/Express/MySQL backend.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

