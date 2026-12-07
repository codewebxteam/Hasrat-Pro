import { initializeApp } from 'firebase-admin/app';

initializeApp();

// Foundation placeholder exports for Firebase Cloud Functions.
// Domain modules will be wired here during feature implementation:
// - auth (custom claims, role assignment, admin provisioning)
// - sellers (verification workflow, store activation)
// - products (approval, inventory reservation)
// - orders (parent order checkout, vendor order splitting)
// - rfq & quotations (RFQ submission, quotation acceptance -> order creation)
// - payments & invoices (payment verification, server-generated invoice IDs)
// - shipping (dispatch, tracking updates)
// - imagekit (signed upload authentication & orphan cleanup)
// - notifications & admin audit logs

export * from './auth';
export * from './imagekit';
export * from './orders';
