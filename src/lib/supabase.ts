import { createClient } from '@supabase/supabase-js';

const supabaseUrl = (import.meta as any).env?.VITE_SUPABASE_URL || '';
const supabaseAnonKey = (import.meta as any).env?.VITE_SUPABASE_ANON_KEY || '';

// Robust Supabase client initialization with graceful mock/null fallback if keys are missing
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      }
    })
  : null;

/**
 * Helper to generate or retrieve current active user/workspace ID.
 * To enable direct offline/demo operations, we fall back to robust standard UUIDs.
 */
export function getWorkspaceContext() {
  const defaultUser = '00000000-0000-0000-0000-000000000000';
  const defaultWorkspace = 'ffffffff-ffff-ffff-ffff-ffffffffffff';
  
  return {
    user_id: defaultUser,
    workspace_id: defaultWorkspace,
  };
}
