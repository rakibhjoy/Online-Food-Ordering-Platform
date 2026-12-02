import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Search,
  CheckCircle2,
  Clock,
  MapPin,
  ChefHat,
  Truck,
  PackageCheck,
  Receipt,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import {
  ORDER_STATUS_FLOW,
  ORDER_STATUS_BADGES,
  PAYMENT_METHOD_LABELS,
  formatCurrency,
  formatDateTime,
} from '../../utils/formatters';

export default function OrderTrackingPage() {
  const { orders, settings } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialId = searchParams.get('id') || orders[0]?.id || '';
  const [query, setQuery] = useState(initialId);
  const [activeOrderId, setActiveOrderId] = useState(initialId);

  useEffect(() => {
    const paramId = searchParams.get('id');
    if (paramId) {
      setQuery(paramId);
      setActiveOrderId(paramId);
    }
  }, [searchParams]);

  const order = orders.find((o) => o.id.toLowerCase() === activeOrderId.trim().toLowerCase());

  const handleSearch = (e) => {
    e.preventDefault();
    setActiveOrderId(query.trim());
    setSearchParams(query.trim() ? { id: query.trim() } : {});
  };

  const currentStepIdx = order
    ? ORDER_STATUS_FLOW.findIndex((step) => step.key === order.status)
    : -1;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-ember-600">
          Real-Time Kitchen &amp; Rider Sync
        </p>
        <h1 className="mt-1 font-serif text-4xl font-semibold text-ink-900 sm:text-5xl">
          Track Your Order
        </h1>
        <p className="mt-2 text-sm text-stone-600">
          Enter your unique Order ID (e.g. <span className="font-mono">{orders[0]?.id}</span>) to
          see live updates from our kitchen and delivery riders.
        </p>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="mx-auto mt-7 flex max-w-xl gap-2">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Enter Order ID (e.g. SH-261202-4812)"
            className="input-field pl-10 font-mono"
          />
        </div>
        <button type="submit" className="btn-primary px-6">
          Track
        </button>
      </form>

      {/* Quick Select Recent Demo Orders */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <span className="text-xs text-stone-500">Recent orders:</span>
        {orders.slice(0, 4).map((o) => (
          <button
            key={o.id}
            onClick={() => {
              setQuery(o.id);
              setActiveOrderId(o.id);
              setSearchParams({ id: o.id });
            }}
            className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
              activeOrderId === o.id
                ? 'border-ember-500 bg-ember-50 text-ember-700 font-semibold'
                : 'border-stone-200 bg-white text-stone-600 hover:border-stone-400'
            }`}
          >
            {o.id}
          </button>
        ))}
      </div>

      {!order ? (
        <div className="mt-10 card-surface p-10 text-center">
          <p className="font-serif text-2xl font-semibold text-ink-900">Order not found</p>
          <p className="mt-2 text-sm text-stone-600">
            Double-check your Order ID or place a new order from our menu.
          </p>
          <Link to="/menu" className="btn-primary mt-5">
            Order Now
          </Link>
        </div>
      ) : (
        <div className="mt-10 space-y-6">
          {/* Status Banner */}
          <div className="card-surface p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-stone-200 pb-6 sm:flex-row sm:items-center">
              <div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xl font-bold text-ink-900">{order.id}</span>
                  <span
                    className={`rounded-full border px-3 py-0.5 text-xs font-semibold capitalize ${
                      ORDER_STATUS_BADGES[order.status] || 'bg-stone-100 text-stone-700'
                    }`}
                  >
                    {order.status.replace(/_/g, ' ')}
                  </span>
                </div>
                <p className="mt-1 text-xs text-stone-500">
                  Placed {formatDateTime(order.createdAt)} • Last updated{' '}
                  {formatDateTime(order.updatedAt)}
                </p>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs text-stone-500">Total Amount</p>
                <p className="text-2xl font-bold text-ink-900">
                  {formatCurrency(order.total, settings.currencySymbol)}
                </p>
              </div>
            </div>

            {/* 6-Step Timeline */}
            {['cancelled', 'refunded'].includes(order.status) ? (
              <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
                This order has been marked as <strong className="capitalize">{order.status}</strong>.
                Contact support at {settings.phone} if you need assistance.
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
                {ORDER_STATUS_FLOW.map((step, idx) => {
                  const completed = idx <= currentStepIdx;
                  const isCurrent = idx === currentStepIdx;
                  return (
                    <div
                      key={step.key}
                      className={`relative rounded-xl border p-4 transition-all ${
                        isCurrent
                          ? 'border-ember-500 bg-ember-50/70 ring-2 ring-ember-500/15'
                          : completed
                          ? 'border-emerald-200 bg-emerald-50/50'
                          : 'border-stone-200 bg-cream-50/60 opacity-65'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                            completed
                              ? 'bg-emerald-600 text-white'
                              : 'bg-stone-200 text-stone-500'
                          }`}
                        >
                          {completed ? <CheckCircle2 className="h-4 w-4" /> : idx + 1}
                        </span>
                        {isCurrent && (
                          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-ember-500" />
                        )}
                      </div>
                      <p className="mt-3 text-sm font-semibold text-ink-900">{step.label}</p>
                      <p className="mt-1 text-[11px] leading-snug text-stone-500">
                        {step.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Order Details & Rider Info */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="card-surface p-6 md:col-span-7">
              <h3 className="flex items-center gap-2 font-serif text-2xl font-semibold text-ink-900">
                <Receipt className="h-5 w-5 text-ember-600" /> Order Items
              </h3>
              <div className="mt-4 divide-y divide-stone-100">
                {order.items.map((item, i) => (
                  <div key={i} className="flex items-center justify-between py-3 text-sm">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-12 w-12 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-semibold text-ink-900">
                          {item.quantity} × {item.name}
                        </p>
                        <p className="text-xs text-stone-500">
                          {item.size}
                          {item.toppings?.length > 0 && ` • +${item.toppings.join(', ')}`}
                        </p>
                      </div>
                    </div>
                    <span className="font-semibold text-ink-900">
                      {formatCurrency(item.unitPrice * item.quantity, settings.currencySymbol)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card-surface space-y-4 p-6 md:col-span-5 text-sm">
              <h3 className="font-serif text-2xl font-semibold text-ink-900">Delivery Info</h3>
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ember-600" />
                <div>
                  <p className="text-xs text-stone-500">
                    {order.orderType === 'pickup' ? 'Pickup Location' : 'Delivery Address'}
                  </p>
                  <p className="font-medium text-ink-900">{order.deliveryAddress}</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-ember-600" />
                <div>
                  <p className="text-xs text-stone-500">Assigned Rider</p>
                  <p className="font-medium text-ink-900">
                    {order.orderType === 'pickup'
                      ? 'Self Pickup'
                      : order.riderName || 'Assigning nearest rider...'}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <PackageCheck className="mt-0.5 h-4 w-4 shrink-0 text-ember-600" />
                <div>
                  <p className="text-xs text-stone-500">Payment</p>
                  <p className="font-medium text-ink-900">
                    {PAYMENT_METHOD_LABELS[order.paymentMethod] || order.paymentMethod} (
                    <span className="capitalize">{order.paymentStatus}</span>)
                  </p>
                  <p className="font-mono text-[11px] text-stone-400">Ref: {order.paymentRef}</p>
                </div>
              </div>
              <div className="rounded-xl bg-cream-100 p-3 text-xs text-stone-600">
                <ChefHat className="mb-1 inline h-4 w-4 text-ember-600 mr-1" />
                Tip: Open the <strong>Kitchen Display</strong> or <strong>Admin Orders</strong> to
                advance this order’s status and watch this tracker update live.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

