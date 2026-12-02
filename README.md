# Saffron & Hearth — Restaurant Business Management & Online Food Ordering Platform

**Live Demo:** [https://rakibhjoy.github.io/Online-Food-Ordering-Platform/](https://rakibhjoy.github.io/Online-Food-Ordering-Platform/)

A modern, responsive React frontend for a complete restaurant business platform — featuring a customer online ordering storefront, full admin management dashboard, dark-mode Kitchen Display System (KDS), and delivery rider portal.

Built with **Bangladeshi Taka (`৳` / BDT)** pricing, live cross-portal state synchronization, role-based access control (RBAC), and a backend-ready REST API & MySQL schema architecture.

---

## Tech Stack

- **Frontend**: React 18, Vite 4, React Router DOM v6, Tailwind CSS v3
- **UI & Motion**: Framer Motion, Lucide React Icons
- **Forms & Data**: React Hook Form, Recharts, Axios
- **Backend-Ready Architecture**: Axios JWT client (`src/services/api.js`) & 19-table MySQL relational schema (`src/services/dbSchema.js`) designed for Node.js + Express + MySQL integration.

---

## Core Portals & Features

### 1. Customer Storefront (`/`)
- **Homepage**: Editorial hero, floating live dish search & Dhaka delivery zone ETA checker, popular categories, interactive category-tabbed menu, one-click Chef's Combo bundles, today's special offers & copyable promo codes, 3-step ordering guide, 10-second inline table reservation bar, culinary team showcase, guest reviews, Google Maps & hours, and newsletter signup.
- **Menu & Dish Details (`/menu`, `/menu/:id`)**: Real-time search, category filtering, dietary tags, Taka (`৳`) price slider, sorting, availability badges, photo gallery, portion sizes, extra toppings, and special kitchen instructions.
- **Cart & Checkout (`/cart`, `/checkout`)**: Slide-over cart drawer + full cart page, promo code validation (`HEARTH15`, `WELCOME200`, `WEEKEND20`), delivery/pickup toggle, saved address quick-pick, and PCI-safe simulated checkout architecture for **Cash on Delivery, bKash, Nagad, SSLCommerz, and Tokenized Card Payments** *(demo simulation only — no real transactions or stored card details)*.
- **Order Tracking (`/track-order`)**: Live 6-stage tracking timeline synced with Kitchen & Delivery portals.
- **Customer Account (`/account`, `/auth`)**: Login, Register, Forgot Password, profile editor, order history, saved addresses, wishlist, and Hearth Rewards loyalty points.
- **Additional Pages**: Table Reservations (`/reservations`), Offers (`/offers`), About (`/about`), Contact (`/contact`), Gallery (`/gallery`), Guest Reviews (`/reviews`), FAQ (`/faq`), Privacy Policy (`/privacy-policy`), and Terms (`/terms`).

### 2. Admin Dashboard (`/admin/*`)
- **Overview**: Live KPIs, Recharts sales trends, low-stock alerts, best-selling dishes, and recent orders.
- **Food & Category Management**: Full CRUD, image URL/file upload, availability & featured toggles — changes reflect immediately on the storefront.
- **Order Management**: Search/filter, accept/reject, status updates, rider assignment, printable invoices, and refunds.
- **Inventory Management**: Ingredient stock tracking, low-stock thresholds, restock & usage controls.
- **Reservations & Tables**: Approve/reject guest bookings and manage dining floor table statuses.
- **Customers, Marketing, Finance, Staff & Settings**: CRM profiles, coupon & banner management, daily/weekly/monthly P&L & expenses, RBAC staff accounts, and live restaurant settings (name, currency, tax, delivery fee, hours).

### 3. Kitchen Display System (`/kitchen`)
- High-contrast dark-mode screen with live elapsed prep timers, highlighted dietary/kitchen notes, and one-tap progression (`Incoming` → `Preparing` → `Ready`).

### 4. Delivery Management Portal (`/delivery`)
- Rider assignment, customer address & phone details, COD collection amounts, delivery status transitions (`Out for Delivery` → `Delivered`), and delivery history.

---

## Demo Accounts & Quick Role Switching

You can switch roles instantly from the top-right account menu or sign in at `/auth`:

| Role | Email | Password | Portal |
| :--- | :--- | :--- | :--- |
| **Customer** | `customer@saffronhearth.com` | `demo123` | Storefront & `/account` |
| **Admin / Owner** | `admin@saffronhearth.com` | `admin123` | `/admin` (Full Access) |
| **Kitchen Chef** | `kitchen@saffronhearth.com` | `kitchen123` | `/kitchen` (KDS) |
| **Delivery Rider** | `rider@saffronhearth.com` | `rider123` | `/delivery` |

---

## Getting Started

### Prerequisites
- Node.js `v16.16+` (or `v18+` / `v20+`)
- npm `v8+`

### Installation & Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start Vite dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

Open `http://localhost:5173` in your browser.

---

## Deploying to GitHub Pages

This project includes a GitHub Actions workflow (`.github/workflows/deploy.yml`) configured with `base: '/Online-Food-Ordering-Platform/'` and `HashRouter` so all routes work without 404 errors on GitHub Pages.

1. Push this repository to GitHub on the `main` branch.
2. Go to **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Every push to `main` (or manual run from the **Actions** tab) will automatically build and publish the site to [https://rakibhjoy.github.io/Online-Food-Ordering-Platform/](https://rakibhjoy.github.io/Online-Food-Ordering-Platform/).

---

## Project Structure

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the complete folder breakdown, RBAC matrix, payment security design, and backend integration blueprint.

---

## License

This project is provided for portfolio, educational, and commercial restaurant customization purposes.

