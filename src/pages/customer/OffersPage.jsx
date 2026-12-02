import React from 'react';
import { Tag, Copy, Sparkles } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';
import FoodCard from '../../components/common/FoodCard';

export default function OffersPage() {
  const { coupons, products, settings } = useStore();
  const { showToast } = useToast();

  const activeCoupons = coupons.filter((c) => c.active);
  const specialProducts = products.filter((p) => p.specialOffer);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-ember-700">
          <Sparkles className="h-3.5 w-3.5" /> Exclusive Promotions
        </span>
        <h1 className="mt-3 font-serif text-5xl font-semibold text-ink-900">
          Special Offers &amp; Coupons
        </h1>
        <p className="mt-2 text-sm text-stone-600">
          Copy any active code below and apply it in your cart for instant savings.
        </p>
      </div>

      {/* Coupons Grid */}
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {activeCoupons.map((coupon) => (
          <div
            key={coupon.id}
            className="card-surface flex flex-col justify-between border-l-4 border-l-ember-500 p-6"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ember-600">
                  <Tag className="h-3.5 w-3.5" />
                  {coupon.type === 'percentage'
                    ? `${coupon.value}% OFF`
                    : `${settings.currencySymbol}${coupon.value} OFF`}
                </span>
                <span className="text-[11px] text-stone-400">Valid till {coupon.expiresAt}</span>
              </div>
              <p className="mt-3 font-mono text-2xl font-bold tracking-wider text-ink-900">
                {coupon.code}
              </p>
              <p className="mt-1 text-sm text-stone-600">{coupon.description}</p>
              <p className="mt-2 text-xs text-stone-400">
                Min. order: {settings.currencySymbol}
                {coupon.minOrder}
              </p>
            </div>

            <button
              onClick={() => {
                navigator.clipboard?.writeText(coupon.code);
                showToast(`Coupon ${coupon.code} copied to clipboard!`);
              }}
              className="btn-secondary mt-5 w-full"
            >
              <Copy className="h-4 w-4" /> Copy Code
            </button>
          </div>
        ))}
      </div>

      {/* Today's Specials */}
      <div className="mt-16">
        <h2 className="font-serif text-3xl font-semibold text-ink-900">Today’s Special Dishes</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {specialProducts.map((product) => (
            <FoodCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

