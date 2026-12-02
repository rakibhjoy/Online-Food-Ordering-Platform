# Contributing to Saffron & Hearth

Thank you for contributing to the **Saffron & Hearth** Restaurant Management & Online Ordering Platform!

## Development Workflow

1. **Fork & Clone** the repository.
2. **Create a feature branch** from `main`:
   ```bash
   git checkout -b feat/your-feature-name
   ```
3. **Install dependencies** and start the local server:
   ```bash
   npm install
   npm run dev
   ```
4. **Verify your build** before opening a Pull Request:
   ```bash
   npm run build
   ```

## Branch & Commit Conventions

We follow [Conventional Commits](https://www.conventionalcommits.org/):
- `feat:` New customer, admin, kitchen, or delivery feature
- `fix:` Bug fix
- `style:` UI/UX, Tailwind CSS, or layout refinement
- `refactor:` Code restructuring without changing behavior
- `docs:` Documentation updates (`README.md`, `ARCHITECTURE.md`, etc.)

Examples:
- `feat(menu): add spice level customization selector`
- `fix(cart): recalculate free delivery threshold after coupon discount`
- `docs: update backend API integration endpoints`

## Code Guidelines

- Keep components modular and reusable under `src/components/`.
- Place all shared business mutations in `src/context/StoreContext.jsx` so Admin, Kitchen, Delivery, and Customer views remain in sync.
- Never store sensitive payment details (card numbers, CVVs, wallet PINs) in state or `localStorage`.
- Ensure all new pages and modals are fully responsive across mobile, tablet, and desktop viewports.

## Pull Request Checklist

- [ ] `npm run build` completes with zero errors
- [ ] Responsive layout tested on mobile and desktop widths
- [ ] All navigation links and interactive controls verified
- [ ] Updated `CHANGELOG.md` if introducing a notable feature or fix

