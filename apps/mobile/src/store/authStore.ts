import { create } from 'zustand';
import type { PlatformRole, UserAccount } from '@marketplace/shared';

interface AuthState {
  user: UserAccount | null;
  activeRole: PlatformRole;
  isInitialized: boolean;
  setUser: (user: UserAccount | null) => void;
  setActiveRole: (role: PlatformRole) => void;
  setInitialized: (initialized: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  activeRole: 'buyer',
  isInitialized: false,
  setUser: (user) =>
    set({
      user,
      activeRole: user?.activeRole ?? 'buyer',
    }),
  setActiveRole: (activeRole) => set({ activeRole }),
  setInitialized: (isInitialized) => set({ isInitialized }),
}));
