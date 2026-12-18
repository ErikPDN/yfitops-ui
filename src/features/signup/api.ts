import { httpClient } from "../../lib/api-client";
import type { AuthResponse } from "../../types/auth-response.interface";
import type { SignUpSchema } from "./schemas/signup";

export const signUp = async (data: SignUpSchema): Promise<AuthResponse> => {
  const { confirmPassword, ...signUpData } = data;
  const response = await httpClient.post("/users/signup", signUpData);
  return response.data;
};
