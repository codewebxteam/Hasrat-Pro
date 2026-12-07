# Cloud Firestore Database Schema

All collection names are defined in `packages/shared/src/constants/collections.ts`, and TypeScript interfaces live in `packages/shared/src/types/`.

> **Conventions**:
> - All timestamps are stored as Firestore `Timestamp` (represented as `TimestampISO` in shared client DTOs) using `serverTimestamp()` on writes.
> - Sensitive documents (KYC, GST, bank details) are stored in access-controlled collections (`sellerDocuments`, `sellerProfiles`) and never duplicated into public `stores` documents.
> - Currency defaults to `INR`.

---

## 1. Identity & Roles

### `users/{uid}`
| Field | Type | Description |
|---|---|---|
| `uid` | `string` | Firebase Auth UID |
| `name` | `string` | Display name |
| `email` | `string?` | Email address |
| `phone` | `string?` | E.164 phone number |
| `avatar` | `string?` | ImageKit URL |
| `roles` | `Array<'buyer' \| 'seller'>` | Granted platform roles |
| `activeRole` | `'buyer' \| 'seller'` | Current active mobile dashboard |
| `accountStatus` | `'active' \| 'suspended' \| 'pending_verification' \| 'deactivated'` | Account state |
| `defaultAddressId` | `string?` | Default address reference |
| `createdAt` | `Timestamp` | Server timestamp |
| `updatedAt` | `Timestamp` | Server timestamp |

### `userRoles/{roleRecordId}`
| Field | Type | Description |
|---|---|---|
| `id` | `string` | Document ID |
| `uid` | `string` | User UID |
| `role` | `'buyer' \| 'seller'` | Role name |
| `status` | `'active' \| 'pending' \| 'suspended' \| 'revoked'` | Role status |
| `grantedAt` | `Timestamp` | Server timestamp |
| `grantedBy` | `string?` | Admin UID or `'system'` |

### `addresses/{addressId}`
| Field | Type | Description |
|---|---|---|
| `id` | `string` | Document ID |
| `userId` | `string` | Owner UID |
| `label` | `string` | e.g., "Main Warehouse", "Home" |
| `recipientName` | `string` | Contact name |
| `phone` | `string` | Contact phone |
| `line1`, `line2?`, `landmark?`, `city`, `state`, `postalCode`, `country` | `string` | Postal address |
| `addressType` | `'delivery' \| 'billing' \| 'warehouse' \| 'factory'` | Address purpose |
| `isDefault` | `boolean` | Default flag |

---

## 2. Seller Onboarding & Stores

### `sellerProfiles/{sellerId}`
| Field | Type | Description |
|---|---|---|
| `sellerId` | `string` | Unique seller ID |
| `uid` | `string` | Owner Firebase UID |
| `businessName` | `string` | Registered legal/trade name |
| `businessType` | `'manufacturer' \| 'trader' \| 'wholesaler' \| 'distributor'` | Seller type |
| `gstNumber`, `panNumber`, `fssaiNumber` | `string?` | Tax & compliance IDs |
| `factoryAddressId`, `warehouseAddressId` | `string?` | References to `addresses` |
| `bankDetails` | `{ accountHolderName, bankName, accountNumberLast4, ifscCode, isVerified }` | Masked bank metadata |
| `monthlyCapacityDescription` | `string?` | Production/supply capacity |
| `verificationStatus` | `'draft' \| 'submitted' \| 'under_review' \| 'approved' \| 'rejected' \| 'resubmission_required'` | KYC state |
| `verifiedAt`, `verifiedBy`, `rejectionReason` | `Timestamp? / string?` | Audit metadata |

### `sellerDocuments/{docId}` (Private – Owner Seller & Verification Admin only)
| Field | Type | Description |
|---|---|---|
| `id` | `string` | Document ID |
| `sellerId` | `string` | Seller reference |
| `uid` | `string` | Owner UID |
| `documentType` | `'gst_certificate' \| 'pan_card' \| 'bank_cancelled_cheque' \| 'factory_license' \| 'fssai_license' \| 'trade_license' \| 'other'` | Document kind |
| `documentNumber` | `string?` | Optional ID number |
| `asset` | `MediaAsset` | ImageKit fileId, URL, thumbnailUrl |
| `verificationStatus` | `'pending' \| 'verified' \| 'rejected'` | Review status |

### `stores/{storeId}` (Publicly readable when active)
| Field | Type | Description |
|---|---|---|
| `storeId` | `string` | Store ID |
| `sellerId` | `string` | Seller reference |
| `uid` | `string` | Owner UID |
| `storeName`, `slug`, `description` | `string` | Public store info |
| `logo?`, `banner?` | `MediaAsset` | ImageKit assets |
| `city`, `state` | `string` | Store location |
| `businessType` | `'manufacturer' \| 'trader' \| 'wholesaler' \| 'distributor'` | Displayed on store |
| `isVerifiedBadge` | `boolean` | Set by backend upon KYC approval |
| `isActive` | `boolean` | Store visibility |
| `ratingAverage`, `reviewCount` | `number` | Aggregated ratings |
| `minOrderAmount?`, `maxOrderCapacityDescription?` | `number? / string?` | B2B order limits |
| `categories` | `string[]` | Category IDs |

---

## 3. Dynamic Categories, Products, Variants & Services

### `categories/{categoryId}`
- `id`, `name`, `slug`, `parentId` (`null` for root), `level`, `segment` (`'meat' | 'clothing' | 'services' | 'general'`), `image?`, `isActive`, `sortOrder`, `requiresColdChain?`, `requiresFssai?`.

### `categoryAttributes/{attributeId}`
- `id`, `categoryId`, `key`, `label`, `inputType` (`'text' | 'number' | 'select' | 'multiselect' | 'color' | 'weight' | 'unit'`), `isRequired`, `isVariantAxis`, `isFilterable`, `unit?`, `options: [{ label, value, hexCode? }]`, `sortOrder`.

### `products/{productId}`
- `id`, `sellerId`, `storeId`, `categoryId`, `subcategoryId?`, `title`, `slug`, `skuCode?`, `description`, `unit` (`piece`, `kg`, etc.), `currency` (`INR`), `basePrice`, `moqQuantity`, `minOrderAmount?`, `maxOrderCapacity?`, `bulkPriceTiers: [{ minQuantity, maxQuantity?, unitPrice }]`, `gstRatePercent`, `attributes: Record<string, unknown>`, `images: MediaAsset[]`, `videos: MediaAsset[]`, `isFeatured`, `isRfqEnabled`, `status`, `ratingAverage`, `reviewCount`.

### `productVariants/{variantId}`
- `id`, `productId`, `sellerId`, `sku`, `title`, `attributes: Record<string, string>`, `priceOverride?`, `moqOverride?`, `image?`, `isActive`.

### `inventory/{inventoryId}`
- `id`, `productId`, `variantId?`, `sellerId`, `availableQuantity`, `reservedQuantity`, `lowStockThreshold`, `updatedAt`. (Updated exclusively by Cloud Functions inside transactions.)

### `services/{serviceId}`
- `id`, `sellerId`, `storeId`, `categoryId`, `title`, `description`, `pricingModel` (`'fixed' | 'hourly' | 'per_unit' | 'quote_based'`), `basePrice?`, `currency`, `serviceAreas: string[]`, `images: MediaAsset[]`, `status`.

---

## 4. Cart, Wishlist, RFQ & Quotations

### `carts/{buyerId}`
- `buyerId`, `items: CartItem[]` (each with `productId`, `variantId?`, `sellerId`, `storeId`, `quantity`, `unitPrice`, `lineSubtotal`), `updatedAt`.

### `wishlists/{wishlistId}`
- `id`, `buyerId`, `productId`, `sellerId`, `storeId`, `addedAt`.

### `rfqs/{rfqId}`
- `id`, `rfqNumber`, `buyerId`, `sellerId`, `storeId`, `productId`, `variantId?`, `requestedQuantity`, `unit`, `selectedAttributes`, `targetUnitPrice?`, `deliveryAddress`, `notes?`, `status` (`submitted | under_review | quoted | accepted | rejected | expired | cancelled`), `expiresAt?`.

### `quotations/{quotationId}`
- `id`, `quotationNumber`, `rfqId`, `buyerId`, `sellerId`, `storeId`, `productId`, `variantId?`, `currency`, `quantity`, `unit`, `unitPrice`, `discountAmount`, `taxAmount`, `gstRatePercent`, `packagingCharges`, `transportationCharges`, `totalAmount`, `deliveryTimelineDays`, `paymentTerms`, `validUntil`, `status` (`sent | revised | accepted | rejected | expired`), `resultingOrderId?`.

---

## 5. Multi-Vendor Orders, Invoices, Shipments & Payments

### `orders/{parentOrderId}` (Parent Checkout Reference)
- `id`, `orderNumber`, `buyerId`, `source` (`'cart_checkout' | 'rfq_quotation'`), `rfqId?`, `quotationId?`, `vendorOrderIds: string[]`, `currency`, `subtotal`, `totalDiscount`, `totalTax`, `totalPackagingCharges`, `totalShippingCharges`, `grandTotal`, `classification` (`standard | wholesale | bulk | large_bulk | mega_bulk | custom_business_enquiry`), `deliveryAddress`, `paymentStatus`, `orderStatus`, `couponCode?`.

### `vendorOrders/{vendorOrderId}` (Independent Seller Order)
- `id`, `vendorOrderNumber`, `parentOrderId`, `buyerId`, `sellerId`, `storeId`, `storeName`, `items: OrderLineItem[]`, `currency`, `subtotal`, `discountAmount`, `taxAmount`, `packagingCharges`, `shippingCharges`, `vendorTotal`, `classification`, `paymentAllocationStatus`, `invoiceId?`, `shipmentId?`, `packingStatus`, `orderStatus`, `cancellationReason?`.

### `invoices/{invoiceId}`
- `id`, `invoiceNumber` (server-generated), `parentOrderId`, `vendorOrderId`, `buyerId`, `sellerId`, `storeId`, `currency`, `subtotal`, `discountAmount`, `gstAmount`, `packagingCharges`, `shippingCharges`, `totalAmount`, `status` (`issued | paid | void | refunded`), `issuedAt`, `pdfUrl?`.

### `shipments/{shipmentId}`
- `id`, `parentOrderId`, `vendorOrderId`, `buyerId`, `sellerId`, `carrierName?`, `trackingNumber?`, `transportBookingRef?`, `vehicleDetails?`, `estimatedDeliveryAt?`, `dispatchedAt?`, `deliveredAt?`, `status`.

### `payments/{paymentId}`
- `id`, `parentOrderId`, `vendorOrderId?`, `buyerId`, `sellerId?`, `currency`, `amount`, `method` (`upi | bank_transfer | card | netbanking | credit_terms | manual_verification`), `gatewayProvider?`, `gatewayTransactionId?`, `status`.

---

## 6. Engagement, Marketing & Admin

- **`reviews/{reviewId}`**: `buyerId`, `sellerId`, `storeId`, `productId?`, `vendorOrderId`, `rating` (1-5), `comment?`, `status`.
- **`notifications/{notificationId}`**: `recipientUid`, `recipientRole`, `title`, `body`, `category`, `referenceId?`, `isRead`, `createdAt`.
- **`banners/{bannerId}`**: `title`, `image: MediaAsset`, `targetType`, `targetId?`, `sortOrder`, `isActive`, `startsAt?`, `endsAt?`.
- **`coupons/{couponId}`**: `code`, `discountType`, `discountValue`, `minOrderAmount`, `maxDiscountAmount?`, `isActive`, `startsAt`, `endsAt`.
- **`adminUsers/{uid}`**: `uid`, `email`, `name`, `role`, `permissions`, `isActive`, `lastLoginAt?`.
- **`appSettings/platform_config`**: `orderThresholds`, `defaultGstPercent`, `quotationDefaultValidityDays`, `requireSellerApprovalBeforeListing`, `requireProductApprovalBeforePublish`, `updatedBy`, `updatedAt`.
- **`auditLogs/{logId}`**: `actorUid`, `actorRole`, `action`, `targetCollection`, `targetId`, `metadata?`, `createdAt`.
