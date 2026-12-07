import type { Address, CurrencyCode, TimestampISO } from './common';

export type RfqStatus =
  | 'submitted'
  | 'under_review'
  | 'quoted'
  | 'accepted'
  | 'rejected'
  | 'expired'
  | 'cancelled';

export interface RfqRequest {
  id: string;
  rfqNumber: string;
  buyerId: string;
  sellerId: string;
  storeId: string;
  productId: string;
  variantId?: string;
  requestedQuantity: number;
  unit: string;
  selectedAttributes: Record<string, string>;
  targetUnitPrice?: number;
  deliveryAddress: Pick<Address, 'city' | 'state' | 'postalCode' | 'country'>;
  notes?: string;
  status: RfqStatus;
  expiresAt?: TimestampISO;
  createdAt: TimestampISO;
  updatedAt: TimestampISO;
}

export type QuotationStatus =
  | 'sent'
  | 'revised'
  | 'accepted'
  | 'rejected'
  | 'expired';

export interface Quotation {
  id: string;
  quotationNumber: string;
  rfqId: string;
  buyerId: string;
  sellerId: string;
  storeId: string;
  productId: string;
  variantId?: string;
  currency: CurrencyCode;
  quantity: number;
  unit: string;
  unitPrice: number;
  discountAmount: number;
  taxAmount: number;
  gstRatePercent: number;
  packagingCharges: number;
  transportationCharges: number;
  totalAmount: number;
  deliveryTimelineDays: number;
  paymentTerms: string;
  validUntil: TimestampISO;
  notes?: string;
  status: QuotationStatus;
  acceptedAt?: TimestampISO;
  resultingOrderId?: string;
  createdAt: TimestampISO;
  updatedAt: TimestampISO;
}
