import { z } from 'zod';

export const businessTypeSchema = z.enum(['manufacturer', 'trader', 'wholesaler', 'distributor']);

export const sellerOnboardingSchema = z.object({
  businessName: z.string().trim().min(2),
  businessType: businessTypeSchema,
  gstNumber: z.string().trim().optional(),
  panNumber: z.string().trim().optional(),
  fssaiNumber: z.string().trim().optional(),
  monthlyCapacityDescription: z.string().trim().optional(),
});

export const storeProfileSchema = z.object({
  storeName: z.string().trim().min(2),
  description: z.string().trim().min(10),
  city: z.string().trim().min(2),
  state: z.string().trim().min(2),
  businessType: businessTypeSchema,
  minOrderAmount: z.number().nonnegative().optional(),
  maxOrderCapacityDescription: z.string().trim().optional(),
});
