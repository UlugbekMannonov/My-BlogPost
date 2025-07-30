// Import Profile type
import type { Profile } from "./profile";

// User type representing the auth.users table
export interface User {
  id: string;
  email: string;
  created_at: string;
  updated_at: string;
  email_confirmed_at?: string | null;
  last_sign_in_at?: string | null;
}

// User with profile data joined
export interface UserWithProfile extends User {
  profile: Profile | null;
}
