// Authentication related types
import type { User } from "@supabase/supabase-js";

// Form data interfaces
export interface LoginFormData {
  email: string;
  password: string;
}

export interface SignUpFormData {
  email: string;
  password: string;
  confirmPassword?: string;
}

export interface ForgotPasswordFormData {
  email: string;
}

export interface UpdatePasswordFormData {
  password: string;
  confirmPassword: string;
}

// Auth session and user types
export interface AuthUser extends User {
  // Extend Supabase User with any additional properties if needed
}

export interface AuthSession {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

// Auth state types
export type AuthStatus = "loading" | "authenticated" | "unauthenticated";

export interface AuthState {
  user: AuthUser | null;
  status: AuthStatus;
  error: string | null;
}

// Auth error types
export interface AuthError {
  message: string;
  code?: string;
  status?: number;
}

// Auth action results
export interface AuthActionResult {
  success: boolean;
  error?: string;
  data?: any;
}

// Provider types for social auth
export type AuthProvider =
  | "google"
  | "github"
  | "facebook"
  | "twitter"
  | "discord"
  | "apple";
