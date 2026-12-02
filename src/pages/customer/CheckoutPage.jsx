import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import {
  Truck,
  Store,
  ShieldCheck,
  CreditCard,
  Wallet,
  Banknote,
  Info,
  CheckCircle2,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { formatCurrency } from '../../utils/formatters';

const PAYMENT_OPTIONS = [
  {
    id: 'cod',
    name: 'Cash on Delivery',
    desc: 'Pay in cash when your order arrives at your door.',
    icon: Banknote,
  },
  {
    id: 'bkash',
    name: 'bKash (Hosted Checkout Architecture)',
    desc: 'Simulated tokenized bKash redirect — no real money charged.',
    icon: Wallet,
  },
  {
    id: 'nagad',
    name: 'Nagad (Hosted Checkout Architecture)',
    desc: 'Simulated Nagad payment gateway session.',
    icon: Wallet,
  },
  {
    id: 'sslcommerz',
    name: 'SSLCommerz Gateway',
    desc: 'Simulated multi-bank SSLCommerz hosted checkout.',
    icon: ShieldCheck,
  },
  {
    id: 'card',
    name: 'Debit / Credit Card (Tokenized)',
    desc: 'PCI-safe tokenized session. Card details are never stored.',
    icon: CreditCard,
  },
];

export default function CheckoutPage() {
  const { items, appliedCoupon, calculateTotals, clearCart } = useCart();
  const { settings, createOrder } = useStore();
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [orderType, setOrderType] = useState('delivery');
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [submitting, setSubmitting] = useState(false);

  const defaultAddr = user?.addresses?.find((a) => a.isDefault) || user?.addresses?.[0];

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      customerName: user?.name || '',
      customerEmail: user?.email || '',
      customerPhone: user?.phone || '',
      deliveryAddress: defaultAddr
        ? `${defaultAddr.street}, ${defaultAddr.area}, ${defaultAddr.city}`
        : '',
      deliveryInstructions: defaultAddr?.notes || '',
    },
  });

  const { subtotal, discount, deliveryFee, tax, total } = calculateTotals(orderType);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="font-serif text-4xl font-semibold text-ink-900">Nothing to checkout</h1>
        <p className="mt-2 text-sm text-stone-600">Add delicious dishes to your cart first.</p>
        <Link to="/menu" className="btn-primary mt-6">
          Browse Menu
        </Link>
      </div>
    );
  }

  const onSubmit = (data) => {
    setSubmitting(true);
    setTimeout(() => {
      const paymentRef =
        paymentMethod === 'cod'
          ? 'COD-PENDING'
          : `DEMO-${paymentMethod.toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`;

      const created = createOrder({
        customerId: user?.id || null,
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone,
        orderType,
        paymentMethod,
        paymentStatus: paymentMethod === 'cod' ? 'pending' : 'paid',
        paymentRef,
        deliveryAddress:
          orderType === 'pickup' ? `Self Pickup — ${settings.address}` : data.deliveryAddress,
        deliveryInstructions: data.deliveryInstructions,
        items: items.map((i) => ({
          productId: i.productId,
          name: i.name,
          image: i.image,
          quantity: i.quantity,
          unitPrice: i.unitPrice,
          size: i.size,
          toppings: i.toppings,
          notes: i.notes,
        })),
        subtotal,
        discount,
        couponCode: appliedCoupon?.code || '',
        deliveryFee,
        tax,
        total,
      });

      clearCart();
      setSubmitting(false);
      showToast(`Order ${created.id} placed successfully!`);
      navigate(`/track-order?id=${created.id}`);
    }, 650);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-serif text-4xl font-semibold text-ink-900">Checkout</h1>
          <p className="mt-1 text-sm text-stone-600">
            Complete your delivery details and select a payment method.
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-medium text-amber-900">
          <Info className="h-4 w-4 shrink-0 text-amber-700" />
          Demo Mode: Simulated checkout — no real payment is processed.
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {/* 1. Fulfillment Method */}
          <div className="card-surface p-6">
            <h2 className="font-serif text-2xl font-semibold text-ink-900">
              1. Delivery or Pickup
            </h2>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setOrderType('delivery')}
                className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all ${
                  orderType === 'delivery'
                    ? 'border-ember-500 bg-ember-50/70 ring-2 ring-ember-500/15'
                    : 'border-stone-200 hover:bg-cream-50'
                }`}
              >
                <Truck className="h-5 w-5 text-ember-600" />
                <div>
                  <p className="text-sm font-semibold text-ink-900">Doorstep Delivery</p>
                  <p className="text-xs text-stone-500">25–35 mins</p>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setOrderType('pickup')}
                className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all ${
                  orderType === 'pickup'
                    ? 'border-ember-500 bg-ember-50/70 ring-2 ring-ember-500/15'
                    : 'border-stone-200 hover:bg-cream-50'
                }`}
              >
                <Store className="h-5 w-5 text-ember-600" />
                <div>
                  <p className="text-sm font-semibold text-ink-900">Self Pickup</p>
                  <p className="text-xs text-stone-500">Ready in 15–20 mins • Free</p>
                </div>
              </button>
            </div>
          </div>

          {/* 2. Customer & Address Details */}
          <div className="card-surface p-6">
            <h2 className="font-serif text-2xl font-semibold text-ink-900">
              2. Customer &amp; Address Information
            </h2>

            {orderType === 'delivery' && user?.addresses?.length > 0 && (
              <div className="mt-4">
                <p className="text-xs font-semibold text-stone-500">Saved Addresses:</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {user.addresses.map((addr) => (
                    <button
                      key={addr.id}
                      type="button"
                      onClick={() => {
                        setValue(
                          'deliveryAddress',
                          `${addr.street}, ${addr.area}, ${addr.city}`
                        );
                        setValue('deliveryInstructions', addr.notes || '');
                      }}
                      className="rounded-lg border border-stone-200 bg-cream-50 px-3 py-1.5 text-xs font-medium text-ink-800 hover:border-ember-500"
                    >
                      {addr.label}: {addr.area}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-stone-700">Full Name *</label>
                <input
                  {...register('customerName', { required: 'Full name is required' })}
                  className="input-field mt-1"
                  placeholder="Amina Rahman"
                />
                {errors.customerName && (
                  <p className="mt-1 text-xs text-rose-600">{errors.customerName.message}</p>
                )}
              </div>

              <div>
                <label className="text-xs font-semibold text-stone-700">Phone Number *</label>
                <input
                  {...register('customerPhone', { required: 'Phone number is required' })}
                  className="input-field mt-1"
                  placeholder="+880 17XX-XXXXXX"
                />
                {errors.customerPhone && (
                  <p className="mt-1 text-xs text-rose-600">{errors.customerPhone.message}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-stone-700">Email Address *</label>
                <input
                  type="email"
                  {...register('customerEmail', { required: 'Email is required' })}
                  className="input-field mt-1"
                  placeholder="you@example.com"
                />
                {errors.customerEmail && (
                  <p className="mt-1 text-xs text-rose-600">{errors.customerEmail.message}</p>
                )}
              </div>

              {orderType === 'delivery' ? (
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-stone-700">Delivery Address *</label>
                  <input
                    {...register('deliveryAddress', {
                      required: orderType === 'delivery' ? 'Delivery address is required' : false,
                    })}
                    className="input-field mt-1"
                    placeholder="House, Road, Area, City"
                  />
                  {errors.deliveryAddress && (
                    <p className="mt-1 text-xs text-rose-600">{errors.deliveryAddress.message}</p>
                  )}
                </div>
              ) : (
                <div className="sm:col-span-2 rounded-xl bg-cream-100 p-4 text-sm text-ink-800">
                  <p className="font-semibold">Pickup Location:</p>
                  <p className="text-stone-600">{settings.address}</p>
                </div>
              )}

              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-stone-700">
                  Delivery / Pickup Instructions
                </label>
                <textarea
                  rows={2}
                  {...register('deliveryInstructions')}
                  className="input-field mt-1"
                  placeholder="Gate code, drop-off preference, cutlery request..."
                />
              </div>
            </div>
          </div>

          {/* 3. Payment Method */}
          <div className="card-surface p-6">
            <h2 className="font-serif text-2xl font-semibold text-ink-900">3. Payment Method</h2>
            <p className="mt-1 text-xs text-stone-500">
              All online gateways use tokenized hosted sessions. Card numbers are never stored.
            </p>
            <div className="mt-4 space-y-2.5">
              {PAYMENT_OPTIONS.map((opt) => {
                const Icon = opt.icon;
                const active = paymentMethod === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentMethod(opt.id)}
                    className={`flex w-full items-center gap-3.5 rounded-xl border p-4 text-left transition-all ${
                      active
                        ? 'border-ember-500 bg-ember-50/60 ring-2 ring-ember-500/15'
                        : 'border-stone-200 bg-white hover:bg-cream-50'
                    }`}
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                        active ? 'bg-ember-500 text-white' : 'bg-cream-200 text-ink-700'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-ink-900">{opt.name}</p>
                      <p className="text-xs text-stone-500">{opt.desc}</p>
                    </div>
                    {active && <CheckCircle2 className="h-5 w-5 shrink-0 text-ember-600" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Order Summary */}
        <div className="lg:col-span-5">
          <div className="card-surface sticky top-28 p-6">
            <h2 className="font-serif text-2xl font-semibold text-ink-900">Order Summary</h2>
            <div className="mt-4 max-h-72 space-y-3 overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.key} className="flex items-center justify-between gap-3 text-sm">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-cream-200 text-xs font-bold text-ink-900">
                      {item.quantity}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-medium text-ink-900">{item.name}</p>
                      <p className="truncate text-[11px] text-stone-500">{item.size}</p>
                    </div>
                  </div>
                  <span className="shrink-0 font-semibold text-ink-900">
                    {formatCurrency(item.unitPrice * item.quantity, settings.currencySymbol)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-2 border-t border-stone-200 pt-4 text-sm">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal, settings.currencySymbol)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Discount ({appliedCoupon?.code})</span>
                  <span>-{formatCurrency(discount, settings.currencySymbol)}</span>
                </div>
              )}
              <div className="flex justify-between text-stone-600">
                <span>{orderType === 'pickup' ? 'Pickup Fee' : 'Delivery Fee'}</span>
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
              <div className="flex justify-between border-t border-stone-200 pt-3 text-xl font-bold text-ink-900">
                <span>Total Due</span>
                <span>{formatCurrency(total, settings.currencySymbol)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary mt-6 w-full py-3.5 text-base"
            >
              {submitting
                ? 'Submitting Demo Order...'
                : `Place Order • ${formatCurrency(total, settings.currencySymbol)}`}
            </button>
            <p className="mt-3 text-center text-[11px] text-stone-500">
              Your order will appear immediately in Admin, Kitchen Display (KDS), and Live Tracking.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}

