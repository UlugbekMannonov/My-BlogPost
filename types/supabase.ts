// Supabase specific types
import type {
  SupabaseClient,
  PostgrestResponse,
  PostgrestSingleResponse,
  RealtimeChannel,
  RealtimePostgresChangesPayload,
} from "@supabase/supabase-js";
import type { Database } from "./database";

// Supabase client type with our database schema
export type SupabaseClientType = SupabaseClient<Database>;

// Database response types
export type DbResult<T> = PostgrestResponse<T>;
export type DbResultSingle<T> = PostgrestSingleResponse<T>;

// Realtime types
export type RealtimeChannelType = RealtimeChannel;

export interface RealtimePayload<T = any> {
  schema: string;
  table: string;
  commit_timestamp: string;
  eventType: "INSERT" | "UPDATE" | "DELETE";
  new: T | null;
  old: T | null;
}

// Storage types
export interface StorageFile {
  name: string;
  id: string;
  updated_at: string;
  created_at: string;
  last_accessed_at: string;
  metadata: {
    eTag: string;
    size: number;
    mimetype: string;
    cacheControl: string;
  };
}

export interface StorageError {
  message: string;
  error: string;
  statusCode: string;
}

export interface FileUploadOptions {
  cacheControl?: string;
  contentType?: string;
  duplex?: string;
  upsert?: boolean;
}

// RPC (Remote Procedure Call) types
export type RpcParams = Record<string, any>;

// Edge Functions types
export interface EdgeFunctionResponse<T = any> {
  data?: T;
  error?: {
    message: string;
    details?: any;
  };
}

// Auth types specific to Supabase
export interface SupabaseAuthError {
  message: string;
  status?: number;
}

export interface SupabaseSession {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  token_type: string;
  user: any;
}

// Database operation types
export type DatabaseOperation = "INSERT" | "UPDATE" | "DELETE" | "SELECT";

export interface DatabaseChange<T = any> {
  operation: DatabaseOperation;
  table: string;
  record: T;
  old_record?: T;
}

// Query builder types
export type QueryFilter = {
  column: string;
  operator:
    | "eq"
    | "neq"
    | "gt"
    | "gte"
    | "lt"
    | "lte"
    | "like"
    | "ilike"
    | "in"
    | "is";
  value: any;
};

export interface QueryOptions {
  filters?: QueryFilter[];
  orderBy?: {
    column: string;
    ascending?: boolean;
  };
  limit?: number;
  offset?: number;
}

// Subscription types
export interface SubscriptionOptions {
  event?: "*" | "INSERT" | "UPDATE" | "DELETE";
  schema?: string;
  table?: string;
  filter?: string;
}
