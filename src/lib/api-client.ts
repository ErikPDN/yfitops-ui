import axios from "axios";
import type { AuthResponse } from "../types/auth-response.interface";

let refreshPromise: Promise<AuthResponse> | null = null;

export const refreshSession = async () => {
  refreshPromise ??= axios
    .post<AuthResponse>(
      `${import.meta.env.VITE_API_BASE_URL}/users/refresh-token`,
      {},
      { withCredentials: true },
    )
    .then((response) => response.data)
    .finally(() => {
      refreshPromise = null;
    });

  return refreshPromise;
};
