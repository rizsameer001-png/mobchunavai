/**
 * Auth and User Types
 */
import { UserRole } from "../config/constants";

export interface User {
  id: string;
  dbId?: number;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  designation?: string;
  state?: string;
  constituencyId?: string | number;
  constituencyName?: string;
  ward?: string;
  booth?: string;
  party?: string;
  profilePhotoUrl?: string;
  avatar?: string;
  status?: string;
  emailVerified?: boolean;
  phoneVerified?: boolean;
  createdAt?: string;
  permissions?: string[];
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface LoginCredentials {
  email: string;
  password?: string;
  role?: UserRole;
  otp?: string;
}

export interface AuthResponse {
  success: boolean;
  token?: string;
  user: User;
  message?: string;
}
