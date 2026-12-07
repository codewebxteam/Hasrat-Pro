import { z } from 'zod';

export const platformRoleSchema = z.enum(['buyer', 'seller']);

export const signupSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Enter a valid email address').optional(),
  phone: z.string().min(10, 'Enter a valid phone number').optional(),
  selectedRole: platformRoleSchema,
});

export const addressSchema = z.object({
  label: z.string().trim().min(1, 'Address label is required'),
  recipientName: z.string().trim().min(2),
  phone: z.string().trim().min(10),
  line1: z.string().trim().min(3),
  line2: z.string().trim().optional(),
  landmark: z.string().trim().optional(),
  city: z.string().trim().min(2),
  state: z.string().trim().min(2),
  postalCode: z.string().trim().min(4),
  country: z.string().trim().default('India'),
  addressType: z.enum(['delivery', 'billing', 'warehouse', 'factory']),
  isDefault: z.boolean().default(false),
});
