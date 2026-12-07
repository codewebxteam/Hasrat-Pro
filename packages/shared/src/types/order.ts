import type { Address, CurrencyCode, TimestampISO } from './common';

export type OrderClassification =
  | 'standard'
  | 'wholesale'
  | 'bulk'
  | 'large_bulk'
  | 'mega_bulk'
  | 'custom_business_enquiry';

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'packed'
  | 'dispatched'
  | 'in_transit'
  | 'delivered'
  | 'rejected'
  | 'cancelled'
  | 'partially_fulfilled'
  | 'return_requested'
  | 'returned'
  | 'refund_pending'
  | 'refunded';

export type OrderSource = 'cart_checkout' | 'rfq_quotation';

export interface OrderLineItem {
  productId: string;
  variantId?: string;
  title: string;
  variantTitle?: string;
  sku?: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  discountAmount: number;
  taxableAmount: number;
  gstRatePercent: number;
  gstAmount: number;
  lineTotal: number;
}

export interface ParentOrder {
  id: string;
  orderNumber: string;
  buyerId: string;
  source: OrderSource;
  rfqId?: string;
  quotationId?: string;
  vendorOrderIds: string[];
  currency: CurrencyCode;
  subtotal: number;
  totalDiscount: number;
  totalTax: number;
  totalPackagingCharges: number;
  totalShippingCharges: number;
  grandTotal: number;
  classification: OrderClassification;
  deliveryAddress: Omit<Address, 'userId' | 'createdAt' | 'updatedAt' | 'isDefault'>;
  paymentStatus: 'pending' | 'partial' | 'paid' | 'failed' | 'refunded';
  orderStatus: OrderStatus;
  couponCode?: string;
  createdAt: TimestampISO;
  updatedAt: TimestampISO;
}

export interface VendorOrder {
  id: string;
  vendorOrderNumber: string;
  parentOrderId: string;
  buyerId: string;
  sellerId: string;
  storeId: string;
  storeName: string;
  items: OrderLineItem[];
  currency: CurrencyCode;
  subtotal: number;
  discountAmount: number;
  taxAmount: number;
  packagingCharges: number;
  shippingCharges: number;
  vendorTotal: number;
  classification: OrderClassification;
  paymentAllocationStatus: 'pending' | 'authorized' | 'settled' | 'refunded';
  invoiceId?: string;
  shipmentId?: string;
  packingStatus: 'not_started' | 'packing' | 'packed';
  orderStatus: OrderStatus;
  cancellationReason?: string;
  createdAt: TimestampISO;
  updatedAt: TimestampISO;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  parentOrderId: string;
  vendorOrderId: string;
  buyerId: string;
  sellerId: string;
  storeId: string;
  currency: CurrencyCode;
  subtotal: number;
  discountAmount: number;
  gstAmount: number;
  packagingCharges: number;
  shippingCharges: number;
  totalAmount: number;
  status: 'issued' | 'paid' | 'void' | 'refunded';
  issuedAt: TimestampISO;
  dueAt?: TimestampISO;
  pdfUrl?: string;
}

export interface Shipment {
  id: string;
  parentOrderId: string;
  vendorOrderId: string;
  buyerId: string;
  sellerId: string;
  carrierName?: string;
  trackingNumber?: string;
  transportBookingRef?: string;
  vehicleDetails?: string;
  estimatedDeliveryAt?: TimestampISO;
  dispatchedAt?: TimestampISO;
  deliveredAt?: TimestampISO;
  status: 'pending_pickup' | 'dispatched' | 'in_transit' | 'out_for_delivery' | 'delivered' | 'failed';
  updatedAt: TimestampISO;
  createdAt: TimestampISO;
}

export interface PaymentRecord {
  id: string;
  parentOrderId: string;
  vendorOrderId?: string;
  buyerId: string;
  sellerId?: string;
  currency: CurrencyCode;
  amount: number;
  method: 'upi' | 'bank_transfer' | 'card' | 'netbanking' | 'credit_terms' | 'manual_verification';
  gatewayProvider?: string;
  gatewayTransactionId?: string;
  status: 'initiated' | 'pending_verification' | 'succeeded' | 'failed' | 'refunded';
  createdAt: TimestampISO;
  updatedAt: TimestampISO;
}
