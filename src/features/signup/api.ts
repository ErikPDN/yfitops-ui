import { httpClient } from "../../lib/api-client";
import type { SignUpSchema } from "./schemas/signup";

export const signUp = async (data: SignUpSchema) => {
  const { confirmPassword, ...signUpData } = data;
  const response = await httpClient.post("/users/signup", signUpData);
  return response.data;
};
