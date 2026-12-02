import axios from 'axios';

/**
 * Production-ready Axios REST API client configured for Node.js + Express + MySQL backend.
 * Currently the frontend operates in reactive demo mode via StoreContext, while preserving
 * exact endpoint contracts and JWT interceptors for drop-in backend integration.
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT Bearer token automatically when present
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('sh_jwt_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle 401 token expiry gracefully
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('sh_jwt_token');
    }
    return Promise.reject(error);
  }
);

export const ENDPOINTS = {
  auth: {
    login: '/auth/login',
    register: '/auth/register',
    forgotPassword: '/auth/forgot-password',
    profile: '/auth/me',
  },
  products: '/products',
  categories: '/categories',
  orders: '/orders',
  kitchenOrders: '/kitchen/orders',
  deliveryOrders: '/delivery/orders',
  payments: {
    initiate: '/payments/initiate',
    bkashCallback: '/payments/bkash/callback',
    nagadCallback: '/payments/nagad/callback',
    sslcommerzIpn: '/payments/sslcommerz/ipn',
    cardSession: '/payments/card/session',
    refund: '/payments/refund',
  },
  inventory: '/inventory',
  coupons: '/coupons',
  reservations: '/reservations',
  tables: '/tables',
  reviews: '/reviews',
  customers: '/customers',
  staff: '/staff',
  expenses: '/finance/expenses',
  financeSummary: '/finance/summary',
  settings: '/settings',
  notifications: '/notifications',
};

export default apiClient;

