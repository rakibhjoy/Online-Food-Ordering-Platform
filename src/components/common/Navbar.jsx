import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ShoppingBag,
  User,
  Menu,
  X,
  Flame,
  LayoutDashboard,
  ChefHat,
  Truck,
  LogOut,
  ChevronDown,
  MapPin,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/offers', label: 'Offers' },
  { to: '/reservations', label: 'Reserve Table' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { settings } = useStore();
  const { itemCount, setIsDrawerOpen } = useCart();
  const { user, isAuthenticated, logout, quickLoginByRole } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [portalMenuOpen, setPortalMenuOpen] = useState(false);

  const handlePortalSwitch = (role, path) => {
    quickLoginByRole(role);
    setPortalMenuOpen(false);
    setMobileOpen(false);
    showToast(`Switched to ${role} portal`, 'info');
    navigate(path);
  };

  const handleLogout = () => {
    logout();
    setPortalMenuOpen(false);
    showToast('Signed out successfully', 'info');
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Promo Banner (Admin Controlled) */}
      {settings.promoBanner?.active && (
        <div className="bg-ink-900 px-4 py-2 text-center text-xs font-medium text-cream-100">
          <span>{settings.promoBanner.text}</span>
          <Link
            to="/offers"
            className="ml-2 underline decoration-ember-500 underline-offset-4 hover:text-amber-300"
          >
            View Offers
          </Link>
        </div>
      )}

      {/* Main Sticky Navbar */}
      <nav className="border-b border-stone-200/90 bg-cream-100/95 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink-900 text-amber-400 transition-transform group-hover:scale-105">
              <Flame className="h-5 w-5" />
            </div>
            <div>
              <span className="block font-serif text-xl font-bold leading-none tracking-tight text-ink-900">
                {settings.restaurantName}
              </span>
              <span className="hidden text-[10px] font-medium uppercase tracking-[0.18em] text-stone-500 sm:block">
                Wood-Fired Kitchen
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-cream-200 text-ember-700'
                      : 'text-ink-700 hover:bg-cream-200/70 hover:text-ink-900'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Portal & Account Dropdown */}
            <div className="relative">
              <button
                onClick={() => setPortalMenuOpen((v) => !v)}
                className="inline-flex items-center gap-2 rounded-lg border border-stone-300/80 bg-white px-3 py-2 text-xs font-semibold text-ink-900 hover:bg-cream-50"
              >
                <User className="h-4 w-4 text-ember-600" />
                <span className="hidden sm:inline max-w-[110px] truncate">
                  {isAuthenticated ? user.name.split(' ')[0] : 'Sign In'}
                </span>
                <ChevronDown className="h-3.5 w-3.5 text-stone-400" />
              </button>

              {portalMenuOpen && (
                <>
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setPortalMenuOpen(false)}
                  />
                  <div className="absolute right-0 z-20 mt-2 w-64 rounded-2xl border border-stone-200 bg-white p-2 shadow-elevated">
                    {isAuthenticated ? (
                      <div className="border-b border-stone-100 px-3 py-2.5">
                        <p className="text-sm font-semibold text-ink-900">{user.name}</p>
                        <p className="text-xs text-stone-500 capitalize">Role: {user.role}</p>
                      </div>
                    ) : (
                      <Link
                        to="/auth"
                        onClick={() => setPortalMenuOpen(false)}
                        className="mb-1 flex items-center gap-2 rounded-xl bg-ember-500 px-3 py-2.5 text-xs font-semibold text-white hover:bg-ember-700"
                      >
                        <User className="h-4 w-4" /> Sign In / Create Account
                      </Link>
                    )}

                    <div className="py-1">
                      {isAuthenticated && (
                        <Link
                          to="/account"
                          onClick={() => setPortalMenuOpen(false)}
                          className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-ink-800 hover:bg-cream-100"
                        >
                          <User className="h-4 w-4 text-stone-500" /> My Account &amp; Orders
                        </Link>
                      )}
                      <Link
                        to="/track-order"
                        onClick={() => setPortalMenuOpen(false)}
                        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-ink-800 hover:bg-cream-100"
                      >
                        <MapPin className="h-4 w-4 text-stone-500" /> Track Order
                      </Link>
                    </div>

                    <div className="border-t border-stone-100 pt-1.5">
                      <p className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-stone-400">
                        Business Portals (Demo Switch)
                      </p>
                      <button
                        onClick={() => handlePortalSwitch('admin', '/admin')}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-ink-800 hover:bg-cream-100"
                      >
                        <LayoutDashboard className="h-4 w-4 text-ember-600" /> Admin Dashboard
                      </button>
                      <button
                        onClick={() => handlePortalSwitch('kitchen', '/kitchen')}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-ink-800 hover:bg-cream-100"
                      >
                        <ChefHat className="h-4 w-4 text-amber-600" /> Kitchen Display (KDS)
                      </button>
                      <button
                        onClick={() => handlePortalSwitch('delivery', '/delivery')}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-ink-800 hover:bg-cream-100"
                      >
                        <Truck className="h-4 w-4 text-sky-600" /> Delivery Portal
                      </button>
                    </div>

                    {isAuthenticated && (
                      <div className="mt-1 border-t border-stone-100 pt-1">
                        <button
                          onClick={handleLogout}
                          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium text-rose-600 hover:bg-rose-50"
                        >
                          <LogOut className="h-4 w-4" /> Sign Out
                        </button>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Cart Trigger */}
            <button
              onClick={() => setIsDrawerOpen(true)}
              className="relative inline-flex items-center gap-2 rounded-lg bg-ink-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-ember-500"
              aria-label="Open cart"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">Cart</span>
              {itemCount > 0 && (
                <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-ember-500 px-1.5 text-[11px] font-bold text-white ring-2 ring-ink-900">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="rounded-lg p-2 text-ink-800 hover:bg-cream-200 lg:hidden"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileOpen && (
          <div className="border-t border-stone-200 bg-white px-4 py-4 lg:hidden">
            <div className="flex flex-col space-y-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 text-sm font-medium ${
                      isActive ? 'bg-cream-200 text-ember-700' : 'text-ink-800 hover:bg-cream-100'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <div className="mt-3 grid grid-cols-3 gap-2 border-t border-stone-100 pt-3">
                <button
                  onClick={() => handlePortalSwitch('admin', '/admin')}
                  className="rounded-lg bg-stone-100 px-2 py-2 text-center text-xs font-semibold text-ink-900"
                >
                  Admin
                </button>
                <button
                  onClick={() => handlePortalSwitch('kitchen', '/kitchen')}
                  className="rounded-lg bg-stone-100 px-2 py-2 text-center text-xs font-semibold text-ink-900"
                >
                  Kitchen
                </button>
                <button
                  onClick={() => handlePortalSwitch('delivery', '/delivery')}
                  className="rounded-lg bg-stone-100 px-2 py-2 text-center text-xs font-semibold text-ink-900"
                >
                  Delivery
                </button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

