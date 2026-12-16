import { useEffect, type ReactNode } from "react";
import { useAuthStore } from "../lib/store/auth-store";
import { refreshSession } from "../lib/api-client";

interface AuthProviderProps {
  children: ReactNode;
}

export default function AuthProvider({ children }: AuthProviderProps) {
  useEffect(() => {
    const { setSession, clearSession, setIsHydrating } =
      useAuthStore.getState();

    refreshSession()
      .then(({ user, accessToken }) => setSession(user, accessToken))
      .catch(() => clearSession())
      .finally(() => setIsHydrating(false));
  }, []);

  return <>{children}</>;
}
