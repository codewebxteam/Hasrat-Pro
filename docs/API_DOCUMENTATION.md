# Cloud Functions & Service API Documentation (Foundation)

All privileged operations run through Firebase Cloud Functions (`functions/src/`) rather than direct client Firestore writes.

## Planned Callable / HTTP Endpoints

| Domain | Function Name | Caller | Purpose |
|---|---|---|---|
| `auth` | `registerUserRole` | Authenticated User | Assign initial `buyer` or `seller` role on signup |
| `auth` | `switchActiveRole` | Authenticated User | Switch `activeRole` if user holds that role |
| `auth` | `provisionAdminUser` | `super_admin` | Set Firebase Custom Claims & create `adminUsers` doc |
| `sellers` | `submitSellerOnboarding` | Seller | Submit business profile & KYC for review |
| `sellers` | `reviewSellerVerification` | `verification_admin` | Approve/reject seller, activate `stores/{storeId}`, log audit |
| `orders` | `createMultiVendorOrder` | Buyer | Atomic checkout: validate prices/MOQ/stock, create `ParentOrder` + N `VendorOrder` + N `Invoice` + N `Shipment` |
| `orders` | `updateVendorOrderStatus` | Seller / Ops Admin | Transition vendor order lifecycle independently |
| `rfq` | `submitRfq` | Buyer | Create RFQ and notify target seller |
| `quotations` | `submitQuotation` | Seller | Create formal quotation with GST, packaging, transport |
| `quotations` | `acceptQuotation` | Buyer | Accept valid quotation and atomically create order |
| `imagekit` | `getImageKitUploadAuth` | Authenticated User | Generate short-lived `{ token, expire, signature }` using backend private key |
| `imagekit` | `cleanupOrphanedMedia` | Trigger / Admin | Delete unused ImageKit files on product/doc update or delete |
| `payments` | `recordPaymentVerification` | Webhook / `finance_admin` | Update `payments` & `vendorOrders.paymentAllocationStatus` |
