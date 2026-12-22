export type PlatformRole = 'buyer' | 'seller';

export type AccountStatus = 'active' | 'suspended' | 'pending_verification' | 'deactivated';

export interface UserAccount {
  uid: string;
  name: string;
  email?: string;
  phone?: string;
  avatar?: string;
  roles: PlatformRole[];
  activeRole: PlatformRole;
  accountStatus: AccountStatus;
  defaultAddressId?: string;
  createdAt: string;
  updatedAt: string;
}

export type OrderClassification =
  | 'standard'
  | 'wholesale'
  | 'bulk'
  | 'large_bulk'
  | 'mega_bulk'
  | 'custom_business_enquiry';

export interface OrderThresholdConfig {
  wholesaleMinAmount: number;
  bulkMinAmount: number;
  largeBulkMinAmount: number;
  megaBulkMinAmount: number;
  currency: 'INR';
}

export const DEFAULT_ORDER_THRESHOLDS: OrderThresholdConfig = {
  wholesaleMinAmount: 100_000,
  bulkMinAmount: 200_000,
  largeBulkMinAmount: 500_000,
  megaBulkMinAmount: 1_000_000,
  currency: 'INR',
};

export const IMAGEKIT_FOLDERS = {
  USERS: 'marketplace/users',
  SELLER_LOGOS: 'marketplace/sellers/logos',
  SELLER_DOCUMENTS: 'marketplace/sellers/documents',
  SELLER_FACTORY: 'marketplace/sellers/factory',
  PRODUCT_IMAGES: 'marketplace/products/images',
  PRODUCT_VIDEOS: 'marketplace/products/videos',
  CATEGORIES: 'marketplace/categories',
  BANNERS: 'marketplace/banners',
  SERVICES: 'marketplace/services',
} as const;

export function classifyOrderAmount(
  amount: number,
  thresholds: OrderThresholdConfig = DEFAULT_ORDER_THRESHOLDS,
): OrderClassification {
  if (amount > thresholds.megaBulkMinAmount) {
    return 'custom_business_enquiry';
  }
  if (amount >= thresholds.megaBulkMinAmount) {
    return 'mega_bulk';
  }
  if (amount >= thresholds.largeBulkMinAmount) {
    return 'large_bulk';
  }
  if (amount >= thresholds.bulkMinAmount) {
    return 'bulk';
  }
  if (amount >= thresholds.wholesaleMinAmount) {
    return 'wholesale';
  }
  return 'standard';
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount);
}
