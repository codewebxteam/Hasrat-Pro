# Product Requirements Document (PRD) – Multi-Vendor B2B + B2C Marketplace

## 1. Overview
A scalable Multi-Vendor B2B + B2C Marketplace built as a `pnpm` monorepo with:
- **Mobile App (`apps/mobile`)**: Single React Native + Expo SDK 58 app supporting both **Buyers** and **Sellers** with role-isolated dashboards and navigation.
- **Admin Web (`apps/admin-web`)**: Independent React + Vite + Tailwind CSS web dashboard for platform operations, KYC verification, catalogue configuration, finance, and analytics.
- **Backend (`functions` + `firebase`)**: Firebase Auth, Cloud Firestore, and Cloud Functions for atomic multi-vendor order splitting, RFQ/quotations, inventory reservation, invoice generation, and audit logging.
- **Media (`ImageKit`)**: Signed uploads for product images/videos, seller logos, factory photos, and access-controlled KYC documents.

## 2. User Roles
- **Buyer**: Browse products/services, manage cart & wishlist, place B2C/B2B orders, submit RFQs, compare/accept quotations, track vendor-wise shipments and invoices.
- **Seller**: Onboard business (manufacturer/trader), submit KYC/GST/bank/factory details, manage digital store, catalogue, variants, MOQ, bulk pricing, respond to RFQs with quotations, pack/dispatch vendor orders.
- **Admin**: Provisioned securely (no public signup). Roles: `super_admin`, `operations_admin`, `verification_admin`, `finance_admin`, `catalogue_admin`.

## 3. Core Differentiators
1. **Multi-Vendor Order Splitting**: One parent checkout creates independent `vendorOrders`, `invoices`, and `shipments` per seller. One seller's cancellation or delay never auto-cancels other sellers' orders.
2. **Wholesale & RFQ Engine**: Configurable order amount thresholds (₹1L Wholesale, ₹2L Bulk, ₹5L Large Bulk, ₹10L Mega Bulk, ₹10L+ Custom Business Enquiry) and full RFQ → Quotation → Order conversion.
3. **Dynamic Category Attributes**: Admin-configurable categories and attributes supporting distinct verticals such as **Meat** (cuts, weight, cold-chain/FSSAI) and **Clothing** (sizes, colours, MOQ per piece).
4. **Separated Services & Products**: Physical products and services use separate collections and workflows.
