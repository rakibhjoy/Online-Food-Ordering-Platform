import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ChefHat,
  Clock,
  CheckCircle2,
  Flame,
  Store,
  LayoutDashboard,
  Truck,
  AlertCircle,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';

function ElapsedTimer({ since }) {
  const [mins, setMins] = useState(() =>
    Math.max(0, Math.floor((Date.now() - new Date(since).getTime()) / 60000))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setMins(Math.max(0, Math.floor((Date.now() - new Date(since).getTime()) / 60000)));
    }, 15000);
    return () => clearInterval(interval);
  }, [since]);

  const color =
    mins >= 25
      ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
      : mins >= 15
      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
      : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';

  return (
    <span className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 font-mono text-xs font-bold ${color}`}>
      <Clock className="h-3.5 w-3.5" /> {mins}m
    </span>
  );
}

export default function KitchenDisplayPage() {
  const { orders, settings, updateOrderStatus } = useStore();
  const { showToast } = useToast();
  const [showCompleted, setShowCompleted] = useState(false);

  const incoming = orders.filter((o) => ['placed', 'confirmed'].includes(o.status));
  const preparing = orders.filter((o) => o.status === 'preparing');
  const ready = orders.filter((o) => o.status === 'ready');
  const completed = orders.filter((o) => ['out_for_delivery', 'delivered'].includes(o.status));

  const renderTicket = (order, actionLabel, nextStatus, accentBorder) => (
    <div
      key={order.id}
      className={`rounded-2xl border-2 bg-stone-900 p-5 shadow-xl ${accentBorder}`}
    >
      <div className="flex items-start justify-between gap-2 border-b border-stone-800 pb-3">
        <div>
          <p className="font-mono text-lg font-bold text-white">{order.id}</p>
          <p className="text-xs text-stone-400">
            {order.customerName} •{' '}
            <span className="uppercase font-semibold text-amber-300">{order.orderType}</span>
          </p>
        </div>
        <ElapsedTimer since={order.createdAt} />
      </div>

      <div className="mt-4 space-y-3">
        {order.items.map((item, idx) => (
          <div key={idx} className="rounded-xl bg-stone-800/80 p-3">
            <div className="flex items-start gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-ember-500 font-mono text-sm font-bold text-white">
                {item.quantity}
              </span>
              <div className="flex-1">
                <p className="text-base font-bold leading-snug text-white">{item.name}</p>
                <p className="text-xs text-stone-400">
                  {item.size}
                  {item.toppings?.length > 0 && ` • +${item.toppings.join(', ')}`}
                </p>
                {item.notes && (
                  <p className="mt-1.5 flex items-center gap-1 rounded-md bg-amber-500/20 px-2 py-1 text-xs font-semibold text-amber-300">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" /> {item.notes}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {order.deliveryInstructions && (
        <p className="mt-3 text-xs italic text-stone-400">
          Order note: “{order.deliveryInstructions}”
        </p>
      )}

      {actionLabel && (
        <button
          onClick={() => {
            updateOrderStatus(order.id, nextStatus);
            showToast(`Kitchen updated ${order.id} -> ${nextStatus.replace(/_/g, ' ')}`);
          }}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-ember-500 py-3 text-sm font-bold text-white transition-colors hover:bg-ember-600"
        >
          <CheckCircle2 className="h-4 w-4" /> {actionLabel}
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      {/* KDS Top Bar */}
      <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-4 border-b border-stone-800 bg-stone-900/95 px-6 py-4 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ember-500 text-white">
            <ChefHat className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-serif text-2xl font-bold leading-none text-white">
              Kitchen Display System (KDS)
            </h1>
            <p className="text-xs text-stone-400">{settings.restaurantName} • Live Prep Queue</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => setShowCompleted((v) => !v)}
            className={`rounded-lg border px-3.5 py-2 text-xs font-semibold ${
              showCompleted
                ? 'border-amber-400 bg-amber-400/15 text-amber-300'
                : 'border-stone-700 bg-stone-800 text-stone-300 hover:text-white'
            }`}
          >
            {showCompleted ? 'Show Active Queue' : `Completed (${completed.length})`}
          </button>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-700 bg-stone-800 px-3 py-2 text-xs font-semibold text-stone-200 hover:bg-stone-700"
          >
            <LayoutDashboard className="h-3.5 w-3.5" /> Admin
          </Link>
          <Link
            to="/delivery"
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-700 bg-stone-800 px-3 py-2 text-xs font-semibold text-stone-200 hover:bg-stone-700"
          >
            <Truck className="h-3.5 w-3.5" /> Delivery
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-700 bg-stone-800 px-3 py-2 text-xs font-semibold text-stone-200 hover:bg-stone-700"
          >
            <Store className="h-3.5 w-3.5" /> Storefront
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-[1600px] p-6">
        {showCompleted ? (
          <div>
            <h2 className="mb-4 font-serif text-2xl font-semibold text-white">
              Completed / Dispatched Tickets
            </h2>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {completed.map((o) => renderTicket(o, null, null, 'border-stone-800 opacity-80'))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Column 1: Incoming */}
            <section className="space-y-4">
              <div className="flex items-center justify-between rounded-xl bg-amber-500/15 px-4 py-3 border border-amber-500/30">
                <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-amber-300">
                  <Flame className="h-4 w-4" /> New Incoming
                </span>
                <span className="rounded-full bg-amber-400 px-2.5 py-0.5 font-mono text-xs font-bold text-stone-950">
                  {incoming.length}
                </span>
              </div>
              {incoming.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-stone-800 p-8 text-center text-sm text-stone-500">
                  No new incoming orders.
                </p>
              ) : (
                incoming.map((o) =>
                  renderTicket(o, 'Start Preparing', 'preparing', 'border-amber-500/50')
                )
              )}
            </section>

            {/* Column 2: Preparing */}
            <section className="space-y-4">
              <div className="flex items-center justify-between rounded-xl bg-orange-500/15 px-4 py-3 border border-orange-500/30">
                <span className="text-sm font-bold uppercase tracking-wider text-orange-300">
                  On the Fire (Preparing)
                </span>
                <span className="rounded-full bg-orange-400 px-2.5 py-0.5 font-mono text-xs font-bold text-stone-950">
                  {preparing.length}
                </span>
              </div>
              {preparing.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-stone-800 p-8 text-center text-sm text-stone-500">
                  No dishes currently cooking.
                </p>
              ) : (
                preparing.map((o) =>
                  renderTicket(o, 'Mark as Ready', 'ready', 'border-orange-500/50')
                )
              )}
            </section>

            {/* Column 3: Ready */}
            <section className="space-y-4">
              <div className="flex items-center justify-between rounded-xl bg-emerald-500/15 px-4 py-3 border border-emerald-500/30">
                <span className="text-sm font-bold uppercase tracking-wider text-emerald-300">
                  Ready for Pickup / Rider
                </span>
                <span className="rounded-full bg-emerald-400 px-2.5 py-0.5 font-mono text-xs font-bold text-stone-950">
                  {ready.length}
                </span>
              </div>
              {ready.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-stone-800 p-8 text-center text-sm text-stone-500">
                  No orders waiting at pass.
                </p>
              ) : (
                ready.map((o) =>
                  renderTicket(
                    o,
                    o.orderType === 'pickup' ? 'Complete Customer Pickup' : 'Handoff to Rider',
                    o.orderType === 'pickup' ? 'delivered' : 'out_for_delivery',
                    'border-emerald-500/50'
                  )
                )
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

