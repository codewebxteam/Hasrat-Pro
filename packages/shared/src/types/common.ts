export type TimestampISO = string;

export type CurrencyCode = 'INR';

export interface MediaAsset {
  fileId: string;
  url: string;
  thumbnailUrl?: string;
  fileType: 'image' | 'video' | 'document';
  mimeType?: string;
  sizeBytes?: number;
  width?: number;
  height?: number;
  folder: string;
  createdAt: TimestampISO;
}

export interface Address {
  id: string;
  userId: string;
  label: string;
  recipientName: string;
  phone: string;
  line1: string;
  line2?: string;
  landmark?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  addressType: 'delivery' | 'billing' | 'warehouse' | 'factory';
  isDefault: boolean;
  createdAt: TimestampISO;
  updatedAt: TimestampISO;
}

export interface PaginationParams {
  limit: number;
  cursor?: string;
}

export interface ApiResult<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
  };
}
