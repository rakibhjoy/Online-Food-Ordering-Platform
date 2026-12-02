import React, { useState } from 'react';
import { Search, Printer, RotateCcw, Eye } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';
import Modal from '../../components/common/Modal';
import {
  ORDER_STATUS_BADGES,
  PAYMENT_METHOD_LABELS,
  formatCurrency,
  formatDateTime,
} from '../../utils/formatters';

const STATUS_OPTIONS = [
  'placed',
  'confirmed',
  'preparing',
  'ready',
  'out_for_delivery',
  'delivered',
  'cancelled',
];

export default function AdminOrders() {
  const { orders, users, settings, updateOrderStatus, assignRiderToOrder, refundOrder } =
    useStore();
  const { showToast } = useToast();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [invoiceOrder, setInvoiceOrder] = useState(null);

  const riders = users.filter((u) => u.role === 'delivery');

  const filtered = orders.filter((o) => {
    if (statusFilter !== 'all' && o.status !== statusFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        o.id.toLowerCase().includes(q) ||
        o.customerName.toLowerCase().includes(q) ||
        o.customerPhone.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-ink-900">Order Management</h1>
        <p className="text-sm text-stone-500">
          Accept orders, update kitchen/delivery statuses, print invoices, and process refunds.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Order ID, customer, phone..."
            className="input-field pl-10"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input-field sm:w-48"
        >
          <option value="all">All Statuses</option>
          {STATUS_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s.replace(/_/g, ' ')}
            </option>
          ))}
          <option value="refunded">refunded</option>
        </select>
      </div>

      {/* Orders Table */}
      <div className="card-surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-stone-50 text-xs uppercase text-stone-500">
              <tr>
                <th className="px-5 py-3">Order &amp; Time</th>
                <th className="px-5 py-3">Customer</th>
                <th className="px-5 py-3">Total &amp; Payment</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3">Rider</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {filtered.map((o) => (
                <tr key={o.id} className="hover:bg-stone-50/70">
                  <td className="px-5 py-3.5">
                    <p className="font-mono text-xs font-bold text-ink-900">{o.id}</p>
                    <p className="text-[11px] text-stone-500">{formatDateTime(o.createdAt)}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-ink-900">{o.customerName}</p>
                    <p className="text-xs text-stone-500">{o.customerPhone}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <p className="font-bold text-ink-900">
                      {formatCurrency(o.total, settings.currencySymbol)}
                    </p>
                    <p className="text-[11px] text-stone-500 capitalize">
                      {o.paymentMethod} • {o.paymentStatus}
                    </p>
                  </td>
                  <td className="px-5 py-3.5">
                    <select
                      value={o.status}
                      onChange={(e) => {
                        updateOrderStatus(o.id, e.target.value);
                        showToast(`Order ${o.id} updated to ${e.target.value.replace(/_/g, ' ')}`);
                      }}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-semibold capitalize ${
                        ORDER_STATUS_BADGES[o.status] || 'bg-stone-100'
                      }`}
                    >
                      {STATUS_OPTIONS.map((s) => (
                        <option key={s} value={s} className="bg-white text-ink-900">
                          {s.replace(/_/g, ' ')}
                        </option>
                      ))}
                      {o.status === 'refunded' && (
                        <option value="refunded" className="bg-white text-ink-900">
                          refunded
                        </option>
                      )}
                    </select>
                  </td>
                  <td className="px-5 py-3.5">
                    {o.orderType === 'pickup' ? (
                      <span className="text-xs text-stone-400">Self Pickup</span>
                    ) : (
                      <select
                        value={o.riderId || ''}
                        onChange={(e) => {
                          assignRiderToOrder(o.id, e.target.value);
                          showToast('Rider assignment updated', 'info');
                        }}
                        className="rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs"
                      >
                        <option value="">Unassigned</option>
                        {riders.map((r) => (
                          <option key={r.id} value={r.id}>
                            {r.name}
                          </option>
                        ))}
                      </select>
                    )}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex gap-1.5">
                      <button
                        onClick={() => setInvoiceOrder(o)}
                        className="rounded-lg border border-stone-200 p-1.5 text-stone-600 hover:bg-stone-100"
                        title="View / Print Invoice"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      {o.status !== 'refunded' && (
                        <button
                          onClick={() => {
                            refundOrder(o.id);
                            showToast(`Order ${o.id} marked as refunded`, 'info');
                          }}
                          className="rounded-lg border border-stone-200 p-1.5 text-rose-600 hover:bg-rose-50"
                          title="Issue Refund"
                        >
                          <RotateCcw className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Invoice Modal */}
      <Modal
        isOpen={Boolean(invoiceOrder)}
        onClose={() => setInvoiceOrder(null)}
        title={`Invoice • ${invoiceOrder?.id || ''}`}
        maxWidth="max-w-xl"
      >
        {invoiceOrder && (
          <div className="space-y-5 text-sm">
            <div className="flex justify-between border-b border-stone-200 pb-4">
              <div>
                <p className="font-serif text-2xl font-bold text-ink-900">
                  {settings.restaurantName}
                </p>
                <p className="text-xs text-stone-500">{settings.address}</p>
                <p className="text-xs text-stone-500">{settings.phone}</p>
              </div>
              <div className="text-right">
                <p className="font-mono font-bold text-ink-900">{invoiceOrder.id}</p>
                <p className="text-xs text-stone-500">{formatDateTime(invoiceOrder.createdAt)}</p>
              </div>
            </div>

            <div className="rounded-xl bg-cream-50 p-4 text-xs space-y-1">
              <p><strong>Customer:</strong> {invoiceOrder.customerName} ({invoiceOrder.customerPhone})</p>
              <p><strong>Address:</strong> {invoiceOrder.deliveryAddress}</p>
              <p>
                <strong>Payment:</strong>{' '}
                {PAYMENT_METHOD_LABELS[invoiceOrder.paymentMethod] || invoiceOrder.paymentMethod} (
                {invoiceOrder.paymentStatus})
              </p>
            </div>

            <div className="divide-y divide-stone-100">
              {invoiceOrder.items.map((item, i) => (
                <div key={i} className="flex justify-between py-2.5">
                  <div>
                    <p className="font-semibold text-ink-900">
                      {item.quantity} × {item.name}
                    </p>
                    <p className="text-xs text-stone-500">
                      {item.size}
                      {item.toppings?.length > 0 && ` • +${item.toppings.join(', ')}`}
                    </p>
                  </div>
                  <span className="font-semibold">
                    {formatCurrency(item.unitPrice * item.quantity, settings.currencySymbol)}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-1.5 border-t border-stone-200 pt-3">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span>{formatCurrency(invoiceOrder.subtotal, settings.currencySymbol)}</span>
              </div>
              {invoiceOrder.discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Discount</span>
                  <span>-{formatCurrency(invoiceOrder.discount, settings.currencySymbol)}</span>
                </div>
              )}
              <div className="flex justify-between text-stone-600">
                <span>Delivery</span>
                <span>{formatCurrency(invoiceOrder.deliveryFee, settings.currencySymbol)}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Tax</span>
                <span>{formatCurrency(invoiceOrder.tax, settings.currencySymbol)}</span>
              </div>
              <div className="flex justify-between border-t border-stone-200 pt-2 text-lg font-bold text-ink-900">
                <span>Grand Total</span>
                <span>{formatCurrency(invoiceOrder.total, settings.currencySymbol)}</span>
              </div>
            </div>

            <div className="no-print flex justify-end gap-2 pt-2">
              <button onClick={() => window.print()} className="btn-primary">
                <Printer className="h-4 w-4" /> Print Invoice
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

