import { z } from 'zod';

export const bulkPriceTierSchema = z.object({
  minQuantity: z.number().int().positive(),
  maxQuantity: z.number().int().positive().optional(),
  unitPrice: z.number().positive(),
});

export const productSchema = z.object({
  categoryId: z.string().min(1),
  subcategoryId: z.string().optional(),
  title: z.string().trim().min(3),
  description: z.string().trim().min(10),
  unit: z.string().trim().min(1),
  basePrice: z.number().positive(),
  moqQuantity: z.number().int().positive(),
  minOrderAmount: z.number().nonnegative().optional(),
  maxOrderCapacity: z.number().int().positive().optional(),
  bulkPriceTiers: z.array(bulkPriceTierSchema).default([]),
  gstRatePercent: z.number().min(0).max(28),
  isRfqEnabled: z.boolean().default(true),
});

export const rfqRequestSchema = z.object({
  productId: z.string().min(1),
  variantId: z.string().optional(),
  requestedQuantity: z.number().int().positive(),
  selectedAttributes: z.record(z.string()).default({}),
  targetUnitPrice: z.number().positive().optional(),
  notes: z.string().trim().max(1000).optional(),
});

export const quotationSchema = z.object({
  rfqId: z.string().min(1),
  quantity: z.number().int().positive(),
  unitPrice: z.number().positive(),
  discountAmount: z.number().nonnegative().default(0),
  gstRatePercent: z.number().min(0).max(28),
  packagingCharges: z.number().nonnegative().default(0),
  transportationCharges: z.number().nonnegative().default(0),
  deliveryTimelineDays: z.number().int().positive(),
  paymentTerms: z.string().trim().min(2),
  validUntil: z.string().min(1),
  notes: z.string().trim().optional(),
});
