import type { TimestampISO } from './common';

export interface CartItem {
  id: string;
  productId: string;
  variantId?: string;
  sellerId: string;
  storeId: string;
  storeName: string;
  productTitle: string;
  variantTitle?: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  lineSubtotal: number;
  imageUrl?: string;
  addedAt: TimestampISO;
}

export interface Cart {
  buyerId: string;
  items: CartItem[];
  updatedAt: TimestampISO;
}

export interface WishlistItem {
  id: string;
  buyerId: string;
  productId: string;
  sellerId: string;
  storeId: string;
  addedAt: TimestampISO;
}
