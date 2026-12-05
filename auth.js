// ══════════════════════════════════════════════════════════
// CivicSafe ROAD DNA — Authentication Helpers
// ══════════════════════════════════════════════════════════
// Requires: supabase-config.js loaded first
// ══════════════════════════════════════════════════════════

/**
 * Sign up a new citizen user
 */
async function civicSignUp(email, password, fullName, phone) {
  try {
    const { data, error } = await supabase.auth.signUp({
      email: email,
      password: password,
      options: {
        data: {
          full_name: fullName || email.split('@')[0]
        },
        emailRedirectTo: new URL('home.html', window.location.href).href
      }
    });

    if (error) throw error;

    // Profile row is auto-created by DB trigger; upsert extra details if session is active
    if (data.session && data.user) {
      const { error: profileError } = await supabase.from('profiles').upsert({
        id: data.user.id,
        full_name: fullName || email.split('@')[0],
        email: email,
        phone: phone || null,
        role: 'citizen'
      }, { onConflict: 'id' });

      if (profileError) throw profileError;
      return { success: true, session: data.session, user: data.user, message: 'Account created and signed in!' };
    }

    return { success: true, session: null, user: data.user, message: 'Account created! Check your email to verify.' };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

/**
 * Send Email OTP / Magic Link via Supabase Auth
 */
async function civicSendEmailOtp(email) {
  try {
    const { data, error } = await supabase.auth.signInWithOtp({
      email: email,
      options: {
        shouldCreateUser: true,
        emailRedirectTo: new URL('home.html', window.location.href).href
      }
    });
    if (error) throw error;
    return { success: true, data };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

/**
 * Verify 6-digit Email OTP via Supabase Auth
 */
async function civicVerifyEmailOtp(email, token) {
  try {
    const { data, error } = await supabase.auth.verifyOtp({
      email: email,
      token: token,
      type: 'email'
    });
    if (error) throw error;
    return { success: true, session: data.session, user: data.user };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

/**
 * Normalize a phone number string to E.164 format (defaults 10-digit numbers to +91)
 */
function normalizePhoneE164(raw) {
  const cleaned = (raw || '').trim().replace(/[\s\-().]/g, '');
  if (!cleaned) return '';
  if (cleaned.startsWith('+')) {
    return '+' + cleaned.slice(1).replace(/\D/g, '');
  }
  const digits = cleaned.replace(/\D/g, '');
  if (digits.length === 10) return '+91' + digits;
  if (digits.length === 11 && digits.startsWith('0')) return '+91' + digits.slice(1);
  return '+' + digits;
}

/**
 * Send SMS OTP to a phone number via Supabase Auth
 */
async function civicSendPhoneOtp(phone) {
  const normalizedPhone = normalizePhoneE164(phone);
  try {
    const settingsRes = await fetch(`${SUPABASE_URL}/auth/v1/settings`, {
      headers: { apikey: SUPABASE_ANON_KEY }
    });
    if (settingsRes.ok) {
      const settings = await settingsRes.json();
      if (!settings?.external?.phone) {
        return {
          success: false,
          notEnabled: true,
          phone: normalizedPhone,
          message: 'Phone SMS OTP is disabled in Supabase (Authentication → Providers → Phone). Enable Phone provider with Twilio/MSG91 to deliver real SMS.'
        };
      }
    }

    const { data, error } = await supabase.auth.signInWithOtp({
      phone: normalizedPhone
    });
    if (error) throw error;
    return { success: true, phone: normalizedPhone, data };
  } catch (err) {
    return { success: false, phone: normalizedPhone, message: err.message };
  }
}

/**
 * Verify 6-digit SMS OTP via Supabase Auth
 */
async function civicVerifyPhoneOtp(phone, token) {
  const normalizedPhone = normalizePhoneE164(phone);
  try {
    const { data, error } = await supabase.auth.verifyOtp({
      phone: normalizedPhone,
      token: token,
      type: 'sms'
    });
    if (error) throw error;
    return { success: true, session: data.session, user: data.user };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

/**
 * Resolve destination page for a user role
 */
function getPortalRouteForRole(role) {
  if (role === 'authority') return 'authority.html';
  if (role === 'admin') return 'admin.html';
  return 'home.html';
}

/**
 * Sign in with email & password
 */
async function civicSignIn(email, password) {
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email,
      password: password,
    });

    if (error) throw error;

    return { success: true, session: data.session, user: data.user };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

/**
 * Sign in with Google OAuth
 */
async function civicSignInWithGoogle() {
  try {
    // Check whether Google OAuth provider is enabled on the Supabase project
    const settingsRes = await fetch(`${SUPABASE_URL}/auth/v1/settings`, {
      headers: { apikey: SUPABASE_ANON_KEY }
    });
    if (settingsRes.ok) {
      const settings = await settingsRes.json();
      if (!settings?.external?.google) {
        return {
          success: false,
          notEnabled: true,
          message: 'Google sign-in is disabled in Supabase (Authentication → Providers → Google). Enable it with a Google OAuth Client ID & Secret, or sign in with your Gmail + password below.'
        };
      }
    }

    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: new URL('home.html', window.location.href).href,
        queryParams: {
          prompt: 'select_account',
          access_type: 'offline'
        }
      }
    });

    if (error) throw error;
    return { success: true, data };
  } catch (err) {
    return { success: false, message: err.message };
  }
}

/**
 * Sign out the current user
 */
async function civicSignOut() {
  await supabase.auth.signOut();
  window.location.href = 'login.html';
}

/**
 * Get the current session (returns null if not logged in)
 */
async function getSession() {
  const { data: { session } } = await supabase.auth.getSession();
  return session;
}

/**
 * Require authentication — redirects to login if not logged in
 * Call this at the top of every protected page
 */
async function requireAuth() {
  const session = await getSession();
  if (!session) {
    window.location.href = 'login.html';
    return null;
  }
  return session;
}

/**
 * Get the current user's profile from the profiles table
 */
async function getUserProfile() {
  const session = await getSession();
  if (!session) return null;

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', session.user.id)
    .single();

  if (error) {
    console.error('Error fetching profile:', error.message);
    return null;
  }
  return data;
}

/**
 * Update the current user's profile
 */
async function updateUserProfile(updates) {
  const session = await getSession();
  if (!session) return { success: false, message: 'Not logged in' };

  const { data, error } = await supabase
    .from('profiles')
    .update(updates)
    .eq('id', session.user.id)
    .select()
    .single();

  if (error) return { success: false, message: error.message };
  return { success: true, profile: data };
}

// ══ Auth State Listener ══
// Updates UI elements that depend on auth state
supabase.auth.onAuthStateChange((event, session) => {
  if (event === 'SIGNED_OUT') {
    localStorage.removeItem('civic_user_profile');
    localStorage.removeItem('civic_user_email');
    localStorage.removeItem('civicUser');
  }
  if ((event === 'SIGNED_IN' || event === 'INITIAL_SESSION') && session) {
    localStorage.setItem('civic_user_email', session.user.email || '');
  }
});
