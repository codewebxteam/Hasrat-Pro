# `@marketplace/admin-web`

Independent React + Vite + TypeScript + Tailwind CSS admin dashboard for managing the Multi-Vendor B2B + B2C Marketplace.

## Running Locally
```bash
# From monorepo root
pnpm dev:admin

# Production build
pnpm build:admin
```

## Admin Roles
- `super_admin` – Full platform access
- `operations_admin` – Orders and shipping management
- `verification_admin` – Seller KYC, GST, bank, and document approvals
- `finance_admin` – Payments, invoices, and reconciliation
- `catalogue_admin` – Categories, attributes, products, and services

## Structure
- `src/pages/` – Route-level pages for all admin modules
- `src/features/` – Feature-isolated admin logic
- `src/services/` – Firebase Auth, Firestore, and ImageKit services
- `src/components/` – Reusable UI, tables, charts, and common components
- `src/layouts/` – Admin shell and auth layouts
