# `@marketplace/functions`

Firebase Cloud Functions (Node.js 22 + TypeScript) for trusted backend operations:
- **Auth & Roles**: Buyer/Seller role assignment, custom claims, and secure admin provisioning.
- **Seller Onboarding**: Verification workflow, document review, and store activation.
- **Multi-Vendor Orders**: Atomic parent order checkout, vendor order splitting, inventory reservation, and independent vendor lifecycle updates.
- **RFQ & Quotations**: Quotation acceptance and conversion to orders.
- **Payments & Invoices**: Server-validated totals, payment state transitions, and server-generated invoice IDs.
- **ImageKit**: Signed upload authentication parameters (private key stays strictly on backend) and orphaned media cleanup.
- **Audit Logs**: Immutable logging for all admin actions.

## Running & Building
```bash
# Build once
pnpm build:functions

# Watch mode
pnpm dev:functions
```
