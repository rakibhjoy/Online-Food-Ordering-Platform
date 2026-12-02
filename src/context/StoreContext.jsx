import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  INITIAL_SETTINGS,
  INITIAL_CATEGORIES,
  INITIAL_PRODUCTS,
  INITIAL_USERS,
  INITIAL_ORDERS,
  INITIAL_INVENTORY,
  INITIAL_COUPONS,
  INITIAL_TABLES,
  INITIAL_RESERVATIONS,
  INITIAL_REVIEWS,
  INITIAL_EXPENSES,
} from '../data/seedData';
import { generateOrderId, generateReservationCode } from '../utils/formatters';

const StoreContext = createContext(null);
const STORAGE_KEY = 'saffron_hearth_store_v2_bdt';

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        settings: parsed.settings || INITIAL_SETTINGS,
        categories: parsed.categories || INITIAL_CATEGORIES,
        products: parsed.products || INITIAL_PRODUCTS,
        users: parsed.users || INITIAL_USERS,
        orders: parsed.orders || INITIAL_ORDERS,
        inventory: parsed.inventory || INITIAL_INVENTORY,
        coupons: parsed.coupons || INITIAL_COUPONS,
        tables: parsed.tables || INITIAL_TABLES,
        reservations: parsed.reservations || INITIAL_RESERVATIONS,
        reviews: parsed.reviews || INITIAL_REVIEWS,
        expenses: parsed.expenses || INITIAL_EXPENSES,
      };
    }
  } catch {
    // Fallback to seed data
  }
  return {
    settings: INITIAL_SETTINGS,
    categories: INITIAL_CATEGORIES,
    products: INITIAL_PRODUCTS,
    users: INITIAL_USERS,
    orders: INITIAL_ORDERS,
    inventory: INITIAL_INVENTORY,
    coupons: INITIAL_COUPONS,
    tables: INITIAL_TABLES,
    reservations: INITIAL_RESERVATIONS,
    reviews: INITIAL_REVIEWS,
    expenses: INITIAL_EXPENSES,
  };
}

export function StoreProvider({ children }) {
  const [state, setState] = useState(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const resetDemoData = useCallback(() => {
    const fresh = {
      settings: INITIAL_SETTINGS,
      categories: INITIAL_CATEGORIES,
      products: INITIAL_PRODUCTS,
      users: INITIAL_USERS,
      orders: INITIAL_ORDERS,
      inventory: INITIAL_INVENTORY,
      coupons: INITIAL_COUPONS,
      tables: INITIAL_TABLES,
      reservations: INITIAL_RESERVATIONS,
      reviews: INITIAL_REVIEWS,
      expenses: INITIAL_EXPENSES,
    };
    setState(fresh);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
  }, []);

  // --- Products CRUD ---
  const addProduct = (product) => {
    const newProd = {
      ...product,
      id: `prod-${Date.now()}`,
      rating: 5.0,
      reviewCount: 0,
      gallery: product.gallery?.length ? product.gallery : [product.image],
    };
    setState((prev) => ({ ...prev, products: [newProd, ...prev.products] }));
    return newProd;
  };

  const updateProduct = (id, updates) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    }));
  };

  const deleteProduct = (id) => {
    setState((prev) => ({
      ...prev,
      products: prev.products.filter((p) => p.id !== id),
    }));
  };

  // --- Categories CRUD ---
  const addCategory = (category) => {
    const newCat = {
      ...category,
      id: `cat-${Date.now()}`,
      slug: category.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    };
    setState((prev) => ({ ...prev, categories: [...prev.categories, newCat] }));
  };

  const updateCategory = (id, updates) => {
    setState((prev) => ({
      ...prev,
      categories: prev.categories.map((c) => (c.id === id ? { ...c, ...updates } : c)),
    }));
  };

  const deleteCategory = (id) => {
    setState((prev) => ({
      ...prev,
      categories: prev.categories.filter((c) => c.id !== id),
    }));
  };

  // --- Orders ---
  const createOrder = (orderInput) => {
    const orderId = generateOrderId();
    const nowIso = new Date().toISOString();
    const newOrder = {
      ...orderInput,
      id: orderId,
      status: 'placed',
      createdAt: nowIso,
      updatedAt: nowIso,
      riderId: null,
      riderName: '',
    };

    setState((prev) => {
      // Increment coupon usage if applied
      const updatedCoupons = orderInput.couponCode
        ? prev.coupons.map((c) =>
            c.code.toUpperCase() === orderInput.couponCode.toUpperCase()
              ? { ...c, usageCount: (c.usageCount || 0) + 1 }
              : c
          )
        : prev.coupons;

      // Award loyalty points (10 pts per $1 spent) to logged-in customer
      const earnedPoints = Math.round((orderInput.total || 0) * 10);
      const updatedUsers = orderInput.customerId
        ? prev.users.map((u) =>
            u.id === orderInput.customerId
              ? {
                  ...u,
                  loyaltyPoints: (u.loyaltyPoints || 0) + earnedPoints,
                  totalSpent: (u.totalSpent || 0) + (orderInput.total || 0),
                }
              : u
          )
        : prev.users;

      return {
        ...prev,
        orders: [newOrder, ...prev.orders],
        coupons: updatedCoupons,
        users: updatedUsers,
      };
    });

    return newOrder;
  };

  const updateOrderStatus = (orderId, status) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status,
              paymentStatus: status === 'delivered' && o.paymentMethod === 'cod' ? 'paid' : o.paymentStatus,
              updatedAt: new Date().toISOString(),
            }
          : o
      ),
    }));
  };

  const refundOrder = (orderId) => {
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((o) =>
        o.id === orderId
          ? {
              ...o,
              status: 'refunded',
              paymentStatus: 'refunded',
              updatedAt: new Date().toISOString(),
            }
          : o
      ),
    }));
  };

  const assignRiderToOrder = (orderId, riderId) => {
    setState((prev) => {
      const rider = prev.users.find((u) => u.id === riderId);
      return {
        ...prev,
        orders: prev.orders.map((o) =>
          o.id === orderId
            ? {
                ...o,
                riderId: rider ? rider.id : null,
                riderName: rider ? rider.name : '',
                updatedAt: new Date().toISOString(),
              }
            : o
        ),
      };
    });
  };

  // --- Inventory ---
  const addInventoryItem = (item) => {
    setState((prev) => ({
      ...prev,
      inventory: [
        { ...item, id: `inv-${Date.now()}`, lastUpdated: new Date().toISOString() },
        ...prev.inventory,
      ],
    }));
  };

  const updateInventoryStock = (id, deltaOrNewQty, isAbsolute = false) => {
    setState((prev) => ({
      ...prev,
      inventory: prev.inventory.map((item) => {
        if (item.id !== id) return item;
        const nextQty = isAbsolute
          ? Math.max(0, Number(deltaOrNewQty))
          : Math.max(0, Number(item.quantity) + Number(deltaOrNewQty));
        return { ...item, quantity: nextQty, lastUpdated: new Date().toISOString() };
      }),
    }));
  };

  const deleteInventoryItem = (id) => {
    setState((prev) => ({
      ...prev,
      inventory: prev.inventory.filter((i) => i.id !== id),
    }));
  };

  // --- Coupons & Marketing ---
  const addCoupon = (coupon) => {
    setState((prev) => ({
      ...prev,
      coupons: [
        { ...coupon, id: `cpn-${Date.now()}`, code: coupon.code.toUpperCase(), usageCount: 0 },
        ...prev.coupons,
      ],
    }));
  };

  const toggleCoupon = (id) => {
    setState((prev) => ({
      ...prev,
      coupons: prev.coupons.map((c) => (c.id === id ? { ...c, active: !c.active } : c)),
    }));
  };

  const deleteCoupon = (id) => {
    setState((prev) => ({
      ...prev,
      coupons: prev.coupons.filter((c) => c.id !== id),
    }));
  };

  // --- Reservations & Tables ---
  const createReservation = (reservation) => {
    const newRes = {
      ...reservation,
      id: generateReservationCode(),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setState((prev) => ({
      ...prev,
      reservations: [newRes, ...prev.reservations],
    }));
    return newRes;
  };

  const updateReservationStatus = (id, status, tableId) => {
    setState((prev) => ({
      ...prev,
      reservations: prev.reservations.map((r) =>
        r.id === id ? { ...r, status, ...(tableId !== undefined ? { tableId } : {}) } : r
      ),
    }));
  };

  const updateTableStatus = (id, status) => {
    setState((prev) => ({
      ...prev,
      tables: prev.tables.map((t) => (t.id === id ? { ...t, status } : t)),
    }));
  };

  const addTable = (table) => {
    setState((prev) => ({
      ...prev,
      tables: [...prev.tables, { ...table, id: `tbl-${Date.now()}` }],
    }));
  };

  // --- Users & Staff ---
  const addUser = (user) => {
    const newUser = {
      loyaltyPoints: 0,
      totalSpent: 0,
      wishlist: [],
      addresses: [],
      joinedAt: new Date().toISOString(),
      ...user,
      id: user.id || `user-${Date.now()}`,
    };
    setState((prev) => ({ ...prev, users: [newUser, ...prev.users] }));
    return newUser;
  };

  const updateUser = (id, updates) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.map((u) => (u.id === id ? { ...u, ...updates } : u)),
    }));
  };

  const deleteUser = (id) => {
    setState((prev) => ({
      ...prev,
      users: prev.users.filter((u) => u.id !== id),
    }));
  };

  // --- Reviews ---
  const addReview = (review) => {
    setState((prev) => ({
      ...prev,
      reviews: [
        {
          ...review,
          id: `rev-${Date.now()}`,
          date: new Date().toISOString().slice(0, 10),
          verified: true,
        },
        ...prev.reviews,
      ],
    }));
  };

  // --- Expenses ---
  const addExpense = (expense) => {
    setState((prev) => ({
      ...prev,
      expenses: [{ ...expense, id: `exp-${Date.now()}` }, ...prev.expenses],
    }));
  };

  const deleteExpense = (id) => {
    setState((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((e) => e.id !== id),
    }));
  };

  // --- Settings ---
  const updateSettings = (updates) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...updates },
    }));
  };

  return (
    <StoreContext.Provider
      value={{
        ...state,
        resetDemoData,
        addProduct,
        updateProduct,
        deleteProduct,
        addCategory,
        updateCategory,
        deleteCategory,
        createOrder,
        updateOrderStatus,
        refundOrder,
        assignRiderToOrder,
        addInventoryItem,
        updateInventoryStock,
        deleteInventoryItem,
        addCoupon,
        toggleCoupon,
        deleteCoupon,
        createReservation,
        updateReservationStatus,
        updateTableStatus,
        addTable,
        addUser,
        updateUser,
        deleteUser,
        addReview,
        addExpense,
        deleteExpense,
        updateSettings,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}

