import { useAuthStore } from "../lib/store/auth-store";

export const useAuth = () => {
  const user = useAuthStore((state) => state.user);
  const isHydrating = useAuthStore((state) => state.isHydrating);

  return {
    user,
    isAuthenticated: !!user,
    isHydrating,
  };
};
