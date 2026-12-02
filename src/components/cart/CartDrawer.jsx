import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useStore } from '../../context/StoreContext';
import { formatCurrency } from '../../utils/formatters';

export default function CartDrawer() {
  const { items, isDrawerOpen, setIsDrawerOpen, updateQuantity, removeFromCart, calculateTotals } =
    useCart();
  const { settings } = useStore();
  const { subtotal, deliveryFee, total } = calculateTotals('delivery');
  const freeDeliveryRemaining = Math.max(0, settings.freeDeliveryThreshold - subtotal);

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsDrawerOpen(false)}
            className="fixed inset-0 bg-ink-900/45 backdrop-blur-xs"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-stone-200 px-6 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-ember-600" />
                <h2 className="font-serif text-2xl font-semibold text-ink-900">Your Order</h2>
              </div>
              <button
                onClick={() => setIsDrawerOpen(false)}
                className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-100 hover:text-ink-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {items.length > 0 && freeDeliveryRemaining > 0 && (
              <div className="bg-amber-50 px-6 py-2.5 text-xs font-medium text-amber-900 border-b border-amber-100">
                Add{' '}
                <span className="font-bold">
                  {formatCurrency(freeDeliveryRemaining, settings.currencySymbol)}
                </span>{' '}
                more for complimentary delivery!
              </div>
            )}

            <div className="flex-1 overflow-y-auto p-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-cream-200 text-stone-500">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <p className="font-serif text-2xl font-semibold text-ink-900">Your cart is empty</p>
                  <p className="mt-1 text-sm text-stone-500">
                    Explore our wood-fired dishes and add your favorites.
                  </p>
                  <Link
                    to="/menu"
                    onClick={() => setIsDrawerOpen(false)}
                    className="btn-primary mt-6"
                  >
                    Browse Menu
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.key}
                      className="flex gap-3.5 rounded-xl border border-stone-200/80 p-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-18 w-18 h-[72px] w-[72px] shrink-0 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="truncate text-sm font-semibold text-ink-900">
                            {item.name}
                          </h4>
                          <button
                            onClick={() => removeFromCart(item.key)}
                            className="text-stone-400 hover:text-rose-600"
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="text-xs text-stone-500">
                          {item.size}
                          {item.toppings?.length > 0 && ` • +${item.toppings.join(', ')}`}
                        </p>
                        {item.notes && (
                          <p className="mt-0.5 text-[11px] italic text-amber-700">
                            “{item.notes}”
                          </p>
                        )}
                        <div className="mt-2.5 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-lg border border-stone-200 bg-cream-50">
                            <button
                              onClick={() => updateQuantity(item.key, item.quantity - 1)}
                              className="p-1.5 text-stone-600 hover:text-ink-900"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-7 text-center text-xs font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.key, item.quantity + 1)}
                              className="p-1.5 text-stone-600 hover:text-ink-900"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-sm font-bold text-ink-900">
                            {formatCurrency(item.unitPrice * item.quantity, settings.currencySymbol)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-stone-200 bg-cream-50 p-6">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-stone-600">
                    <span>Subtotal</span>
                    <span>{formatCurrency(subtotal, settings.currencySymbol)}</span>
                  </div>
                  <div className="flex justify-between text-stone-600">
                    <span>Est. Delivery</span>
                    <span>
                      {deliveryFee === 0
                        ? 'Free'
                        : formatCurrency(deliveryFee, settings.currencySymbol)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 text-base font-bold text-ink-900 border-t border-stone-200">
                    <span>Est. Total (incl. tax)</span>
                    <span>{formatCurrency(total, settings.currencySymbol)}</span>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <Link
                    to="/cart"
                    onClick={() => setIsDrawerOpen(false)}
                    className="btn-secondary w-full"
                  >
                    View Cart
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={() => setIsDrawerOpen(false)}
                    className="btn-primary w-full"
                  >
                    Checkout <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

