import { create } from 'zustand';
import {
  ROLE_ALLOWED_SECTIONS,
  type AdminRole,
  type AdminUser,
} from '@/shared';

const STORAGE_KEY = 'hasrat_pro_admin_session';

export interface DemoAdminAccount {
  uid: string;
  name: string;
  email: string;
  password: string;
  role: AdminRole;
  assignedCity?: string;
}

export const DEMO_ADMIN_ACCOUNTS: DemoAdminAccount[] = [
  {
    uid: 'adm-super-01',
    name: 'Hasrat Super Admin',
    email: 'super@hasratpro.in',
    password: 'password123',
    role: 'super_admin',
  },
  {
    uid: 'adm-doc-01',
    name: 'Dr. Control Desk (Lucknow)',
    email: 'doctors@hasratpro.in',
    password: 'password123',
    role: 'doctor_admin',
    assignedCity: 'Lucknow',
  },
  {
    uid: 'adm-prop-01',
    name: 'Property Desk Admin',
    email: 'property@hasratpro.in',
    password: 'password123',
    role: 'property_admin',
  },
  {
    uid: 'adm-cont-01',
    name: 'Contractors Desk Admin',
    email: 'contractors@hasratpro.in',
    password: 'password123',
    role: 'contractor_admin',
  },
  {
    uid: 'adm-shop-01',
    name: 'Wholesale & Shops Admin',
    email: 'shops@hasratpro.in',
    password: 'password123',
    role: 'wholesale_admin',
  },
];

function toAdminUser(account: DemoAdminAccount): AdminUser {
  const now = new Date().toISOString();
  return {
    uid: account.uid,
    name: account.name,
    email: account.email,
    role: account.role,
    assignedCity: account.assignedCity,
    permissions: ROLE_ALLOWED_SECTIONS[account.role],
    isActive: true,
    lastLoginAt: now,
    createdAt: now,
    updatedAt: now,
  };
}

function loadSavedAdmin(): AdminUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AdminUser;
  } catch {
    return null;
  }
}

interface AdminAuthState {
  admin: AdminUser | null;
  adminAccounts: DemoAdminAccount[];
  loginWithCredentials: (email: string, password: string) => { ok: boolean; error?: string };
  loginAsRole: (role: AdminRole) => void;
  logout: () => void;
  addAdminAccount: (input: Omit<DemoAdminAccount, 'uid'>) => void;
}

export const useAdminAuthStore = create<AdminAuthState>((set, get) => ({
  admin: loadSavedAdmin(),
  adminAccounts: DEMO_ADMIN_ACCOUNTS,

  loginWithCredentials: (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    const match = get().adminAccounts.find(
      (acc) => acc.email.toLowerCase() === normalizedEmail && acc.password === password,
    );
    if (!match) {
      return { ok: false, error: 'Invalid email or password. Use one of the demo role credentials below.' };
    }
    const user = toAdminUser(match);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    set({ admin: user });
    return { ok: true };
  },

  loginAsRole: (role) => {
    const match = get().adminAccounts.find((acc) => acc.role === role);
    if (!match) return;
    const user = toAdminUser(match);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    set({ admin: user });
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEY);
    set({ admin: null });
  },

  addAdminAccount: (input) => {
    const newAcc: DemoAdminAccount = {
      ...input,
      uid: `adm-${Date.now()}`,
    };
    set((s) => ({ adminAccounts: [newAcc, ...s.adminAccounts] }));
  },
}));
