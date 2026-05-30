import { isSupabaseConfigured } from "../supabase";

export function getDemoMode(): boolean {
  if (typeof window !== 'undefined') {
    return localStorage.getItem("hackathon_demo_mode") === 'true';
  }
  return false;
}

export function isDemoMode(): boolean {
  return getDemoMode();
}

export function isSandboxMode(): boolean {
  return getDemoMode();
}

export function isLiveMode(): boolean {
  return isSupabaseConfigured && !getDemoMode();
}

export function shouldUseSampleData(): boolean {
  return getDemoMode();
}

export function filterDisplayData<T extends { is_demo?: boolean; source?: string }>(records: T[]): T[] {
  const demoActive = getDemoMode();
  if (demoActive) {
    // If demo mode is active, we can display everything or only those marked demo/sample or actual.
    // But since sample records are seeded in demo mode, they are shown.
    return records;
  } else {
    // Live mode: show only real records (not is_demo and not source: 'sandbox'/'demo'/'sample')
    return records.filter(r => !r.is_demo && r.source !== 'sandbox' && r.source !== 'demo' && r.source !== 'sample');
  }
}
