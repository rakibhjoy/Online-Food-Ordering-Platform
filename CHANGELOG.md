# Changelog

All notable changes to the **Saffron & Hearth** Restaurant Platform are documented in this file.

## [1.1.0] - 2026-12-02

### Added
- **Homepage Interactive Features**:
  - Floating live dish quick-search dropdown and Dhaka delivery area ETA checker.
  - Interactive Quick-Order menu section with live category tabs.
  - Chef's Curated Combo bundles with one-click Add Combo to cart.
  - 3-Step online ordering guide and supported payment partner badges.
  - 10-second inline table reservation bar synced to Admin Reservations.
  - Culinary team showcase and kitchen photo strip.
- **Bangladeshi Taka (`৳` / BDT) Localization**:
  - Updated all dishes, sizes, toppings, coupons, orders, inventory, delivery fees, and finance charts to realistic BDT pricing.
- **Repository Documentation**:
  - Added `README.md`, `CONTRIBUTING.md`, `CHANGELOG.md`, and `.gitignore`.

### Changed
- Redesigned `FoodCard` with a floating Taka (`৳`) price tag, automatic `% OFF` discount badge, category micro-label, color-coded dietary chips, and dual-action footer (`Details` + `Add / In Cart`).
- Removed `Track Order` from the top navbar menu (still accessible via account dropdown, order history, and post-checkout redirect).

## [1.0.0] - 2026-12-02

### Added
- Initial release of the React + Vite + Tailwind CSS restaurant platform:
  - Complete Customer Storefront (16 pages), Cart Drawer, Simulated Multi-Gateway Checkout, Live Order Tracking, and Customer Account portal.
  - Separate Admin Dashboard with 11 management modules (Overview, Food, Categories, Orders, Inventory, Customers, Marketing, Reservations, Finance, Staff, Settings).
  - Dark-mode Kitchen Display System (`/kitchen`) with live preparation timers.
  - Delivery Management Portal (`/delivery`) with rider assignments and COD tracking.
  - Backend-ready Axios JWT client (`src/services/api.js`) and 19-entity MySQL schema blueprint (`src/services/dbSchema.js`).

