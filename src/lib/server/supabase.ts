import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Server-only Supabase clients. The `server-only` import makes the build fail
 * if this file is ever imported into a Client Component.
 *
 * - getPublicServerClient(): anon key, respects RLS. Use for public reads/RPCs.
 * - getServiceClient(): service-role key, BYPASSES RLS. Use only inside
 *   Server Actions / Route Handlers after validating input and rate limiting.
 *
 * Not used by any page in Milestone 3 (content is static); wired up for M4.
 */

function requireEnv(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Missing required env var: ${name}`);
  return v;
}

let publicClient: SupabaseClient | undefined;
let serviceClient: SupabaseClient | undefined;

export function getPublicServerClient(): SupabaseClient {
  publicClient ??= createClient(
    requireEnv("NEXT_PUBLIC_SUPABASE_URL"),
    requireEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY"),
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
  return publicClient;
}

export function getServiceClient(): SupabaseClient {
  serviceClient ??= createClient(
    requireEnv("NEXT_PUBLIC_SUPABASE_URL"),
    requireEnv("SUPABASE_SERVICE_ROLE_KEY"),
    { auth: { persistSession: false, autoRefreshToken: false } },
  );
  return serviceClient;
}

export function isSupabaseConfigured(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
}
