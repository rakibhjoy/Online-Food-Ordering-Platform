import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  Package,
  MapPin,
  Heart,
  Award,
  Plus,
  Trash2,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { useToast } from '../../context/ToastContext';
import FoodCard from '../../components/common/FoodCard';
import { ORDER_STATUS_BADGES, formatCurrency, formatDateTime } from '../../utils/formatters';

const TABS = [
  { id: 'orders', label: 'Order History', icon: Package },
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'loyalty', label: 'Loyalty Points', icon: Award },
];

export default function AccountPage() {
  const { user, updateProfile, addAddress, removeAddress } = useAuth();
  const { orders, products, settings } = useStore();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState('orders');
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
  });
  const [newAddress, setNewAddress] = useState({
    label: 'Home',
    street: '',
    area: '',
    city: 'Dhaka',
    notes: '',
    isDefault: false,
  });

  if (!user) return null;

  const userOrders = orders.filter(
    (o) => o.customerId === user.id || o.customerEmail === user.email
  );
  const wishlistProducts = products.filter((p) => (user.wishlist || []).includes(p.id));
  const tier =
    (user.loyaltyPoints || 0) >= 1000
      ? 'Gold Hearth'
      : (user.loyaltyPoints || 0) >= 400
      ? 'Silver Ember'
      : 'Bronze Member';

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile(profileForm);
    showToast('Profile updated successfully');
  };

  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!newAddress.street.trim() || !newAddress.area.trim()) return;
    addAddress(newAddress);
    setNewAddress({ label: 'Home', street: '', area: '', city: 'Dhaka', notes: '', isDefault: false });
    showToast('Address saved to your account');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="rounded-3xl bg-ink-900 p-6 text-white sm:p-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-ember-500 font-serif text-2xl font-bold text-white">
            {user.name.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <h1 className="font-serif text-3xl font-semibold">{user.name}</h1>
            <p className="text-xs text-stone-400">
              {user.email} • {tier}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div>
            <p className="text-xs text-stone-400">Loyalty Points</p>
            <p className="font-serif text-3xl font-bold text-amber-300">
              {user.loyaltyPoints || 0} pts
            </p>
          </div>
          <div>
            <p className="text-xs text-stone-400">Orders</p>
            <p className="font-serif text-3xl font-bold text-white">{userOrders.length}</p>
          </div>
        </div>
      </div>

      {/* Tabs Layout */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <div className="card-surface p-2 space-y-1">
            {TABS.map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    activeTab === t.id
                      ? 'bg-ink-900 text-white'
                      : 'text-ink-700 hover:bg-cream-100'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {t.label}
                </button>
              );
            })}
          </div>
        </aside>

        <div className="lg:col-span-9">
          {/* Orders Tab */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              <h2 className="font-serif text-3xl font-semibold text-ink-900">Order History</h2>
              {userOrders.length === 0 ? (
                <div className="card-surface p-10 text-center">
                  <p className="text-sm text-stone-600">You haven’t placed any orders yet.</p>
                  <Link to="/menu" className="btn-primary mt-4">
                    Browse Menu
                  </Link>
                </div>
              ) : (
                userOrders.map((order) => (
                  <div key={order.id} className="card-surface p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 pb-3">
                      <div>
                        <span className="font-mono text-sm font-bold text-ink-900">{order.id}</span>
                        <span className="ml-3 text-xs text-stone-500">
                          {formatDateTime(order.createdAt)}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${
                            ORDER_STATUS_BADGES[order.status] || 'bg-stone-100 text-stone-700'
                          }`}
                        >
                          {order.status.replace(/_/g, ' ')}
                        </span>
                        <Link
                          to={`/track-order?id=${order.id}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-ember-600 hover:underline"
                        >
                          Track <ExternalLink className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
                      <p className="text-stone-600">
                        {order.items.map((i) => `${i.quantity}× ${i.name}`).join(', ')}
                      </p>
                      <p className="font-bold text-ink-900">
                        {formatCurrency(order.total, settings.currencySymbol)}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* Profile Tab */}
          {activeTab === 'profile' && (
            <form onSubmit={handleSaveProfile} className="card-surface p-6 space-y-4">
              <h2 className="font-serif text-3xl font-semibold text-ink-900">Profile Details</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-stone-700">Full Name</label>
                  <input
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                    className="input-field mt-1"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-stone-700">Phone</label>
                  <input
                    value={profileForm.phone}
                    onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                    className="input-field mt-1"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="text-xs font-semibold text-stone-700">Email</label>
                  <input
                    type="email"
                    value={profileForm.email}
                    onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                    className="input-field mt-1"
                  />
                </div>
              </div>
              <button type="submit" className="btn-primary">
                Save Changes
              </button>
            </form>
          )}

          {/* Saved Addresses Tab */}
          {activeTab === 'addresses' && (
            <div className="space-y-6">
              <h2 className="font-serif text-3xl font-semibold text-ink-900">Saved Addresses</h2>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {(user.addresses || []).map((addr) => (
                  <div key={addr.id} className="card-surface p-5">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="rounded-md bg-cream-200 px-2 py-0.5 text-xs font-bold text-ink-900">
                          {addr.label}
                        </span>
                        {addr.isDefault && (
                          <span className="ml-2 text-[11px] font-semibold text-emerald-700">
                            Default
                          </span>
                        )}
                      </div>
                      <button
                        onClick={() => {
                          removeAddress(addr.id);
                          showToast('Address removed', 'info');
                        }}
                        className="text-stone-400 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-3 text-sm font-medium text-ink-900">{addr.street}</p>
                    <p className="text-xs text-stone-500">
                      {addr.area}, {addr.city}
                    </p>
                    {addr.notes && (
                      <p className="mt-2 text-xs italic text-stone-500">Note: {addr.notes}</p>
                    )}
                  </div>
                ))}
              </div>

              <form onSubmit={handleAddAddress} className="card-surface p-6 space-y-4">
                <h3 className="flex items-center gap-2 font-serif text-2xl font-semibold text-ink-900">
                  <Plus className="h-5 w-5 text-ember-600" /> Add New Address
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input
                    value={newAddress.label}
                    onChange={(e) => setNewAddress({ ...newAddress, label: e.target.value })}
                    placeholder="Label (Home, Office)"
                    className="input-field"
                  />
                  <input
                    value={newAddress.area}
                    onChange={(e) => setNewAddress({ ...newAddress, area: e.target.value })}
                    placeholder="Area (e.g. Gulshan-2)"
                    required
                    className="input-field"
                  />
                  <input
                    value={newAddress.street}
                    onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                    placeholder="House / Road / Apartment"
                    required
                    className="input-field sm:col-span-2"
                  />
                  <input
                    value={newAddress.notes}
                    onChange={(e) => setNewAddress({ ...newAddress, notes: e.target.value })}
                    placeholder="Delivery instructions (optional)"
                    className="input-field sm:col-span-2"
                  />
                </div>
                <button type="submit" className="btn-dark">
                  Save Address
                </button>
              </form>
            </div>
          )}

          {/* Wishlist Tab */}
          {activeTab === 'wishlist' && (
            <div>
              <h2 className="font-serif text-3xl font-semibold text-ink-900">Saved Dishes</h2>
              {wishlistProducts.length === 0 ? (
                <div className="mt-4 card-surface p-10 text-center text-sm text-stone-600">
                  Your wishlist is empty. Tap the heart icon on any dish to save it here.
                </div>
              ) : (
                <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {wishlistProducts.map((p) => (
                    <FoodCard key={p.id} product={p} />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Loyalty Tab */}
          {activeTab === 'loyalty' && (
            <div className="card-surface p-6 sm:p-8">
              <h2 className="font-serif text-3xl font-semibold text-ink-900">
                Hearth Rewards Program
              </h2>
              <p className="mt-1 text-sm text-stone-600">
                Earn 10 points for every {settings.currencySymbol}1 spent on online orders.
              </p>

              <div className="mt-6 rounded-2xl bg-cream-100 p-6">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                      Current Balance
                    </p>
                    <p className="font-serif text-5xl font-bold text-ember-600">
                      {user.loyaltyPoints || 0}
                    </p>
                  </div>
                  <span className="rounded-full bg-ink-900 px-3.5 py-1 text-xs font-semibold text-amber-300">
                    {tier}
                  </span>
                </div>
                <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-stone-200">
                  <div
                    className="h-full rounded-full bg-ember-500 transition-all"
                    style={{ width: `${Math.min(100, ((user.loyaltyPoints || 0) / 1000) * 100)}%` }}
                  />
                </div>
                <p className="mt-2 text-xs text-stone-500">
                  {Math.max(0, 1000 - (user.loyaltyPoints || 0))} points away from Gold Hearth VIP
                  tier (complimentary dessert on every order).
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

