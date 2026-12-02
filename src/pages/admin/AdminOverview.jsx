import React from 'react';
import { Link } from 'react-router-dom';
import {
  DollarSign,
  ShoppingBag,
  Clock,
  CheckCircle2,
  Users,
  TrendingUp,
  ArrowRight,
  AlertTriangle,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useStore } from '../../context/StoreContext';
import { SALES_ANALYTICS_DATA } from '../../data/seedData';
import { formatCurrency, ORDER_STATUS_BADGES, formatDateTime } from '../../utils/formatters';

export default function AdminOverview() {
  const { orders, users, products, inventory, settings } = useStore();

  const validOrders = orders.filter((o) => !['cancelled', 'refunded'].includes(o.status));
  const totalRevenue = validOrders.reduce((sum, o) => sum + (o.total || 0), 0);
  const pendingOrders = orders.filter((o) =>
    ['placed', 'confirmed', 'preparing', 'ready', 'out_for_delivery'].includes(o.status)
  ).length;
  const completedOrders = orders.filter((o) => o.status === 'delivered').length;
  const customersCount = users.filter((u) => u.role === 'customer').length;
  const avgOrderValue = validOrders.length > 0 ? totalRevenue / validOrders.length : 0;
  const lowStockItems = inventory.filter((i) => i.quantity <= i.minThreshold);
  const bestSellers = products.filter((p) => p.bestseller).slice(0, 5);

  const kpis = [
    {
      label: 'Live Order Revenue',
      value: formatCurrency(totalRevenue, settings.currencySymbol),
      sub: '+14.2% vs last week',
      icon: DollarSign,
      tone: 'bg-emerald-50 text-emerald-700',
    },
    {
      label: 'Total Orders',
      value: orders.length,
      sub: `${completedOrders} completed`,
      icon: ShoppingBag,
      tone: 'bg-sky-50 text-sky-700',
    },
    {
      label: 'Active / Pending',
      value: pendingOrders,
      sub: 'In kitchen or delivery',
      icon: Clock,
      tone: 'bg-amber-50 text-amber-700',
    },
    {
      label: 'Completed Orders',
      value: completedOrders,
      sub: '98.4% on-time rate',
      icon: CheckCircle2,
      tone: 'bg-indigo-50 text-indigo-700',
    },
    {
      label: 'Total Customers',
      value: customersCount,
      sub: 'Registered diners',
      icon: Users,
      tone: 'bg-purple-50 text-purple-700',
    },
    {
      label: 'Avg. Order Value',
      value: formatCurrency(avgOrderValue, settings.currencySymbol),
      sub: 'Per valid checkout',
      icon: TrendingUp,
      tone: 'bg-orange-50 text-orange-700',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-ink-900">Dashboard Overview</h1>
          <p className="text-sm text-stone-500">
            Real-time snapshot of {settings.restaurantName} operations.
          </p>
        </div>
        <Link to="/admin/orders" className="btn-primary">
          Manage Live Orders <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Low Stock Alert */}
      {lowStockItems.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-3.5 text-sm text-amber-900">
          <span className="flex items-center gap-2 font-medium">
            <AlertTriangle className="h-4 w-4 text-amber-700" />
            <strong>{lowStockItems.length} ingredients</strong> are at or below low-stock threshold (
            {lowStockItems.map((i) => i.name).join(', ')}).
          </span>
          <Link to="/admin/inventory" className="text-xs font-bold underline">
            Restock Inventory
          </Link>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.label} className="card-surface flex items-center justify-between p-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                  {k.label}
                </p>
                <p className="mt-1.5 text-2xl font-bold text-ink-900">{k.value}</p>
                <p className="mt-0.5 text-xs text-stone-500">{k.sub}</p>
              </div>
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${k.tone}`}>
                <Icon className="h-5 w-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts & Best Sellers */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="card-surface p-6 lg:col-span-8">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-serif text-2xl font-semibold text-ink-900">Weekly Sales Trend</h2>
              <p className="text-xs text-stone-500">Revenue performance across the last 7 days</p>
            </div>
            <Link to="/admin/finance" className="text-xs font-semibold text-ember-600 hover:underline">
              Full Finance Report
            </Link>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SALES_ANALYTICS_DATA.daily}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C2410C" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#C2410C" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E7E5E4" />
                <XAxis dataKey="label" stroke="#78716C" fontSize={12} />
                <YAxis stroke="#78716C" fontSize={12} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#C2410C"
                  strokeWidth={2.5}
                  fill="url(#revGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-surface p-6 lg:col-span-4">
          <h2 className="font-serif text-2xl font-semibold text-ink-900">Best-Selling Dishes</h2>
          <div className="mt-4 space-y-3.5">
            {bestSellers.map((p) => (
              <div key={p.id} className="flex items-center gap-3">
                <img
                  src={p.image}
                  alt={p.name}
                  className="h-11 w-11 shrink-0 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-ink-900">{p.name}</p>
                  <p className="text-xs text-stone-500">{p.reviewCount} reviews • {p.rating}★</p>
                </div>
                <span className="text-sm font-bold text-ink-900">
                  {formatCurrency(p.price, settings.currencySymbol)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="card-surface overflow-hidden">
        <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
          <h2 className="font-serif text-2xl font-semibold text-ink-900">Recent Orders</h2>
          <Link to="/admin/orders" className="text-xs font-semibold text-ember-600 hover:underline">
            View all orders
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-stone-50 text-xs uppercase text-stone-500">
              <tr>
                <th className="px-6 py-3">Order ID</th>
                <th className="px-6 py-3">Customer</th>
                <th className="px-6 py-3">Items</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Total</th>
                <th className="px-6 py-3">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {orders.slice(0, 6).map((o) => (
                <tr key={o.id} className="hover:bg-stone-50/70">
                  <td className="px-6 py-3.5 font-mono text-xs font-bold text-ink-900">{o.id}</td>
                  <td className="px-6 py-3.5 font-medium text-ink-900">{o.customerName}</td>
                  <td className="px-6 py-3.5 text-stone-600">{o.items.length} items</td>
                  <td className="px-6 py-3.5">
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${
                        ORDER_STATUS_BADGES[o.status] || 'bg-stone-100 text-stone-700'
                      }`}
                    >
                      {o.status.replace(/_/g, ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-3.5 font-semibold text-ink-900">
                    {formatCurrency(o.total, settings.currencySymbol)}
                  </td>
                  <td className="px-6 py-3.5 text-xs text-stone-500">
                    {formatDateTime(o.createdAt)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

