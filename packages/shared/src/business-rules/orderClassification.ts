import { DEFAULT_ORDER_THRESHOLDS } from '../constants';
import type { OrderClassification, OrderThresholdConfig } from '../types';

/**
 * Classifies an order amount using admin-configurable thresholds.
 * Defaults:
 * - >= ₹10,00,000 -> custom_business_enquiry (above ₹10L) or mega_bulk (at ₹10L)
 * - >= ₹5,00,000  -> large_bulk
 * - >= ₹2,00,000  -> bulk
 * - >= ₹1,00,000  -> wholesale
 * - <  ₹1,00,000  -> standard
 */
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
