export type AdminRole =
  | 'super_admin'
  | 'doctor_admin'
  | 'property_admin'
  | 'contractor_admin'
  | 'wholesale_admin';

export type AdminSectionKey =
  | 'overview'
  | 'doctors'
  | 'property'
  | 'contractors'
  | 'wholesale'
  | 'admins';

export const ADMIN_ROLE_LABELS: Record<AdminRole, string> = {
  super_admin: 'Super Admin',
  doctor_admin: 'Doctors & Clinics Admin',
  property_admin: 'Property & Real Estate Admin',
  contractor_admin: 'Contractors & Interior Admin',
  wholesale_admin: 'Shops & Manufacturers Admin',
};

export const ADMIN_ROLE_DESCRIPTIONS: Record<AdminRole, string> = {
  super_admin: 'Full platform control across Doctors, Property, Contractors, Wholesale & Admin Roles.',
  doctor_admin: 'Manage Hospitals, Clinics, Doctor Availability, Slots & Patient Token Bookings.',
  property_admin: 'Manage Residential/Commercial Properties, Plots & Site Visit Bookings.',
  contractor_admin: 'Manage Contractors, Interior Designers & Project Quote Requests.',
  wholesale_admin: 'Manage Dealers, Manufacturers, MOQ Catalogues, Orders & Quotations.',
};

export const ROLE_ALLOWED_SECTIONS: Record<AdminRole, AdminSectionKey[]> = {
  super_admin: ['overview', 'doctors', 'property', 'contractors', 'wholesale', 'admins'],
  doctor_admin: ['overview', 'doctors'],
  property_admin: ['overview', 'property'],
  contractor_admin: ['overview', 'contractors'],
  wholesale_admin: ['overview', 'wholesale'],
};

export function canAccessSection(role: AdminRole, section: AdminSectionKey): boolean {
  return ROLE_ALLOWED_SECTIONS[role].includes(section);
}

export interface AdminUser {
  uid: string;
  email: string;
  name: string;
  role: AdminRole;
  assignedCity?: string;
  permissions: AdminSectionKey[];
  isActive: boolean;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}
