# `@marketplace/mobile`

React Native + Expo SDK 58 mobile application serving both **Buyers** and **Sellers** from a single app with strict role-based navigation and separate feature modules.

## Tech Stack
- **Framework**: Expo SDK 58 (React Native 0.88)
- **Navigation**: Expo Router (file-based routing with `(auth)`, `(buyer)`, `(seller)` route groups)
- **State & Data**: Zustand + TanStack Query + React Hook Form + Zod
- **Backend**: Firebase Auth, Cloud Firestore, ImageKit (via Cloud Functions upload signatures)

## Running Locally
```bash
# From monorepo root
pnpm dev:mobile

# Or inside apps/mobile
pnpm start
```

## Structure
- `app/` – Expo Router screens & layouts (`(auth)`, `(buyer)`, `(seller)`, `product`, `store`, `orders`, `rfq`, `profile`)
- `src/features/` – Feature-isolated modules (buyer, seller, auth, products, categories, stores, cart, checkout, orders, rfq, quotations, invoices, shipping, wishlist, notifications)
- `src/services/` – Firebase, ImageKit, notifications, and storage service layers (no Firebase calls in UI components)
- `src/components/`, `src/hooks/`, `src/store/`, `src/theme/`, `src/types/`, `src/utils/`
