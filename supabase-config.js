// ══════════════════════════════════════════════════════════
// CivicSafe ROAD DNA — Supabase Configuration
// ══════════════════════════════════════════════════════════
// INSTRUCTIONS: Replace the values below with your own
// Supabase Project URL and anon key from:
//   Supabase Dashboard → Settings → API
// ══════════════════════════════════════════════════════════

const SUPABASE_URL = 'https://ymxirsocgltqyhllgszn.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_Sbxrp1qELsA8oP5EM6yYCg_pvgtzPdJ';

// Initialize Supabase client safely with PKCE + OAuth URL session detection
const _supabaseSdk = window.supabase;
var supabase = (_supabaseSdk && typeof _supabaseSdk.createClient === 'function')
  ? _supabaseSdk.createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        flowType: 'pkce',
        detectSessionInUrl: true,
        persistSession: true,
        autoRefreshToken: true
      }
    })
  : { auth: { getSession: async () => ({ data: { session: null } }), onAuthStateChange: () => {} } };
