import type { MediaAsset, TimestampISO } from './common';

export type AttributeInputType =
  | 'text'
  | 'number'
  | 'select'
  | 'multiselect'
  | 'color'
  | 'weight'
  | 'unit';

export interface Category {
  id: string;
  name: string;
  slug: string;
  parentId: string | null;
  level: number;
  segment: 'meat' | 'clothing' | 'services' | 'general';
  description?: string;
  image?: MediaAsset;
  isActive: boolean;
  sortOrder: number;
  requiresColdChain?: boolean;
  requiresFssai?: boolean;
  createdAt: TimestampISO;
  updatedAt: TimestampISO;
}

export interface CategoryAttributeOption {
  label: string;
  value: string;
  hexCode?: string;
}

export interface CategoryAttribute {
  id: string;
  categoryId: string;
  key: string;
  label: string;
  inputType: AttributeInputType;
  isRequired: boolean;
  isVariantAxis: boolean;
  isFilterable: boolean;
  unit?: string;
  options: CategoryAttributeOption[];
  sortOrder: number;
  createdAt: TimestampISO;
  updatedAt: TimestampISO;
}
