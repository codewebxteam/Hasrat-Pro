import type { AdminRole, PlatformRole } from '../types';

export const PLATFORM_ROLES: readonly PlatformRole[] = ['buyer', 'seller'] as const;

export const ADMIN_ROLES: readonly AdminRole[] = [
  'super_admin',
  'operations_admin',
  'verification_admin',
  'finance_admin',
  'catalogue_admin',
] as const;

export const ADMIN_ROLE_LABELS: Record<AdminRole, string> = {
  super_admin: 'Super Admin',
  operations_admin: 'Operations Admin',
  verification_admin: 'Verification Admin',
  finance_admin: 'Finance Admin',
  catalogue_admin: 'Catalogue Admin',
};
