import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { useStore } from './StoreContext';

const CartContext = createContext(null);
const CART_KEY = 'saffron_hearth_cart_v1';

export function CartProvider({ children }) {
  const { settings, coupons } = useStore();
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [couponCode, setCouponCode] = useState('');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items]);

  const addToCart = (product, options = {}) => {
    const size = options.size || (product.sizes?.[0]?.label ?? 'Standard');
    const sizeDelta = options.sizeDelta ?? 0;
    const toppings = options.toppings || [];
    const toppingsTotal = toppings.reduce((sum, t) => sum + (t.price || 0), 0);
    const notes = options.notes || '';
    const quantity = options.quantity || 1;
    const unitPrice = Number((product.price + sizeDelta + toppingsTotal).toFixed(2));

    const itemKey = `${product.id}__${size}__${toppings
      .map((t) => t.label)
      .sort()
      .join(',')}__${notes.trim()}`;

    setItems((prev) => {
      const existing = prev.find((i) => i.key === itemKey);
      if (existing) {
        return prev.map((i) =>
          i.key === itemKey ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [
        ...prev,
        {
          key: itemKey,
          productId: product.id,
          name: product.name,
          image: product.image,
          unitPrice,
          size,
          toppings: toppings.map((t) => t.label),
          notes,
          quantity,
        },
      ];
    });
  };

  const updateQuantity = (key, quantity) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => i.key !== key));
      return;
    }
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, quantity } : i)));
  };

  const removeFromCart = (key) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  };

  const clearCart = () => {
    setItems([]);
    setCouponCode('');
  };

  const itemCount = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);
  const subtotal = useMemo(
    () => Number(items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0).toFixed(2)),
    [items]
  );

  const appliedCoupon = useMemo(() => {
    if (!couponCode) return null;
    const found = coupons.find(
      (c) => c.code.toUpperCase() === couponCode.trim().toUpperCase() && c.active
    );
    if (!found) return null;
    if (subtotal < (found.minOrder || 0)) return null;
    return found;
  }, [couponCode, coupons, subtotal]);

  const applyCoupon = (code) => {
    const clean = code.trim().toUpperCase();
    const found = coupons.find((c) => c.code.toUpperCase() === clean && c.active);
    if (!found) {
      return { success: false, message: 'Invalid or expired coupon code.' };
    }
    if (subtotal < (found.minOrder || 0)) {
      return {
        success: false,
        message: `Minimum order of ${settings.currencySymbol}${found.minOrder} required for ${clean}.`,
      };
    }
    setCouponCode(clean);
    return { success: true, message: `Coupon ${clean} applied!` };
  };

  const removeCoupon = () => setCouponCode('');

  const discount = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon.type === 'percentage') {
      return Number(((subtotal * appliedCoupon.value) / 100).toFixed(2));
    }
    return Math.min(subtotal, Number(appliedCoupon.value));
  }, [appliedCoupon, subtotal]);

  const calculateTotals = (orderType = 'delivery') => {
    const discountedSubtotal = Math.max(0, subtotal - discount);
    const deliveryFee =
      orderType === 'pickup' || subtotal === 0 || subtotal >= settings.freeDeliveryThreshold
        ? 0
        : Number(settings.deliveryCharge);
    const tax = Number(((discountedSubtotal * settings.taxRate) / 100).toFixed(2));
    const total = Number((discountedSubtotal + deliveryFee + tax).toFixed(2));
    return { subtotal, discount, deliveryFee, tax, total };
  };

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        discount,
        couponCode,
        appliedCoupon,
        isDrawerOpen,
        setIsDrawerOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        applyCoupon,
        removeCoupon,
        calculateTotals,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

