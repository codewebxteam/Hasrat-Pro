# Authentication & Authorization Flow

## 1. Mobile App (Buyers & Sellers)
1. **Signup**:
   - User authenticates via Phone OTP or Email/Password using Firebase Auth.
   - Prompt: *"How do you want to use the platform?"* → **Buyer** or **Seller**.
   - Backend `onUserCreate` / callable function initializes `users/{uid}` and `userRoles/{uid_role}`.
2. **Buyer Onboarding**:
   - Complete name, basic profile, and delivery `addresses`.
   - Immediate access to `(buyer)` dashboard.
3. **Seller Onboarding**:
   - Complete basic profile, `sellerProfiles/{sellerId}` (business info, manufacturer/trader, GST/PAN/FSSAI, bank details, factory/warehouse address, capacity).
   - Upload KYC documents to ImageKit (`marketplace/sellers/documents`) via signed backend auth; metadata saved to `sellerDocuments`.
   - Status starts as `submitted` / `under_review`.
   - Once `verification_admin` approves, Cloud Function sets `isVerifiedBadge: true` on `stores/{storeId}` and activates Seller Dashboard.
4. **Role Switching**:
   - Users with both `buyer` and `seller` in `users/{uid}.roles` can toggle `activeRole` in Profile settings to switch between `(buyer)` and `(seller)` navigation stacks.

## 2. Admin Web Dashboard
- Admin accounts are created exclusively via secure backend provisioning.
- Firebase Auth Custom Claims carry `{ isAdmin: true, adminRole: 'super_admin' | 'operations_admin' | 'verification_admin' | 'finance_admin' | 'catalogue_admin' }`.
- Both Firestore Security Rules and Cloud Functions verify `request.auth.token.isAdmin === true` and check the specific `adminRole`.
