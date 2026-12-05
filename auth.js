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
    const afterPlus = cleaned.slice(1).replace(/\D/g, '');
    if (/^[6-9]\d{9}$/.test(afterPlus)) return '+91' + afterPlus;
    return '+' + afterPlus;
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
 * Read any OAuth error returned in query string or URL hash after redirect
 */
function getOAuthUrlError() {
  try {
    const searchParams = new URLSearchParams(window.location.search || '');
    const hashStr = (window.location.hash || '').replace(/^#/, '');
    const hashParams = new URLSearchParams(hashStr);
    const errDesc = searchParams.get('error_description') || hashParams.get('error_description');
    const errCode = searchParams.get('error') || hashParams.get('error');
    if (errDesc || errCode) {
      return decodeURIComponent((errDesc || errCode).replace(/\+/g, ' '));
    }
  } catch {}
  return '';
}

/**
 * Sign in with Google OAuth (Gmail chooser)
 */
async function civicSignInWithGoogle(preferredRole) {
  const role = ['citizen', 'authority', 'admin'].includes(preferredRole) ? preferredRole : 'citizen';
  const callbackUrl = `${SUPABASE_URL}/auth/v1/callback`;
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
          callbackUrl,
          message: `Google OAuth is disabled in Supabase (Authentication → Providers → Google). Add your Google Cloud Client ID & Secret with Authorized Redirect URI ${callbackUrl} and click Save.`
        };
      }
    }

    try { localStorage.setItem('civic_oauth_pending_role', role); } catch {}

    const targetPage = getPortalRouteForRole(role);
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: new URL(targetPage, window.location.href).href,
        queryParams: {
          prompt: 'select_account',
          access_type: 'offline'
        }
      }
    });

    if (error) throw error;
    return { success: true, data };
  } catch (err) {
    return { success: false, callbackUrl, message: err.message };
  }
}

/**
 * Format a fallback display name from an email or phone identifier
 */
function deriveNameFromIdentifier(identifier) {
  const val = (identifier || '').trim();
  if (!val) return 'Civic Member';
  if (val.includes('@')) {
    const local = val.split('@')[0].replace(/[._-]+/g, ' ').trim();
    if (!local) return 'Civic Member';
    return local.replace(/\b\w/g, c => c.toUpperCase());
  }
  const digits = val.replace(/\D/g, '');
  if (digits.length >= 4) {
    return 'Citizen ' + digits.slice(-4);
  }
  return val;
}

function getProfileStorageKey(profile) {
  if (!profile) return '';
  return (profile.id || profile.email || profile.phone || '').toString().trim().toLowerCase();
}

function readSavedProfilesMap() {
  try {
    return JSON.parse(localStorage.getItem('civic_profiles_by_id') || '{}') || {};
  } catch {
    return {};
  }
}

function writeSavedProfile(profile) {
  if (!profile) return null;
  const key = getProfileStorageKey(profile);
  const existingMap = readSavedProfilesMap();
  const prev = key ? (existingMap[key] || {}) : {};
  const merged = {
    ...prev,
    ...profile,
    full_name: profile.full_name || prev.full_name || deriveNameFromIdentifier(profile.email || profile.phone || profile.id),
    role: profile.role || prev.role || 'citizen',
    ward: profile.ward || prev.ward || 'Ward 24, East Zone, Coimbatore',
    created_at: profile.created_at || prev.created_at || new Date().toISOString()
  };
  if (key) {
    existingMap[key] = merged;
    localStorage.setItem('civic_profiles_by_id', JSON.stringify(existingMap));
  }
  localStorage.setItem('civic_current_profile', JSON.stringify(merged));
  localStorage.setItem('civic_user_profile', JSON.stringify(merged));
  if (merged.email) localStorage.setItem('civic_user_email', merged.email);
  return merged;
}

function setActiveLocalLoginProfile(loginData) {
  const key = getProfileStorageKey(loginData);
  const existingMap = readSavedProfilesMap();
  const saved = key ? (existingMap[key] || {}) : {};
  const merged = {
    id: loginData.id || saved.id || key,
    full_name: saved.full_name || loginData.full_name || deriveNameFromIdentifier(loginData.email || loginData.phone || loginData.id),
    email: loginData.email !== undefined ? (loginData.email || saved.email || '') : (saved.email || ''),
    phone: loginData.phone !== undefined ? (loginData.phone || saved.phone || '') : (saved.phone || ''),
    ward: saved.ward || loginData.ward || 'Ward 24, East Zone, Coimbatore',
    role: loginData.role || saved.role || 'citizen',
    created_at: saved.created_at || loginData.created_at || new Date().toISOString()
  };
  return writeSavedProfile(merged);
}

function getCachedLocalProfile() {
  try {
    const rawCurrent = localStorage.getItem('civic_current_profile');
    if (rawCurrent) {
      const parsed = JSON.parse(rawCurrent);
      if (parsed && (parsed.full_name || parsed.email || parsed.phone || parsed.id)) return parsed;
    }
    const rawLegacy = localStorage.getItem('civicUser');
    if (rawLegacy) {
      const u = JSON.parse(rawLegacy);
      if (u && u.id) {
        const isEmail = String(u.id).includes('@');
        return setActiveLocalLoginProfile({
          id: u.id,
          email: isEmail ? u.id : '',
          phone: !isEmail && /\d{7,}/.test(String(u.id)) ? u.id : '',
          role: u.role || 'citizen',
          created_at: u.loginTime ? new Date(u.loginTime).toISOString() : new Date().toISOString()
        });
      }
    }
  } catch {}
  return null;
}

/**
 * Sign out the current user
 */
async function civicSignOut() {
  try {
    await supabase.auth.signOut();
  } catch {}
  localStorage.removeItem('civic_current_profile');
  localStorage.removeItem('civic_user_profile');
  localStorage.removeItem('civic_user_email');
  localStorage.removeItem('civicUser');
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
 * Get the current user's profile from Supabase profiles table,
 * falling back to Supabase auth user metadata or the locally logged-in user.
 */
async function getUserProfile() {
  const session = await getSession();
  if (!session) {
    return getCachedLocalProfile();
  }

  const user = session.user;
  const meta = user.user_metadata || {};
  let dbProfile = null;

  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle();

    if (!error && data) {
      dbProfile = data;
    }
  } catch (err) {
    console.warn('Profile table lookup fallback:', err.message || err);
  }

  const savedMap = readSavedProfilesMap();
  const localSaved = savedMap[user.id.toLowerCase()] || {};
  const fallbackName = meta.full_name || meta.name || deriveNameFromIdentifier(user.email || user.phone || user.id);
  const pendingRole = localStorage.getItem('civic_oauth_pending_role');

  const merged = writeSavedProfile({
    id: user.id,
    full_name: (dbProfile && dbProfile.full_name) || localSaved.full_name || fallbackName,
    email: (dbProfile && dbProfile.email) || user.email || localSaved.email || '',
    phone: (dbProfile && dbProfile.phone) || user.phone || meta.phone || localSaved.phone || '',
    ward: (dbProfile && dbProfile.ward) || localSaved.ward || 'Ward 24, East Zone, Coimbatore',
    role: (dbProfile && dbProfile.role) || localSaved.role || meta.role || pendingRole || 'citizen',
    avatar_url: meta.avatar_url || meta.picture || localSaved.avatar_url || '',
    created_at: (dbProfile && dbProfile.created_at) || user.created_at || localSaved.created_at
  });

  return merged;
}

/**
 * Update the current user's profile (persists locally and to Supabase when signed in)
 */
async function updateUserProfile(updates) {
  const current = await getUserProfile() || getCachedLocalProfile() || {};
  const updatedLocal = writeSavedProfile({
    ...current,
    ...updates
  });

  const session = await getSession();
  if (!session) {
    return { success: true, profile: updatedLocal, localOnly: true };
  }

  const dbUpdates = {
    id: session.user.id,
    full_name: updatedLocal.full_name,
    email: updatedLocal.email || session.user.email || null,
    phone: updatedLocal.phone || null,
    role: updatedLocal.role || 'citizen'
  };

  try {
    const { data, error } = await supabase
      .from('profiles')
      .upsert(dbUpdates, { onConflict: 'id' })
      .select()
      .single();

    if (error) {
      console.warn('Supabase profile upsert warning:', error.message);
      return { success: true, profile: updatedLocal, localOnly: true };
    }
    const finalProfile = writeSavedProfile({ ...updatedLocal, ...data });
    return { success: true, profile: finalProfile };
  } catch (err) {
    return { success: true, profile: updatedLocal, localOnly: true };
  }
}

// ══ Auth State Listener ══
// Updates UI elements and cached profile when auth state changes
supabase.auth.onAuthStateChange((event, session) => {
  if (event === 'SIGNED_OUT') {
    localStorage.removeItem('civic_current_profile');
    localStorage.removeItem('civic_user_profile');
    localStorage.removeItem('civic_user_email');
    localStorage.removeItem('civicUser');
  }
  if ((event === 'SIGNED_IN' || event === 'INITIAL_SESSION') && session && session.user) {
    const u = session.user;
    const meta = u.user_metadata || {};
    const pendingRole = localStorage.getItem('civic_oauth_pending_role');
    const resolvedRole = meta.role || pendingRole || 'citizen';
    const profileObj = setActiveLocalLoginProfile({
      id: u.id,
      full_name: meta.full_name || meta.name || deriveNameFromIdentifier(u.email || u.phone || u.id),
      email: u.email || '',
      phone: u.phone || meta.phone || '',
      avatar_url: meta.avatar_url || meta.picture || '',
      role: resolvedRole,
      created_at: u.created_at
    });
    try {
      localStorage.setItem('civicUser', JSON.stringify({
        role: profileObj.role || resolvedRole,
        id: u.email || u.phone || u.id,
        loginTime: Date.now()
      }));
      if (pendingRole) localStorage.removeItem('civic_oauth_pending_role');
    } catch {}
  }
});
