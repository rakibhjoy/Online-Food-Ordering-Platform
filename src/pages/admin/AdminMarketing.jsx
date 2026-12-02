import React, { useState } from 'react';
import { Plus, Trash2, Megaphone, Tag } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';

export default function AdminMarketing() {
  const { coupons, settings, addCoupon, toggleCoupon, deleteCoupon, updateSettings } = useStore();
  const { showToast } = useToast();

  const [bannerText, setBannerText] = useState(settings.promoBanner?.text || '');
  const [bannerActive, setBannerActive] = useState(Boolean(settings.promoBanner?.active));

  const [form, setForm] = useState({
    code: '',
    type: 'percentage',
    value: 10,
    minOrder: 20,
    description: '',
    expiresAt: '2026-12-31',
  });

  const handleSaveBanner = (e) => {
    e.preventDefault();
    updateSettings({
      promoBanner: { ...settings.promoBanner, active: bannerActive, text: bannerText },
    });
    showToast('Storefront promotional banner updated!');
  };

  const handleAddCoupon = (e) => {
    e.preventDefault();
    if (!form.code.trim()) return;
    addCoupon({
      ...form,
      value: Number(form.value),
      minOrder: Number(form.minOrder),
      active: true,
    });
    showToast(`Coupon ${form.code.toUpperCase()} created!`);
    setForm({
      code: '',
      type: 'percentage',
      value: 10,
      minOrder: 20,
      description: '',
      expiresAt: '2026-12-31',
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-3xl font-semibold text-ink-900">Marketing &amp; Promotions</h1>
        <p className="text-sm text-stone-500">
          Manage discount coupons and the live storefront announcement banner.
        </p>
      </div>

      {/* Promotional Banner */}
      <form onSubmit={handleSaveBanner} className="card-surface p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-ink-900">
            <Megaphone className="h-5 w-5 text-ember-600" /> Storefront Promo Banner
          </h2>
          <label className="flex items-center gap-2 text-xs font-semibold text-ink-800">
            <input
              type="checkbox"
              checked={bannerActive}
              onChange={(e) => setBannerActive(e.target.checked)}
            />
            Show on Website
          </label>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            value={bannerText}
            onChange={(e) => setBannerText(e.target.value)}
            className="input-field flex-1"
            placeholder="Announcement banner copy..."
          />
          <button type="submit" className="btn-primary shrink-0">
            Update Banner
          </button>
        </div>
      </form>

      {/* Create Coupon */}
      <form onSubmit={handleAddCoupon} className="card-surface p-6 space-y-4">
        <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-ink-900">
          <Tag className="h-5 w-5 text-ember-600" /> Create Discount Coupon
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <input
            required
            value={form.code}
            onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
            placeholder="CODE (e.g. SAVE25)"
            className="input-field uppercase font-mono"
          />
          <select
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
            className="input-field"
          >
            <option value="percentage">Percentage (%)</option>
            <option value="fixed">Fixed ({settings.currencySymbol})</option>
          </select>
          <input
            type="number"
            min="1"
            required
            value={form.value}
            onChange={(e) => setForm({ ...form, value: e.target.value })}
            placeholder="Value"
            className="input-field"
          />
          <input
            type="number"
            min="0"
            value={form.minOrder}
            onChange={(e) => setForm({ ...form, minOrder: e.target.value })}
            placeholder="Min Order"
            className="input-field"
          />
          <input
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Short description"
            className="input-field lg:col-span-2"
          />
        </div>
        <button type="submit" className="btn-dark">
          <Plus className="h-4 w-4" /> Create Coupon
        </button>
      </form>

      {/* Active Coupons List */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {coupons.map((c) => (
          <div key={c.id} className="card-surface p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <span className="font-mono text-lg font-bold text-ink-900">{c.code}</span>
                <button
                  onClick={() => toggleCoupon(c.id)}
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    c.active ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-200 text-stone-600'
                  }`}
                >
                  {c.active ? 'Active' : 'Paused'}
                </button>
              </div>
              <p className="mt-1 text-xs text-stone-600">{c.description}</p>
              <p className="mt-2 text-xs text-stone-500">
                Value: <strong>{c.type === 'percentage' ? `${c.value}%` : `${settings.currencySymbol}${c.value}`}</strong> • Min:{' '}
                {settings.currencySymbol}{c.minOrder} • Used {c.usageCount || 0}×
              </p>
            </div>
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => {
                  deleteCoupon(c.id);
                  showToast(`Deleted coupon ${c.code}`, 'info');
                }}
                className="text-xs font-semibold text-rose-600 hover:underline inline-flex items-center gap-1"
              >
                <Trash2 className="h-3.5 w-3.5" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

