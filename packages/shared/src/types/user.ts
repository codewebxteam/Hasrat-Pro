import type { TimestampISO } from './common';

export type PlatformRole = 'buyer' | 'seller';

export type AccountStatus = 'active' | 'suspended' | 'pending_verification' | 'deactivated';

export interface UserAccount {
  uid: string;
  name: string;
  email?: string;
  phone?: string;
  avatar?: string;
  roles: PlatformRole[];
  activeRole: PlatformRole;
  accountStatus: AccountStatus;
  defaultAddressId?: string;
  createdAt: TimestampISO;
  updatedAt: TimestampISO;
}

export interface UserRoleRecord {
  id: string;
  uid: string;
  role: PlatformRole;
  status: 'active' | 'pending' | 'suspended' | 'revoked';
  grantedAt: TimestampISO;
  grantedBy?: string;
}
