import type { CartItem } from '../types';

export interface VendorCartGroup {
  sellerId: string;
  storeId: string;
  storeName: string;
  items: CartItem[];
  subtotal: number;
}

/**
 * Groups multi-vendor cart items by sellerId so a single parent checkout
 * produces independent vendorOrders, invoices, and shipments per seller.
 */
export function groupCartItemsBySeller(items: CartItem[]): VendorCartGroup[] {
  const grouped = new Map<string, VendorCartGroup>();

  for (const item of items) {
    const existing = grouped.get(item.sellerId);
    if (existing) {
      existing.items.push(item);
      existing.subtotal += item.lineSubtotal;
    } else {
      grouped.set(item.sellerId, {
        sellerId: item.sellerId,
        storeId: item.storeId,
        storeName: item.storeName,
        items: [item],
        subtotal: item.lineSubtotal,
      });
    }
  }

  return Array.from(grouped.values());
}
