import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'How long does doorstep delivery take?',
    a: 'Standard delivery within our primary zone takes 25–35 minutes. You can follow every stage live on our Order Tracking page from kitchen prep to rider handoff.',
  },
  {
    q: 'Which payment methods are supported?',
    a: 'We support Cash on Delivery alongside hosted gateway architectures for bKash, Nagad, SSLCommerz, and tokenized debit/credit card payments. We never store raw card details.',
  },
  {
    q: 'Can I customize ingredients or note food allergies?',
    a: 'Yes! On every Dish Details page you can choose portion sizes, add extra toppings, and enter special instructions for allergies or steak doneness.',
  },
  {
    q: 'How do loyalty points work?',
    a: 'Registered customers automatically earn 10 points for every $1 spent on online orders. Points accumulate toward Silver Ember and Gold Hearth perks.',
  },
  {
    q: 'How far in advance should I reserve a table?',
    a: 'For weekday dining, 2–4 hours ahead is usually plenty. For Friday–Sunday evenings or groups of 6+, we recommend booking 24–48 hours in advance.',
  },
];

export default function FaqPage() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-ember-600">Help Center</p>
        <h1 className="mt-1 font-serif text-5xl font-semibold text-ink-900">
          Frequently Asked Questions
        </h1>
      </div>

      <div className="mt-10 space-y-3">
        {FAQS.map((item, idx) => {
          const open = openIdx === idx;
          return (
            <div key={idx} className="card-surface overflow-hidden">
              <button
                onClick={() => setOpenIdx(open ? -1 : idx)}
                className="flex w-full items-center justify-between px-6 py-4 text-left"
              >
                <span className="font-serif text-xl font-semibold text-ink-900">{item.q}</span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-stone-400 transition-transform ${
                    open ? 'rotate-180 text-ember-600' : ''
                  }`}
                />
              </button>
              {open && (
                <div className="border-t border-stone-100 px-6 py-4 text-sm leading-relaxed text-stone-600">
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

