# Saffron & Hearth — Frontend Architecture & Backend Integration Blueprint

## 1. System Overview

This React application implements a complete, multi-role **Restaurant Business Management & Online Food Ordering Platform** (Frontend-Only with local reactive persistence and a production-ready REST/JWT API client layer).

### Multi-Portal Architecture
1. **Customer Storefront (`/`)** — Editorial homepage, filterable menu, dish customization, dynamic cart & drawer, multi-gateway simulated checkout, live order tracking, table reservations, customer account portal, and informational pages.
2. **Admin Business Dashboard (`/admin/*`)** — Executive KPIs & Recharts analytics, Food/Category CRUD, Order Management with printable invoices & refunds, Inventory & low-stock alerts, CRM, Marketing (coupons & banners), Table & Reservation Management, Financial P&L & Expenses, Staff & RBAC, and Website Settings.
3. **Kitchen Display System (`/kitchen`)** — High-contrast dark-mode kitchen screen with incoming order queues, live preparation timers, item customization callouts, and one-tap status progression (`Confirmed -> Preparing -> Ready`).
4. **Delivery Management Portal (`/delivery`)** — Rider assignment, delivery queue, customer address & contact details, delivery fee calculation, status transitions (`Ready -> Out for Delivery -> Delivered`), and rider history.

All four portals share a single reactive state layer (`StoreContext` backed by `localStorage` with instant cross-portal synchronization), so every admin edit, kitchen status bump, or delivery completion reflects immediately on the customer storefront.

---

## 2. Folder Structure

```text
src/
├── main.jsx                       # Application bootstrap & provider tree
├── App.jsx                        # Full React Router DOM v6 route table + RBAC guards
├── index.css                      # Tailwind CSS layers, typography & print styles
├── services/
│   ├── api.js                     # Axios client, JWT interceptors & REST endpoint registry
│   └── dbSchema.js                # Relational MySQL table definitions for backend handoff
├── data/
│   └── seedData.js                # Realistic initial restaurant dataset
├── context/
│   ├── ToastContext.jsx           # Global feedback toasts
│   ├── StoreContext.jsx           # Unified reactive business store (localStorage synced)
│   ├── AuthContext.jsx            # JWT-ready auth, RBAC, profile, wishlist, addresses
│   └── CartContext.jsx            # Cart items, variations, toppings, coupons, totals
├── utils/
│   └── formatters.js              # Currency formatting, ID generators, date/status helpers
├── components/
│   ├── common/                    # Navbar, Footer, FoodCard, Modal, EmptyState, ProtectedRoute, ToastContainer
│   ├── layouts/                   # CustomerLayout, AdminLayout
│   └── cart/                      # Slide-over CartDrawer
└── pages/
    ├── customer/                  # 16 customer storefront & account pages
    ├── admin/                     # 11 admin management modules
    ├── kitchen/                   # KitchenDisplayPage
    └── delivery/                  # DeliveryDashboardPage
```

---

## 3. Payment Gateway Architecture (PCI-Safe)

- **Supported Gateways**: Cash on Delivery (COD), bKash (tokenized redirect), Nagad (hosted checkout), SSLCommerz (hosted gateway), and Card Payments (tokenized gateway session).
- **Security Guarantee**: Card numbers, CVVs, and raw payment credentials are **never stored** in frontend state, `localStorage`, or backend tables. Only a tokenized gateway reference (`paymentRef`) and status (`pending`, `paid`, `refunded`) are recorded.
- **Demo Transparency**: All online payment methods in this frontend-only build are clearly marked as **Simulated Demo Checkout — No Real Transaction**.

---

## 4. Relational Database Schema (MySQL / Express Backend Ready)

See `src/services/dbSchema.js` for the complete column-level blueprint covering all 19 entities:
`users`, `roles`, `permissions`, `products`, `categories`, `product_variations`, `ingredients`, `inventory`, `orders`, `order_items`, `payments`, `coupons`, `reservations`, `tables`, `reviews`, `addresses`, `delivery_staff`, `notifications`, `expenses`, and `loyalty_points`.

---

## 5. Role-Based Access Control (RBAC)

| Role | Demo Credentials | Accessible Portals |
| :--- | :--- | :--- |
| **Customer** | `customer@saffronhearth.com` / `demo123` | Storefront, Cart, Checkout, Account, Tracking |
| **Admin / Owner** | `admin@saffronhearth.com` / `admin123` | All Portals + `/admin/*` |
| **Kitchen Staff** | `kitchen@saffronhearth.com` / `kitchen123` | Storefront + `/kitchen` |
| **Delivery Rider** | `rider@saffronhearth.com` / `rider123` | Storefront + `/delivery` |

