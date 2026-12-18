import { httpClient } from "../../lib/api-client";
import type { AuthResponse } from "../../types/auth-response.interface";
import type { LoginSchema } from "./schemas/login";

export const login = async (data: LoginSchema): Promise<AuthResponse> => {
  const response = await httpClient.post("/users/login", data);
  return response.data;
};
