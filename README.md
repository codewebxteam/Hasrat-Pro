# Multi-Vendor B2B + B2C Marketplace Monorepo

A scalable Multi-Vendor B2B + B2C Marketplace built with **pnpm workspaces**, **React Native + Expo SDK 58**, **React + Vite + Tailwind CSS**, **Firebase (Auth, Firestore, Cloud Functions)**, and **ImageKit**.

## Monorepo Structure

```text
Hasrat-Development/
├── apps/
│   ├── mobile/          # React Native + Expo SDK 58 (Buyer & Seller app)
│   └── admin-web/       # React + Vite + Tailwind CSS (Admin Web Dashboard)
├── packages/
│   └── shared/          # Shared TypeScript types, Zod schemas, constants & business rules
├── functions/           # Firebase Cloud Functions (Node.js 22 + TypeScript)
├── firebase/            # firestore.rules, firestore.indexes.json, storage.rules, firebase.json
├── docs/                # PRD, DATABASE_SCHEMA, BUSINESS_RULES, AUTH_FLOW, API_DOCUMENTATION
├── .env.example
├── package.json
├── pnpm-workspace.yaml
└── tsconfig.base.json
```

## Prerequisites
- **Node.js** `>= 22.0.0`
- **pnpm** `>= 9.0.0` (e.g., `corepack enable` or `npm install -g pnpm`)
- **Expo Go (SDK 58)** on Android/iOS for mobile testing
- **Firebase CLI** (`npx firebase-tools@latest`) for emulators & deployment

## Installation

```bash
# Install all workspace dependencies
pnpm install

# Build the shared package first
pnpm build:shared
```

## Environment Setup
Copy `.env.example` values into:
- `apps/mobile/.env` (`EXPO_PUBLIC_*`)
- `apps/admin-web/.env` (`VITE_*`)
- `functions/.env` (`IMAGEKIT_PRIVATE_KEY`, etc. — backend only)

## Running Each Application Independently

### 1. Mobile Application (`apps/mobile`)
```bash
pnpm dev:mobile
# or: pnpm --filter @marketplace/mobile start
```

### 2. Admin Web Dashboard (`apps/admin-web`)
```bash
pnpm dev:admin
# or: pnpm --filter @marketplace/admin-web dev

# Production build
pnpm build:admin
```

### 3. Firebase Cloud Functions (`functions`)
```bash
pnpm build:functions
# Watch mode:
pnpm dev:functions
```

### 4. Typecheck Across All Workspaces
```bash
pnpm typecheck
```

## Documentation
- [Product Requirements (PRD)](./docs/PRD.md)
- [Database Schema](./docs/DATABASE_SCHEMA.md)
- [Business Rules & Workflows](./docs/BUSINESS_RULES.md)
- [Authentication Flow](./docs/AUTH_FLOW.md)
- [API & Cloud Functions](./docs/API_DOCUMENTATION.md)
