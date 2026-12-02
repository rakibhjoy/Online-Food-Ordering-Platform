import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, Tag, ArrowRight, ShoppingBag, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';
import { formatCurrency } from '../../utils/formatters';
import EmptyState from '../../components/common/EmptyState';

export default function CartPage() {
  const {
    items,
    updateQuantity,
    removeFromCart,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    calculateTotals,
  } = useCart();
  const { settings, coupons } = useStore();
  const { showToast } = useToast();

  const [codeInput, setCodeInput] = useState('');
  const { subtotal, discount, deliveryFee, tax, total } = calculateTotals('delivery');

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (!codeInput.trim()) return;
    const res = applyCoupon(codeInput);
    showToast(res.message, res.success ? 'success' : 'error');
    if (res.success) setCodeInput('');
  };

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <EmptyState
          icon={ShoppingBag}
          title="Your shopping cart is empty"
          description="Browse our wood-fired mains, artisan burgers, and Neapolitan pizzas to start an order."
          actionLabel="Explore Menu"
          actionTo="/menu"
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-serif text-4xl font-semibold text-ink-900">Your Shopping Cart</h1>
      <p className="mt-1 text-sm text-stone-600">
        Review your customized items and apply promo codes before checkout.
      </p>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Cart Items List */}
        <div className="space-y-4 lg:col-span-8">
          {items.map((item) => (
            <div
              key={item.key}
              className="card-surface flex flex-col gap-4 p-4 sm:flex-row sm:items-center"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-24 w-24 shrink-0 rounded-xl object-cover"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link
                      to={`/menu/${item.productId}`}
                      className="font-serif text-2xl font-semibold text-ink-900 hover:text-ember-600"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-0.5 text-xs text-stone-500">
                      Size: <span className="font-medium text-ink-800">{item.size}</span>
                      {item.toppings?.length > 0 && ` • Extras: ${item.toppings.join(', ')}`}
                    </p>
                    {item.notes && (
                      <p className="mt-1 text-xs italic text-amber-800">Note: “{item.notes}”</p>
                    )}
                  </div>
                  <button
                    onClick={() => removeFromCart(item.key)}
                    className="rounded-lg p-1.5 text-stone-400 hover:bg-rose-50 hover:text-rose-600"
                    aria-label="Remove item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="inline-flex items-center rounded-lg border border-stone-200 bg-cream-50">
                    <button
                      onClick={() => updateQuantity(item.key, item.quantity - 1)}
                      className="p-2 text-stone-600 hover:text-ink-900"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-9 text-center text-sm font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.key, item.quantity + 1)}
                      className="p-2 text-stone-600 hover:text-ink-900"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="text-right">
                    <p className="text-base font-bold text-ink-900">
                      {formatCurrency(item.unitPrice * item.quantity, settings.currencySymbol)}
                    </p>
                    <p className="text-[11px] text-stone-500">
                      {formatCurrency(item.unitPrice, settings.currencySymbol)} each
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Sidebar */}
        <div className="lg:col-span-4">
          <div className="card-surface sticky top-28 p-6">
            <h2 className="font-serif text-2xl font-semibold text-ink-900">Order Summary</h2>

            {/* Coupon Box */}
            <form onSubmit={handleApplyCoupon} className="mt-4">
              <label className="text-xs font-semibold text-stone-600">Promo / Coupon Code</label>
              <div className="mt-1.5 flex gap-2">
                <input
                  type="text"
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value)}
                  placeholder="e.g. HEARTH15"
                  className="input-field uppercase"
                />
                <button type="submit" className="btn-dark shrink-0 px-4">
                  Apply
                </button>
              </div>
              {appliedCoupon && (
                <div className="mt-2.5 flex items-center justify-between rounded-lg bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800 border border-emerald-200">
                  <span className="inline-flex items-center gap-1.5">
                    <Tag className="h-3.5 w-3.5" />
                    <strong>{appliedCoupon.code}</strong> applied
                  </span>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className="text-emerald-700 hover:text-emerald-950"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
              <div className="mt-2 flex flex-wrap gap-1.5">
                {coupons
                  .filter((c) => c.active)
                  .map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCodeInput(c.code)}
                      className="rounded border border-stone-200 bg-cream-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-stone-600 hover:border-ember-500 hover:text-ember-700"
                    >
                      {c.code}
                    </button>
                  ))}
              </div>
            </form>

            {/* Totals */}
            <div className="mt-6 space-y-2.5 border-t border-stone-200 pt-5 text-sm">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal, settings.currencySymbol)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between font-medium text-emerald-700">
                  <span>Discount ({appliedCoupon?.code})</span>
                  <span>-{formatCurrency(discount, settings.currencySymbol)}</span>
                </div>
              )}
              <div className="flex justify-between text-stone-600">
                <span>Delivery Fee</span>
                <span>
                  {deliveryFee === 0
                    ? 'Free'
                    : formatCurrency(deliveryFee, settings.currencySymbol)}
                </span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Tax ({settings.taxRate}%)</span>
                <span>{formatCurrency(tax, settings.currencySymbol)}</span>
              </div>
              <div className="flex justify-between border-t border-stone-200 pt-3 text-lg font-bold text-ink-900">
                <span>Total</span>
                <span>{formatCurrency(total, settings.currencySymbol)}</span>
              </div>
            </div>

            {subtotal < settings.minOrderAmount && (
              <p className="mt-3 rounded-lg bg-amber-50 p-2.5 text-xs text-amber-800">
                Minimum order amount is{' '}
                <strong>{formatCurrency(settings.minOrderAmount, settings.currencySymbol)}</strong>.
              </p>
            )}

            <Link
              to="/checkout"
              className={`btn-primary mt-6 w-full py-3.5 text-base ${
                subtotal < settings.minOrderAmount ? 'pointer-events-none opacity-50' : ''
              }`}
            >
              Proceed to Checkout <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

