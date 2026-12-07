import type { OrderThresholdConfig, OrderStatus } from '../types';

export const PRIMARY_ORDER_LIFECYCLE: readonly OrderStatus[] = [
  'pending',
  'confirmed',
  'processing',
  'packed',
  'dispatched',
  'in_transit',
  'delivered',
] as const;

export const EXCEPTION_ORDER_STATUSES: readonly OrderStatus[] = [
  'rejected',
  'cancelled',
  'partially_fulfilled',
  'return_requested',
  'returned',
  'refund_pending',
  'refunded',
] as const;

export const DEFAULT_ORDER_THRESHOLDS: OrderThresholdConfig = {
  wholesaleMinAmount: 100_000, // ₹1,00,000
  bulkMinAmount: 200_000, // ₹2,00,000
  largeBulkMinAmount: 500_000, // ₹5,00,000
  megaBulkMinAmount: 1_000_000, // ₹10,00,000
  currency: 'INR',
};
