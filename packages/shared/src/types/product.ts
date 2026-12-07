import type { CurrencyCode, MediaAsset, TimestampISO } from './common';

export interface BulkPriceTier {
  minQuantity: number;
  maxQuantity?: number;
  unitPrice: number;
}

export type ProductStatus = 'draft' | 'pending_approval' | 'active' | 'inactive' | 'rejected';

export interface Product {
  id: string;
  sellerId: string;
  storeId: string;
  categoryId: string;
  subcategoryId?: string;
  title: string;
  slug: string;
  skuCode?: string;
  description: string;
  unit: string; // e.g. 'piece', 'kg', 'box'
  currency: CurrencyCode;
  basePrice: number;
  moqQuantity: number;
  minOrderAmount?: number;
  maxOrderCapacity?: number;
  bulkPriceTiers: BulkPriceTier[];
  gstRatePercent: number;
  attributes: Record<string, string | string[] | number | boolean>;
  images: MediaAsset[];
  videos: MediaAsset[];
  isFeatured: boolean;
  isRfqEnabled: boolean;
  status: ProductStatus;
  rejectionReason?: string;
  ratingAverage: number;
  reviewCount: number;
  createdAt: TimestampISO;
  updatedAt: TimestampISO;
}

export interface ProductVariant {
  id: string;
  productId: string;
  sellerId: string;
  sku: string;
  title: string;
  attributes: Record<string, string>; // e.g. { size: 'M', color: 'Navy' } or { cut: 'Curry Cut', weight: '1kg' }
  priceOverride?: number;
  moqOverride?: number;
  image?: MediaAsset;
  isActive: boolean;
  createdAt: TimestampISO;
  updatedAt: TimestampISO;
}

export interface InventoryRecord {
  id: string;
  productId: string;
  variantId?: string;
  sellerId: string;
  availableQuantity: number;
  reservedQuantity: number;
  lowStockThreshold: number;
  updatedAt: TimestampISO;
}

export interface ServiceItem {
  id: string;
  sellerId: string;
  storeId: string;
  categoryId: string;
  title: string;
  description: string;
  pricingModel: 'fixed' | 'hourly' | 'per_unit' | 'quote_based';
  basePrice?: number;
  currency: CurrencyCode;
  serviceAreas: string[];
  images: MediaAsset[];
  status: ProductStatus;
  createdAt: TimestampISO;
  updatedAt: TimestampISO;
}
