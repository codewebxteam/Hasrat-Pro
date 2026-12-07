import type { CurrencyCode, MediaAsset, TimestampISO } from './common';

export type AdminRole =
  | 'super_admin'
  | 'operations_admin'
  | 'verification_admin'
  | 'finance_admin'
  | 'catalogue_admin';

export interface AdminUser {
  uid: string;
  email: string;
  name: string;
  role: AdminRole;
  permissions: string[];
  isActive: boolean;
  lastLoginAt?: TimestampISO;
  createdAt: TimestampISO;
  updatedAt: TimestampISO;
}

export interface OrderThresholdConfig {
  wholesaleMinAmount: number; // default 100000
  bulkMinAmount: number; // default 200000
  largeBulkMinAmount: number; // default 500000
  megaBulkMinAmount: number; // default 1000000
  currency: CurrencyCode;
}

export interface AppSettings {
  id: 'platform_config';
  orderThresholds: OrderThresholdConfig;
  defaultGstPercent: number;
  quotationDefaultValidityDays: number;
  requireSellerApprovalBeforeListing: boolean;
  requireProductApprovalBeforePublish: boolean;
  updatedBy: string;
  updatedAt: TimestampISO;
}

export interface AuditLog {
  id: string;
  actorUid: string;
  actorRole: AdminRole | 'system';
  action: string;
  targetCollection: string;
  targetId: string;
  metadata?: Record<string, unknown>;
  createdAt: TimestampISO;
}

export interface Banner {
  id: string;
  title: string;
  image: MediaAsset;
  targetType: 'category' | 'store' | 'product' | 'external' | 'none';
  targetId?: string;
  sortOrder: number;
  isActive: boolean;
  startsAt?: TimestampISO;
  endsAt?: TimestampISO;
  createdAt: TimestampISO;
}

export interface Coupon {
  id: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  minOrderAmount: number;
  maxDiscountAmount?: number;
  isActive: boolean;
  startsAt: TimestampISO;
  endsAt: TimestampISO;
  createdAt: TimestampISO;
}

export interface Review {
  id: string;
  buyerId: string;
  sellerId: string;
  storeId: string;
  productId?: string;
  vendorOrderId: string;
  rating: 1 | 2 | 3 | 4 | 5;
  comment?: string;
  status: 'published' | 'hidden' | 'flagged';
  createdAt: TimestampISO;
}

export interface NotificationItem {
  id: string;
  recipientUid: string;
  recipientRole: 'buyer' | 'seller' | 'admin';
  title: string;
  body: string;
  category: 'order' | 'rfq' | 'quotation' | 'verification' | 'payment' | 'system';
  referenceId?: string;
  isRead: boolean;
  createdAt: TimestampISO;
}
