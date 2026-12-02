import React, { useState } from 'react';
import { Save } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';

export default function AdminSettings() {
  const { settings, updateSettings } = useStore();
  const { showToast } = useToast();

  const [form, setForm] = useState({
    restaurantName: settings.restaurantName,
    tagline: settings.tagline,
    phone: settings.phone,
    email: settings.email,
    address: settings.address,
    currencySymbol: settings.currencySymbol,
    taxRate: settings.taxRate,
    deliveryCharge: settings.deliveryCharge,
    freeDeliveryThreshold: settings.freeDeliveryThreshold,
    minOrderAmount: settings.minOrderAmount,
    weekdays: settings.openingHours?.weekdays || '',
    weekends: settings.openingHours?.weekends || '',
  });

  const handleSave = (e) => {
    e.preventDefault();
    updateSettings({
      restaurantName: form.restaurantName,
      tagline: form.tagline,
      phone: form.phone,
      email: form.email,
      address: form.address,
      currencySymbol: form.currencySymbol,
      taxRate: Number(form.taxRate),
      deliveryCharge: Number(form.deliveryCharge),
      freeDeliveryThreshold: Number(form.freeDeliveryThreshold),
      minOrderAmount: Number(form.minOrderAmount),
      openingHours: { weekdays: form.weekdays, weekends: form.weekends },
    });
    showToast('Website settings saved and applied live!');
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-ink-900">Website Settings</h1>
        <p className="text-sm text-stone-500">
          Updates here immediately reflect across the customer website, cart, and invoices.
        </p>
      </div>

      <form onSubmit={handleSave} className="card-surface p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold text-stone-700">Restaurant Name</label>
            <input
              value={form.restaurantName}
              onChange={(e) => setForm({ ...form, restaurantName: e.target.value })}
              className="input-field mt-1"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-stone-700">Tagline</label>
            <input
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              className="input-field mt-1"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-stone-700">Phone</label>
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="input-field mt-1"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-stone-700">Email</label>
            <input
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="input-field mt-1"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs font-semibold text-stone-700">Address</label>
            <input
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="input-field mt-1"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 border-t border-stone-200 pt-5 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold text-stone-700">Mon–Thu Hours</label>
            <input
              value={form.weekdays}
              onChange={(e) => setForm({ ...form, weekdays: e.target.value })}
              className="input-field mt-1"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-stone-700">Fri–Sun Hours</label>
            <input
              value={form.weekends}
              onChange={(e) => setForm({ ...form, weekends: e.target.value })}
              className="input-field mt-1"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 border-t border-stone-200 pt-5 sm:grid-cols-5">
          <div>
            <label className="text-xs font-semibold text-stone-700">Currency</label>
            <input
              value={form.currencySymbol}
              onChange={(e) => setForm({ ...form, currencySymbol: e.target.value })}
              className="input-field mt-1"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-stone-700">Tax (%)</label>
            <input
              type="number"
              step="0.5"
              value={form.taxRate}
              onChange={(e) => setForm({ ...form, taxRate: e.target.value })}
              className="input-field mt-1"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-stone-700">Delivery Fee</label>
            <input
              type="number"
              step="0.5"
              value={form.deliveryCharge}
              onChange={(e) => setForm({ ...form, deliveryCharge: e.target.value })}
              className="input-field mt-1"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-stone-700">Free Delivery Over</label>
            <input
              type="number"
              value={form.freeDeliveryThreshold}
              onChange={(e) => setForm({ ...form, freeDeliveryThreshold: e.target.value })}
              className="input-field mt-1"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-stone-700">Min Order</label>
            <input
              type="number"
              value={form.minOrderAmount}
              onChange={(e) => setForm({ ...form, minOrderAmount: e.target.value })}
              className="input-field mt-1"
            />
          </div>
        </div>

        <button type="submit" className="btn-primary">
          <Save className="h-4 w-4" /> Save Settings
        </button>
      </form>
    </div>
  );
}

