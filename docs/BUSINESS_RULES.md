# Business Rules & Workflows

## 1. Authentication & Role Separation
- **Buyer & Seller in One App**: Users register via mobile number or email and choose an initial role (`buyer` or `seller`).
- **Dual-Role Support**: A single `users/{uid}` account can hold both `buyer` and `seller` in `roles[]` (tracked in `userRoles/`). Users can switch `activeRole` after login.
- **Seller Activation Gate**: A seller cannot publish products or accept orders until `sellerProfiles/{sellerId}.verificationStatus === 'approved'` by a `verification_admin` or `super_admin`.
- **Admin Provisioning**: Admin accounts cannot be created via public signup. They are provisioned via backend scripts/Cloud Functions with Firebase Custom Claims (`isAdmin: true`, `adminRole`).

## 2. Dynamic Category & Attribute Rules
- Categories and attributes are **never hardcoded** in UI logic.
- **Meat Segment**: Supports cuts (e.g., Chicken Curry Cut, Boneless, Mutton Keema), weight units (`kg` / `pieces`), cold-chain flags (`requiresColdChain`), and FSSAI compliance (`requiresFssai`).
- **Clothing Segment**: Supports sizes (`S, M, L, XL`), multi-colour palettes, MOQ per piece, and bulk pricing tiers.
- Admins manage categories and `categoryAttributes` from `apps/admin-web`.

## 3. Wholesale Order Classification & MOQ Rules
- **Configurable Order Thresholds** (stored in `appSettings/platform_config.orderThresholds`):
  - `>= ₹1,00,000`: **Wholesale Order**
  - `>= ₹2,00,000`: **Bulk Order**
  - `>= ₹5,00,000`: **Large Bulk Order**
  - `>= ₹10,00,000`: **Mega Bulk Order**
  - `> ₹10,00,000`: **Custom Business Enquiry**
- **Separate MOQ & Minimum Order Amount**:
  - A product can enforce `moqQuantity` (e.g. 100 pieces) AND/OR `minOrderAmount` (e.g. ₹25,000 or ₹1,00,000) independently via `validateMoqAndMinAmount()`.

## 4. RFQ & Quotation Workflow
1. **Buyer Request**: Buyer selects product, variant/attributes, quantity, and delivery city/pincode, then submits an `rfqs` document (separate from cart checkout).
2. **Seller Notification**: Target seller receives a notification.
3. **Seller Quotation**: Seller creates a `quotations` document with unit price, discount, GST, packaging charges, transportation charges, delivery timeline (days), payment terms, and `validUntil`.
4. **Buyer Comparison & Acceptance**: Buyer compares quotations and accepts one.
5. **Order Creation**: Acceptance invokes a Cloud Function that atomically validates validity, reserves inventory, and creates a `ParentOrder` + `VendorOrder` + `Invoice` + `Shipment`.

## 5. Multi-Vendor Cart & Order Splitting
- A buyer can add items from multiple sellers (e.g., Merchant A in Surat, Merchant B in Delhi, Merchant C in Tiruppur) into a single cart.
- At checkout, a Cloud Function:
  1. Groups cart items by `sellerId`.
  2. Validates prices, MOQ, and stock atomically inside a Firestore transaction.
  3. Creates **one `orders/{parentOrderId}`** for the checkout reference (`grandTotal`).
  4. Creates **N independent `vendorOrders/{vendorOrderId}`**, **N `invoices/{invoiceId}`**, and **N `shipments/{shipmentId}`** (one set per seller).
- **Fault Isolation**: If Seller A cancels or delays their `vendorOrder`, Seller B and Seller C's `vendorOrders` remain unaffected.

## 6. Order Status Lifecycle
- Primary flow: `pending` → `confirmed` → `processing` → `packed` → `dispatched` → `in_transit` → `delivered`
- Exception statuses: `rejected`, `cancelled`, `partially_fulfilled`, `return_requested`, `returned`, `refund_pending`, `refunded`.

## 7. Security & Financial Integrity
- Price/tax/grandTotal calculations are always recomputed and verified on the backend (Cloud Functions).
- Invoice numbers are generated server-side only.
- Clients cannot directly mutate `payments` status, `invoices`, `inventory` counts, or `auditLogs`.
- Every privileged admin action writes an immutable record to `auditLogs`.
