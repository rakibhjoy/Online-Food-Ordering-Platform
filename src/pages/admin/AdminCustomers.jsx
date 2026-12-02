import React, { useState } from 'react';
import { Search, Mail, Phone, Award } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatCurrency, formatDateOnly } from '../../utils/formatters';

export default function AdminCustomers() {
  const { users, orders, settings } = useStore();
  const [search, setSearch] = useState('');

  const customers = users
    .filter((u) => u.role === 'customer')
    .filter(
      (u) =>
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase()) ||
        (u.phone || '').includes(search)
    );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-ink-900">Customer Management</h1>
        <p className="text-sm text-stone-500">
          View customer profiles, lifetime spending, loyalty points, and order frequency.
        </p>
      </div>

      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search customer name, email, phone..."
          className="input-field pl-10"
        />
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {customers.map((c) => {
          const custOrders = orders.filter(
            (o) => o.customerId === c.id || o.customerEmail === c.email
          );
          const spent = custOrders.reduce((s, o) => s + (o.total || 0), 0);
          return (
            <div key={c.id} className="card-surface p-6 space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-ink-900 text-sm font-bold text-amber-300">
                  {c.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-ink-900">{c.name}</h3>
                  <p className="text-xs text-stone-500">Joined {formatDateOnly(c.joinedAt)}</p>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-stone-600">
                <p className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-stone-400" /> {c.email}
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-stone-400" /> {c.phone || '—'}
                </p>
                <p className="flex items-center gap-2">
                  <Award className="h-3.5 w-3.5 text-amber-500" /> {c.loyaltyPoints || 0} Loyalty
                  Points
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-xl bg-cream-100 p-3 text-center">
                <div>
                  <p className="text-[11px] text-stone-500">Orders</p>
                  <p className="text-lg font-bold text-ink-900">{custOrders.length}</p>
                </div>
                <div>
                  <p className="text-[11px] text-stone-500">Total Spent</p>
                  <p className="text-lg font-bold text-ember-700">
                    {formatCurrency(spent, settings.currencySymbol)}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

