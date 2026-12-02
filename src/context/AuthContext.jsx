import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { useStore } from './StoreContext';

const AuthContext = createContext(null);
const SESSION_KEY = 'saffron_hearth_session_user_id';

export function AuthProvider({ children }) {
  const { users, addUser, updateUser } = useStore();
  const [currentUserId, setCurrentUserId] = useState(() => {
    return localStorage.getItem(SESSION_KEY) || 'user-customer-1';
  });

  const user = useMemo(
    () => users.find((u) => u.id === currentUserId) || null,
    [users, currentUserId]
  );

  useEffect(() => {
    if (currentUserId) {
      localStorage.setItem(SESSION_KEY, currentUserId);
      localStorage.setItem('sh_jwt_token', `demo.jwt.${currentUserId}`);
    } else {
      localStorage.removeItem(SESSION_KEY);
      localStorage.removeItem('sh_jwt_token');
    }
  }, [currentUserId]);

  const login = (email, password) => {
    const found = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
    );
    if (!found) {
      return { success: false, message: 'Invalid email or password.' };
    }
    setCurrentUserId(found.id);
    return { success: true, user: found };
  };

  const quickLoginByRole = (role) => {
    const found = users.find((u) => u.role === role);
    if (found) {
      setCurrentUserId(found.id);
      return found;
    }
    return null;
  };

  const register = ({ name, email, phone, password }) => {
    const exists = users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (exists) {
      return { success: false, message: 'An account with this email already exists.' };
    }
    const created = addUser({
      name,
      email: email.trim().toLowerCase(),
      phone,
      password,
      role: 'customer',
      loyaltyPoints: 100, // Welcome bonus
    });
    setCurrentUserId(created.id);
    return { success: true, user: created };
  };

  const logout = () => {
    setCurrentUserId(null);
  };

  const updateProfile = (updates) => {
    if (!user) return;
    updateUser(user.id, updates);
  };

  const toggleWishlist = (productId) => {
    if (!user) return false;
    const list = user.wishlist || [];
    const exists = list.includes(productId);
    const next = exists ? list.filter((id) => id !== productId) : [...list, productId];
    updateUser(user.id, { wishlist: next });
    return !exists;
  };

  const addAddress = (address) => {
    if (!user) return;
    const current = user.addresses || [];
    const nextAddr = { ...address, id: `addr-${Date.now()}` };
    const updated = address.isDefault
      ? [...current.map((a) => ({ ...a, isDefault: false })), nextAddr]
      : [...current, nextAddr];
    updateUser(user.id, { addresses: updated });
  };

  const removeAddress = (addressId) => {
    if (!user) return;
    updateUser(user.id, {
      addresses: (user.addresses || []).filter((a) => a.id !== addressId),
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        quickLoginByRole,
        register,
        logout,
        updateProfile,
        toggleWishlist,
        addAddress,
        removeAddress,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

