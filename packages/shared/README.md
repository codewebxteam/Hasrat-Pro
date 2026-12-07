# `@marketplace/shared`

Shared TypeScript types, Zod validation schemas, platform constants, utility helpers, and pure business-rule functions used across:
- `apps/mobile` (React Native + Expo SDK 58)
- `apps/admin-web` (React + Vite)
- `functions` (Firebase Cloud Functions)

## Structure
- `src/types/` – Domain interfaces for users, sellers, stores, categories, products, carts, RFQs, quotations, parent/vendor orders, invoices, shipments, payments, and admin.
- `src/schemas/` – Zod schemas for form & payload validation.
- `src/constants/` – Firestore collection names, role constants, order lifecycle statuses, ImageKit folder paths, and initial category templates.
- `src/business-rules/` – Order classification thresholds, MOQ/minimum amount validation, and multi-vendor cart-to-order splitting helpers.
- `src/utils/` – Currency formatting (INR) and date/timestamp helpers.

## Build
```bash
pnpm --filter @marketplace/shared build
```
