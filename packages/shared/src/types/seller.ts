import type { MediaAsset, TimestampISO } from './common';

export type BusinessType = 'manufacturer' | 'trader' | 'wholesaler' | 'distributor';

export type VerificationStatus =
  | 'draft'
  | 'submitted'
  | 'under_review'
  | 'approved'
  | 'rejected'
  | 'resubmission_required';

export interface BankDetails {
  accountHolderName: string;
  bankName: string;
  accountNumberLast4: string;
  ifscCode: string;
  isVerified: boolean;
}

export interface SellerProfile {
  sellerId: string;
  uid: string;
  businessName: string;
  businessType: BusinessType;
  gstNumber?: string;
  panNumber?: string;
  fssaiNumber?: string;
  factoryAddressId?: string;
  warehouseAddressId?: string;
  bankDetails?: BankDetails;
  monthlyCapacityDescription?: string;
  verificationStatus: VerificationStatus;
  rejectionReason?: string;
  verifiedAt?: TimestampISO;
  verifiedBy?: string;
  createdAt: TimestampISO;
  updatedAt: TimestampISO;
}

export type SellerDocumentType =
  | 'gst_certificate'
  | 'pan_card'
  | 'bank_cancelled_cheque'
  | 'factory_license'
  | 'fssai_license'
  | 'trade_license'
  | 'other';

export interface SellerDocument {
  id: string;
  sellerId: string;
  uid: string;
  documentType: SellerDocumentType;
  documentNumber?: string;
  asset: MediaAsset;
  verificationStatus: 'pending' | 'verified' | 'rejected';
  reviewNotes?: string;
  reviewedBy?: string;
  reviewedAt?: TimestampISO;
  createdAt: TimestampISO;
}

export interface Store {
  storeId: string;
  sellerId: string;
  uid: string;
  storeName: string;
  slug: string;
  description: string;
  logo?: MediaAsset;
  banner?: MediaAsset;
  city: string;
  state: string;
  businessType: BusinessType;
  verificationStatus: VerificationStatus;
  isVerifiedBadge: boolean;
  isActive: boolean;
  ratingAverage: number;
  reviewCount: number;
  minOrderAmount?: number;
  maxOrderCapacityDescription?: string;
  categories: string[];
  createdAt: TimestampISO;
  updatedAt: TimestampISO;
}
