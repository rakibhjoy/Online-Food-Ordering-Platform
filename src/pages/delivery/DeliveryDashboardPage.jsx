import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Truck,
  MapPin,
  Phone,
  CheckCircle2,
  Navigation,
  Store,
  LayoutDashboard,
  ChefHat,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { formatCurrency, formatDateTime, ORDER_STATUS_BADGES } from '../../utils/formatters';

export default function DeliveryDashboardPage() {
  const { orders, users, settings, updateOrderStatus, assignRiderToOrder } = useStore();
  const { user } = useAuth();
  const { showToast } = useToast();

  const [selectedRiderId, setSelectedRiderId] = useState('all');
  const riders = users.filter((u) => u.role === 'delivery');

  const deliveryOrders = orders.filter((o) => o.orderType === 'delivery');
  const filtered =
    selectedRiderId === 'all'
      ? deliveryOrders
      : deliveryOrders.filter((o) => o.riderId === selectedRiderId);

  const activeDeliveries = filtered.filter((o) =>
    ['placed', 'confirmed', 'preparing', 'ready', 'out_for_delivery'].includes(o.status)
  );
  const completedDeliveries = filtered.filter((o) => o.status === 'delivered');

  return (
    <div className="min-h-screen bg-stone-100 text-ink-900">
      {/* Header */}
      <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-4 border-b border-stone-200 bg-white px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-600 text-white">
            <Truck className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-serif text-2xl font-bold leading-none text-ink-900">
              Delivery Management Portal
            </h1>
            <p className="text-xs text-stone-500">
              Signed in as {user?.name} • Dispatch &amp; Rider Tracking
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={selectedRiderId}
            onChange={(e) => setSelectedRiderId(e.target.value)}
            className="input-field w-44 py-2 text-xs"
          >
            <option value="all">All Riders</option>
            {riders.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
          <Link to="/admin" className="btn-secondary px-3 py-2 text-xs">
            <LayoutDashboard className="h-3.5 w-3.5" /> Admin
          </Link>
          <Link to="/kitchen" className="btn-secondary px-3 py-2 text-xs">
            <ChefHat className="h-3.5 w-3.5" /> Kitchen
          </Link>
          <Link to="/" className="btn-secondary px-3 py-2 text-xs">
            <Store className="h-3.5 w-3.5" /> Storefront
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 p-6">
        {/* Rider Summary Strip */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="card-surface p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">
              Active Deliveries
            </p>
            <p className="mt-1 text-3xl font-bold text-ink-900">{activeDeliveries.length}</p>
          </div>
          <div className="card-surface p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">
              Completed Deliveries
            </p>
            <p className="mt-1 text-3xl font-bold text-emerald-700">{completedDeliveries.length}</p>
          </div>
          <div className="card-surface p-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">
              Active Fleet Riders
            </p>
            <p className="mt-1 text-3xl font-bold text-sky-700">{riders.length}</p>
          </div>
        </div>

        {/* Active Delivery Queue */}
        <section>
          <h2 className="font-serif text-3xl font-semibold text-ink-900">Active Delivery Queue</h2>
          <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
            {activeDeliveries.map((o) => (
              <div key={o.id} className="card-surface p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-mono text-base font-bold text-ink-900">{o.id}</p>
                    <p className="text-xs text-stone-500">{formatDateTime(o.createdAt)}</p>
                  </div>
                  <span
                    className={`rounded-full border px-3 py-0.5 text-xs font-semibold capitalize ${
                      ORDER_STATUS_BADGES[o.status] || 'bg-stone-100'
                    }`}
                  >
                    {o.status.replace(/_/g, ' ')}
                  </span>
                </div>

                <div className="space-y-2 rounded-xl bg-cream-50 p-4 text-sm">
                  <p className="font-semibold text-ink-900">{o.customerName}</p>
                  <p className="flex items-center gap-2 text-xs text-stone-600">
                    <Phone className="h-3.5 w-3.5 text-ember-600" /> {o.customerPhone}
                  </p>
                  <p className="flex items-start gap-2 text-xs text-stone-700">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ember-600" />{' '}
                    {o.deliveryAddress}
                  </p>
                  {o.deliveryInstructions && (
                    <p className="text-xs italic text-amber-800">“{o.deliveryInstructions}”</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="text-stone-500">Collect on Delivery: </span>
                    <strong className="text-sm text-ink-900">
                      {o.paymentMethod === 'cod'
                        ? formatCurrency(o.total, settings.currencySymbol)
                        : `Prepaid (${settings.currencySymbol}0)`}
                    </strong>
                  </div>
                  <select
                    value={o.riderId || ''}
                    onChange={(e) => {
                      assignRiderToOrder(o.id, e.target.value);
                      showToast('Rider assigned', 'info');
                    }}
                    className="rounded-lg border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-medium"
                  >
                    <option value="">Assign Rider...</option>
                    {riders.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-2 pt-1">
                  {o.status !== 'out_for_delivery' ? (
                    <button
                      onClick={() => {
                        updateOrderStatus(o.id, 'out_for_delivery');
                        showToast(`Order ${o.id} is now Out for Delivery`);
                      }}
                      className="btn-dark flex-1"
                    >
                      <Navigation className="h-4 w-4" /> Start Delivery
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        updateOrderStatus(o.id, 'delivered');
                        showToast(`Order ${o.id} marked as Delivered!`);
                      }}
                      className="btn-primary flex-1 bg-emerald-600 hover:bg-emerald-700"
                    >
                      <CheckCircle2 className="h-4 w-4" /> Mark as Delivered
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Delivery History */}
        <section>
          <h2 className="font-serif text-3xl font-semibold text-ink-900">Delivery History</h2>
          <div className="mt-4 card-surface overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-stone-50 text-xs uppercase text-stone-500">
                  <tr>
                    <th className="px-5 py-3">Order ID</th>
                    <th className="px-5 py-3">Customer</th>
                    <th className="px-5 py-3">Address</th>
                    <th className="px-5 py-3">Rider</th>
                    <th className="px-5 py-3">Fee</th>
                    <th className="px-5 py-3">Completed</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {completedDeliveries.map((o) => (
                    <tr key={o.id}>
                      <td className="px-5 py-3 font-mono text-xs font-bold">{o.id}</td>
                      <td className="px-5 py-3 font-medium">{o.customerName}</td>
                      <td className="px-5 py-3 text-xs text-stone-600">{o.deliveryAddress}</td>
                      <td className="px-5 py-3 text-xs">{o.riderName || '—'}</td>
                      <td className="px-5 py-3 font-semibold">
                        {formatCurrency(o.deliveryFee || settings.deliveryCharge, settings.currencySymbol)}
                      </td>
                      <td className="px-5 py-3 text-xs text-stone-500">
                        {formatDateTime(o.updatedAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

