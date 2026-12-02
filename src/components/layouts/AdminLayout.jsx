import React, { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  UtensilsCrossed,
  FolderKanban,
  ClipboardList,
  Boxes,
  Users,
  Megaphone,
  CalendarClock,
  DollarSign,
  UserCog,
  Settings,
  ChefHat,
  Truck,
  Store,
  Menu,
  X,
  RotateCcw,
  Flame,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const ADMIN_NAV = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/orders', label: 'Orders', icon: ClipboardList },
  { to: '/admin/food', label: 'Food Menu', icon: UtensilsCrossed },
  { to: '/admin/categories', label: 'Categories', icon: FolderKanban },
  { to: '/admin/inventory', label: 'Inventory', icon: Boxes },
  { to: '/admin/reservations', label: 'Reservations', icon: CalendarClock },
  { to: '/admin/customers', label: 'Customers', icon: Users },
  { to: '/admin/marketing', label: 'Marketing', icon: Megaphone },
  { to: '/admin/finance', label: 'Finance', icon: DollarSign },
  { to: '/admin/staff', label: 'Staff & Roles', icon: UserCog },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminLayout() {
  const { settings, orders, inventory, resetDemoData } = useStore();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pendingOrdersCount = orders.filter((o) => ['placed', 'confirmed'].includes(o.status)).length;
  const lowStockCount = inventory.filter((i) => i.quantity <= i.minThreshold).length;

  const handleReset = () => {
    resetDemoData();
    showToast('Demo restaurant data reset to initial state', 'info');
  };

  return (
    <div className="flex min-h-screen bg-stone-100 text-ink-900">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-ink-900/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`no-print fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-ink-900 text-stone-300 transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-stone-800 px-5">
          <Link to="/admin" className="flex items-center gap-2.5 text-white">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-ember-500">
              <Flame className="h-4 w-4 text-white" />
            </div>
            <div className="min-w-0">
              <p className="truncate font-serif text-lg font-bold leading-none">
                {settings.restaurantName}
              </p>
              <p className="text-[10px] uppercase tracking-widest text-stone-400">Admin Console</p>
            </div>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1 text-stone-400 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-ember-500 text-white'
                      : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                  }`
                }
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </span>
                {item.to === '/admin/orders' && pendingOrdersCount > 0 && (
                  <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[10px] font-bold text-ink-900">
                    {pendingOrdersCount}
                  </span>
                )}
                {item.to === '/admin/inventory' && lowStockCount > 0 && (
                  <span className="rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-bold text-white">
                    {lowStockCount}
                  </span>
                )}
              </NavLink>
            );
          })}

          <div className="mt-6 border-t border-stone-800 pt-4">
            <p className="px-3.5 pb-2 text-[10px] font-bold uppercase tracking-wider text-stone-500">
              Operations &amp; Storefront
            </p>
            <Link
              to="/kitchen"
              className="flex items-center gap-3 rounded-xl px-3.5 py-2 text-sm text-stone-300 hover:bg-stone-800 hover:text-white"
            >
              <ChefHat className="h-4 w-4 text-amber-400" /> Kitchen Display (KDS)
            </Link>
            <Link
              to="/delivery"
              className="flex items-center gap-3 rounded-xl px-3.5 py-2 text-sm text-stone-300 hover:bg-stone-800 hover:text-white"
            >
              <Truck className="h-4 w-4 text-sky-400" /> Delivery Portal
            </Link>
            <Link
              to="/"
              className="flex items-center gap-3 rounded-xl px-3.5 py-2 text-sm text-stone-300 hover:bg-stone-800 hover:text-white"
            >
              <Store className="h-4 w-4 text-emerald-400" /> View Live Storefront
            </Link>
          </div>
        </nav>

        <div className="border-t border-stone-800 p-4">
          <button
            onClick={handleReset}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-stone-700 px-3 py-2 text-xs font-medium text-stone-300 hover:bg-stone-800 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Demo Data
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="no-print sticky top-0 z-20 flex h-16 items-center justify-between border-b border-stone-200 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 text-stone-600 hover:bg-stone-100 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-sm font-medium text-stone-500">
              Restaurant Operations &amp; Analytics
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-ink-900">{user?.name}</p>
              <p className="text-xs text-stone-500">{user?.title || 'Administrator'}</p>
            </div>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-ember-500 text-xs font-bold text-white">
              {user?.name?.slice(0, 2).toUpperCase() || 'AD'}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

