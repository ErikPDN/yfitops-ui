import type { User } from "../../types/user.interface";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import { queryClient } from "../query-client";

interface AuthStore {
  user: User | null;
  accessToken: string | null;
  isHydrating: boolean;
  setSession: (user: User | null, accessToken: string | null) => void;
  setAccessToken: (accessToken: string) => void;
  setIsHydrating: (isHydrating: boolean) => void;
  clearSession: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      accessToken: null,
      isHydrating: true,
      setIsHydrating: (isHydrating) => {
        set({ isHydrating });
      },
      setSession: (user, accessToken) => {
        set({ user, accessToken });
      },
      setAccessToken: (accessToken) => {
        set({ accessToken });
      },
      clearSession: () => {
        set({ user: null, accessToken: null });
        queryClient.clear();
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({ user: state.user }),
    },
  ),
);
