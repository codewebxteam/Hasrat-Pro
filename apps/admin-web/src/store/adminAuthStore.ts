import { create } from 'zustand';
import type { AdminUser } from '@marketplace/shared';

interface AdminAuthState {
  admin: AdminUser | null;
  isLoading: boolean;
  setAdmin: (admin: AdminUser | null) => void;
  setLoading: (isLoading: boolean) => void;
}

export const useAdminAuthStore = create<AdminAuthState>((set) => ({
  admin: null,
  isLoading: true,
  setAdmin: (admin) => set({ admin }),
  setLoading: (isLoading) => set({ isLoading }),
}));
