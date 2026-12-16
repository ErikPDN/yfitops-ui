import type { User } from "./user.interface";

export interface AuthResponse {
  accessToken: string;
  expiresIn: number;
  user: User | null;
}
