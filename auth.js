// ══════════════════════════════════════════════════════════
// CivicSafe ROAD DNA — Authentication Helpers
// ══════════════════════════════════════════════════════════
// Requires: supabase-config.js loaded first
// ══════════════════════════════════════════════════════════

async function civicCheckAccountBlocked(identity = {}) {
  const email = String(identity.email || '').trim().toLowerCase();
  const phone = String(identity.phone || '').trim();
  const userId = String(identity.id || identity.userId || '').trim();
  if (email === 'gowthambit18@gmail.com') return { blocked: false };

  if (window.civicDb && typeof window.civicDb.checkIfUserBlocked === 'function') {
    try {
      return await window.civicDb.checkIfUserBlocked({ email, phone, userId });
    } catch {}
  }

  try {
    const raw = JSON.parse(localStorage.getItem('civic_blocked_users') || '[]');
    if (Array.isArray(raw)) {
      const phoneDigits = phone.replace(/\D/g, '').slice(-10);
      for (const r of raw) {
        if (!r || r.active === false) continue;
        if (email && String(r.email || '').trim().toLowerCase() === email) {
          return { blocked: true, record: r, reason: r.reason || 'Blocked by Admin for fake reports.' };
        }
        const rDigits = String(r.phone || '').replace(/\D/g, '').slice(-10);
        if (phoneDigits.length >= 7 && rDigits && rDigits === phoneDigits) {
          return { blocked: true, record: r, reason: r.reason || 'Blocked by Admin for fake reports.' };
        }
      }
    }
  } catch {}
  return { blocked: false };
}

/**
 * Sign up a new citizen user
 */
async function civicSignUp(email, password, fullName, phone) {
  try {
    const blk = await civicCheckAccountBlocked({ email, phone });
    if (blk && blk.blocked) {
      return { success: false, blocked: true, message: `Access denied: ${email} is blocked by Admin (${blk.reason}).` };
    }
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
    const blk = await civicCheckAccountBlocked({ email });
    if (blk && blk.blocked) {
      return { success: false, blocked: true, message: `Access denied: ${email} has been blocked by Admin (${blk.reason}).` };
    }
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
    const blk = await civicCheckAccountBlocked({ phone: normalizedPhone });
    if (blk && blk.blocked) {
      return {
        success: false,
        blocked: true,
        phone: normalizedPhone,
        message: `Access denied: This account has been blocked by Admin (${blk.reason}).`
      };
    }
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

// Single Admin Gmail ID ONLY (all other email/Google logins resolve to citizen user)
const CIVIC_ADMIN_EMAILS = [
  'gowthambit18@gmail.com'
];

const CIVIC_ADMIN_CREDENTIALS = {
  'ADM-GOWTHAM-01': { pin: '948732', role: 'admin', full_name: 'Gowtham K (Admin)', ward: 'Admin Control Center' }
};

// Authority Officials ONLY (Government, Municipal, Highways & Police employees — strictly separate from Admin)
const CIVIC_AUTHORITY_REGISTRY = {
  'POL-CBE-01': { pin: '240824', role: 'authority', cityKey: 'coimbatore', cityName: 'Coimbatore', department: 'Coimbatore Traffic Police', full_name: 'Inspector R. Kumar (Coimbatore Traffic Police)', ward: 'Coimbatore City Traffic & Road Safety Police' },
  'GOV-AUTH-01': { pin: '240824', role: 'authority', cityKey: 'coimbatore', cityName: 'Coimbatore', department: 'Coimbatore Government Road Authority', full_name: 'Er. S. Karthik (Govt. Official)', ward: 'Coimbatore Municipal & Highways Dept' },
  'AUTH-CBE-01': { pin: '240824', role: 'authority', cityKey: 'coimbatore', cityName: 'Coimbatore', department: 'Coimbatore Traffic Police & Road Authority', full_name: 'Officer J. Miller', ward: 'Ward 24, East Zone, Coimbatore' },
  'GOV-CBE-2024-0088': { pin: '240824', role: 'authority', cityKey: 'coimbatore', cityName: 'Coimbatore', department: 'Coimbatore Road Authority', full_name: 'Coimbatore Road Authority Officer', ward: 'Ward 24, East Zone, Coimbatore' },
  'POL-CHN-01': { pin: '240824', role: 'authority', cityKey: 'chennai', cityName: 'Chennai', department: 'Greater Chennai Traffic Police', full_name: 'Inspector M. Sundar (Chennai Traffic Police)', ward: 'Chennai Metropolitan Traffic Zone' },
  'POL-ERD-01': { pin: '240824', role: 'authority', cityKey: 'erode', cityName: 'Erode', department: 'Erode Traffic Police', full_name: 'Inspector K. Murugan (Erode Traffic Police)', ward: 'Erode District Traffic & Road Zone' },
  'POL-SATHY-01': { pin: '240824', role: 'authority', cityKey: 'sathyamangalam', cityName: 'Sathyamangalam', department: 'Sathyamangalam Traffic Police', full_name: 'Inspector A. Selvam (Sathyamangalam Police)', ward: 'Sathyamangalam NH-948 Division' },
  'POL-TPR-01': { pin: '240824', role: 'authority', cityKey: 'tiruppur', cityName: 'Tiruppur', department: 'Tiruppur Traffic Police', full_name: 'Inspector S. Nathan (Tiruppur Traffic Police)', ward: 'Tiruppur City Traffic Division' },
  'POL-MDU-01': { pin: '240824', role: 'authority', cityKey: 'madurai', cityName: 'Madurai', department: 'Madurai Traffic Police', full_name: 'Inspector V. Rajan (Madurai Traffic Police)', ward: 'Madurai City Traffic Division' },
  'POL-SLM-01': { pin: '240824', role: 'authority', cityKey: 'salem', cityName: 'Salem', department: 'Salem Traffic Police', full_name: 'Inspector P. Babu (Salem Traffic Police)', ward: 'Salem City Traffic Division' }
};

const CIVIC_ROLE_ALLOWED_PAGES = {
  // Admin: access to all screens to inspect and manage the entire application
  admin: [
    'home.html', 'report.html', 'ai-analysis.html', 'road-dna.html',
    'authority.html', 'maintenance.html', 'my-reports.html', 'profile.html',
    'admin.html', 'login.html', 'index.html'
  ],
  // Authority Officials: strictly limited to authority-related pages ONLY
  authority: [
    'authority.html', 'maintenance.html', 'login.html'
  ],
  // Citizen / Users: unchanged
  citizen: [
    'home.html', 'report.html', 'ai-analysis.html', 'road-dna.html',
    'my-reports.html', 'profile.html', 'login.html', 'index.html'
  ]
};

function resolveEffectiveRole({ email, dbRole, staffVerified, staffRole, staffId } = {}) {
  const normEmail = (email || '').toString().trim().toLowerCase();
  const cleanStaffId = (staffId || '').toString().trim().toUpperCase();

  // Only the single designated Admin Gmail ID or verified Admin credential holds 'admin'
  if (normEmail && CIVIC_ADMIN_EMAILS.includes(normEmail)) return 'admin';
  if (staffVerified && staffRole === 'admin' && cleanIdIn(cleanStaffId, CIVIC_ADMIN_CREDENTIALS)) return 'admin';

  // Authority Officials ONLY via verified Official ID + PIN in CIVIC_AUTHORITY_REGISTRY
  if (staffVerified && staffRole === 'authority' && cleanIdIn(cleanStaffId, CIVIC_AUTHORITY_REGISTRY)) return 'authority';

  // Remaining email / Google / phone logins all come under citizen (user)
  return 'citizen';
}

function cleanIdIn(id, registry) {
  return Boolean(id && Object.prototype.hasOwnProperty.call(registry, id));
}

/**
 * Resolve destination page for a user role
 */
function getPortalRouteForRole(role) {
  if (role === 'authority') return 'authority.html';
  if (role === 'admin') return 'admin.html';
  return 'home.html';
}

let _civicStaffSwitchInProgress = false;

async function _finalizeVerifiedPortalLogin(idClean, record) {
  _civicStaffSwitchInProgress = true;
  try {
    try { localStorage.removeItem('civic_oauth_just_signed_in'); } catch {}
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) await supabase.auth.signOut();
    } catch {}
    // Wait one tick so any async SIGNED_OUT event settles before writing the verified session
    await new Promise(r => setTimeout(r, 30));

    const staffProfile = writeSavedProfile({
      id: idClean,
      full_name: record.full_name,
      email: '',
      phone: '',
      cityKey: record.cityKey || '',
      cityName: record.cityName || '',
      department: record.department || '',
      ward: record.ward,
      role: record.role,
      dbRole: record.role,
      staffVerified: true,
      created_at: new Date().toISOString()
    });
    try {
      localStorage.setItem('civic_staff_session_active', '1');
      localStorage.setItem('civicUser', JSON.stringify({
        role: record.role,
        id: idClean,
        cityKey: record.cityKey || '',
        cityName: record.cityName || '',
        department: record.department || '',
        staffVerified: true,
        loginTime: Date.now()
      }));
    } catch {}
    return { success: true, profile: staffProfile };
  } finally {
    setTimeout(() => { _civicStaffSwitchInProgress = false; }, 150);
  }
}

/**
 * Authenticate Authority Official ONLY (Police / Government / Municipal employees)
 */
async function civicAuthorityLogin(rawAuthorityId, rawPin) {
  const idClean = (rawAuthorityId || '').toString().trim().toUpperCase();
  const pinClean = (rawPin || '').toString().trim();
  if (!idClean || !pinClean) {
    return { success: false, message: 'Access denied: please enter a valid Authority Official ID and PIN.' };
  }
  if (cleanIdIn(idClean, CIVIC_ADMIN_CREDENTIALS)) {
    return { success: false, message: 'Access denied: Admin credentials are not valid in the Authority Portal.' };
  }
  const record = CIVIC_AUTHORITY_REGISTRY[idClean];
  if (!record || record.pin !== pinClean) {
    return { success: false, message: 'Access denied: Invalid Authority Official ID or Security PIN.' };
  }
  return _finalizeVerifiedPortalLogin(idClean, record);
}

/**
 * Authenticate Single Admin ONLY (Not a Government/Authority official)
 */
async function civicAdminLogin(rawAdminId, rawPin) {
  const idClean = (rawAdminId || '').toString().trim().toUpperCase();
  const pinClean = (rawPin || '').toString().trim();
  if (!idClean || !pinClean) {
    return { success: false, message: 'Access denied: please enter the Admin ID and Security PIN.' };
  }
  if (cleanIdIn(idClean, CIVIC_AUTHORITY_REGISTRY)) {
    return { success: false, message: 'Access denied: Authority IDs cannot log into the Admin Console.' };
  }
  const record = CIVIC_ADMIN_CREDENTIALS[idClean];
  if (!record || record.pin !== pinClean) {
    return { success: false, message: 'Access denied: Invalid Admin ID or Security PIN.' };
  }
  return _finalizeVerifiedPortalLogin(idClean, record);
}

/**
 * Strictly route legacy/unified calls to separate Authority vs Admin logins
 */
async function civicStaffLogin(rawId, rawPin, expectedRole) {
  if (expectedRole === 'admin') {
    return civicAdminLogin(rawId, rawPin);
  }
  return civicAuthorityLogin(rawId, rawPin);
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
async function civicSignInWithGoogle() {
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

    try {
      localStorage.removeItem('civic_staff_session_active');
      localStorage.setItem('civic_oauth_just_signed_in', '1');
    } catch {}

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
    return { success: false, callbackUrl, message: err.message };
  }
}

function formatCivicDisplayName(rawName, email, phone) {
  let candidate = String(rawName || '').trim();
  const rawEmail = String(email || '').trim();
  const rawPhone = String(phone || '').trim();

  // If rawName is empty or identical to email/phone, derive from email/phone
  if (!candidate || (rawEmail && candidate.toLowerCase() === rawEmail.toLowerCase())) {
    candidate = rawEmail || rawPhone || '';
  }
  if (!candidate) return 'Civic Member';
  if (candidate.includes('@')) {
    candidate = candidate.split('@')[0].trim();
  }

  // Strip handle patterns like gowthamkolandasamy.cs25, arun.ec24, user_123
  if (!candidate.includes(' ') && (/[._-]/.test(candidate) || /[a-z][._-]?\d{2,}$/i.test(candidate))) {
    const parts = candidate
      .split(/[._-]+/)
      .map(t => t.replace(/\d+$/g, '').trim())
      .filter(t => t && !/^(cs|ec|ee|it|me|ce|ai|ds|ad|be|btech|mca|mba)$/i.test(t) && !/^[a-z]{1,4}\d{2,4}$/i.test(t));
    if (parts.length > 0) {
      return parts.map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
    }
  }

  // Handle multi-word names that still include trailing roll tags like "Gowtham Cs25"
  const cleanWords = candidate
    .split(/\s+/)
    .filter(w => !/^(?:cs|ec|ee|it|me|ce|ai|ds|ad)\d{2,4}$/i.test(w))
    .map(w => (w === w.toLowerCase() && /^[a-z]+$/.test(w)) ? (w.charAt(0).toUpperCase() + w.slice(1)) : w);
  if (cleanWords.length > 0) return cleanWords.join(' ');

  const digits = rawPhone.replace(/\D/g, '');
  if (digits.length >= 4) return 'Citizen ' + digits.slice(-4);
  return 'Civic Member';
}
window.formatCivicDisplayName = formatCivicDisplayName;

/**
 * Format a fallback display name from an email or phone identifier
 */
function deriveNameFromIdentifier(identifier) {
  const val = (identifier || '').trim();
  if (!val) return 'Civic Member';
  if (val.includes('@')) {
    return formatCivicDisplayName(val, val, '');
  }
  const digits = val.replace(/\D/g, '');
  if (digits.length >= 4) {
    return 'Citizen ' + digits.slice(-4);
  }
  return formatCivicDisplayName(val, '', '');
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
  const safeRole = resolveEffectiveRole({
    email: loginData.email !== undefined ? loginData.email : saved.email,
    dbRole: saved.dbRole,
    staffVerified: !!loginData.staffVerified,
    staffRole: loginData.staffVerified ? loginData.role : null,
    staffId: loginData.id || saved.id
  });
  const merged = {
    id: loginData.id || saved.id || key,
    full_name: saved.full_name || loginData.full_name || deriveNameFromIdentifier(loginData.email || loginData.phone || loginData.id),
    email: loginData.email !== undefined ? (loginData.email || saved.email || '') : (saved.email || ''),
    phone: loginData.phone !== undefined ? (loginData.phone || saved.phone || '') : (saved.phone || ''),
    department: loginData.department || saved.department || '',
    ward: saved.ward || loginData.ward || 'Ward 24, East Zone, Coimbatore',
    role: safeRole,
    staffVerified: !!loginData.staffVerified,
    created_at: saved.created_at || loginData.created_at || new Date().toISOString()
  };
  return writeSavedProfile(merged);
}

function getCachedLocalProfile() {
  try {
    const rawCurrent = localStorage.getItem('civic_current_profile');
    if (rawCurrent) {
      const parsed = JSON.parse(rawCurrent);
      if (parsed && (parsed.full_name || parsed.email || parsed.phone || parsed.id)) {
        parsed.role = resolveEffectiveRole({
          email: parsed.email,
          dbRole: parsed.dbRole,
          staffVerified: !!parsed.staffVerified,
          staffRole: parsed.role,
          staffId: parsed.id
        });
        return parsed;
      }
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
          role: u.staffVerified ? u.role : 'citizen',
          staffVerified: !!u.staffVerified,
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
  localStorage.removeItem('civic_staff_session_active');
  localStorage.removeItem('civic_current_profile');
  localStorage.removeItem('civic_user_profile');
  localStorage.removeItem('civic_user_email');
  localStorage.removeItem('civicUser');
  localStorage.removeItem('civic_active_report_ref');
  localStorage.removeItem('civic_latest_report_ref');
  try {
    sessionStorage.removeItem('latestReportId');
    sessionStorage.removeItem('latestReportRef');
  } catch {}
  window.location.href = 'login.html';
}

/**
 * Get the current session (returns null if not logged in)
 */
async function getSession() {
  try {
    if (typeof supabase === 'undefined' || !supabase.auth) return null;
    const { data: { session } } = await supabase.auth.getSession();
    return session;
  } catch {
    return null;
  }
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
  // Explicit verified staff session (Police / Govt Authority / Staff Admin) takes priority over stale OAuth
  try {
    if (localStorage.getItem('civic_staff_session_active') === '1') {
      const localStaff = getCachedLocalProfile();
      if (localStaff && localStaff.staffVerified) {
        return localStaff;
      }
    }
  } catch {}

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
  const resolvedRole = resolveEffectiveRole({
    email: user.email || (dbProfile && dbProfile.email),
    dbRole: dbProfile && dbProfile.role,
    staffVerified: false
  });

  // Ensure a matching row exists in Supabase profiles (and sync admin role for gowthambit18@gmail.com)
  if (!dbProfile || (resolvedRole === 'admin' && dbProfile.role !== 'admin')) {
    try {
      const upsertRow = {
        id: user.id,
        full_name: (dbProfile && dbProfile.full_name) || localSaved.full_name || fallbackName,
        email: (dbProfile && dbProfile.email) || user.email || localSaved.email || null,
        phone: (dbProfile && dbProfile.phone) || user.phone || meta.phone || localSaved.phone || null,
        role: resolvedRole
      };
      const { data: upData } = await supabase
        .from('profiles')
        .upsert(upsertRow, { onConflict: 'id' })
        .select()
        .maybeSingle();
      if (upData) dbProfile = upData;
    } catch {}
  }

  const merged = writeSavedProfile({
    id: user.id,
    full_name: (dbProfile && dbProfile.full_name) || localSaved.full_name || fallbackName,
    email: (dbProfile && dbProfile.email) || user.email || localSaved.email || '',
    phone: (dbProfile && dbProfile.phone) || user.phone || meta.phone || localSaved.phone || '',
    ward: (dbProfile && dbProfile.ward) || localSaved.ward || 'Ward 24, East Zone, Coimbatore',
    role: resolvedRole,
    dbRole: dbProfile && dbProfile.role ? dbProfile.role : undefined,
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
    if (_civicStaffSwitchInProgress) return;
    try {
      if (localStorage.getItem('civic_staff_session_active') === '1') return;
    } catch {}
    localStorage.removeItem('civic_current_profile');
    localStorage.removeItem('civic_user_profile');
    localStorage.removeItem('civic_user_email');
    localStorage.removeItem('civicUser');
  }
  if ((event === 'SIGNED_IN' || event === 'INITIAL_SESSION') && session && session.user) {
    try {
      if (localStorage.getItem('civic_staff_session_active') === '1') return;
    } catch {}
    const u = session.user;
    const meta = u.user_metadata || {};
    const resolvedRole = resolveEffectiveRole({
      email: u.email,
      dbRole: null,
      staffVerified: false
    });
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
    } catch {}
  }
});

/**
 * Enforce strict Role-Based Access Control (RBAC) across every page
 */
function getCurrentPageFileName() {
  const path = (window.location.pathname || '').split('/').pop() || '';
  return (path || 'index.html').toLowerCase();
}

function revealCloakedPage() {
  const cloak = document.getElementById('civic-rbac-cloak');
  if (cloak) cloak.remove();
  document.documentElement.style.visibility = '';
}

function applyCivicRoleNavigation(role, profile) {
  const allowed = CIVIC_ROLE_ALLOWED_PAGES[role] || CIVIC_ROLE_ALLOWED_PAGES.citizen;
  const isHrefAllowed = (href) => {
    if (!href) return true;
    const clean = href.split('#')[0].split('?')[0].trim().toLowerCase();
    if (!clean.endsWith('.html')) return true;
    if (clean === 'index.html') return role === 'admin';
    return allowed.includes(clean);
  };

  // 1. Sidebar (#civic-nav-panel)
  const navPanel = document.getElementById('civic-nav-panel');
  if (navPanel) {
    // Persona switcher 3-button grid: ONLY visible to Admin
    const personaLinks = navPanel.querySelectorAll('div.grid.grid-cols-3 a');
    if (personaLinks.length === 3) {
      const personaBox = personaLinks[0].closest('div.grid.grid-cols-3');
      if (personaBox) {
        if (role === 'admin') {
          personaBox.classList.remove('hidden');
          personaLinks.forEach(a => a.classList.remove('hidden'));
        } else if (role === 'authority') {
          personaBox.remove();
        } else {
          personaBox.classList.add('hidden');
          personaLinks.forEach(a => a.classList.add('hidden'));
        }
      }
    }

    // Update Active Persona label (clean name only, never email ID)
    const displayName = formatCivicDisplayName(profile && profile.full_name, profile && profile.email, profile && profile.phone);
    const firstName = String(displayName).split(/\s+/)[0] || displayName;
    const roleLabel = role === 'admin' ? 'Admin' : (role === 'authority' ? 'Authority' : 'Citizen');
    navPanel.querySelectorAll('span.text-blue-600.font-bold').forEach(sp => {
      sp.textContent = `${roleLabel} (${firstName})`;
    });

    // Filter sidebar screen links and renumber cleanly (remove unauthorized links for Authority)
    let visibleNum = 1;
    navPanel.querySelectorAll('a[href$=".html"]').forEach(a => {
      if (a.closest('div.grid.grid-cols-3')) return;
      const href = a.getAttribute('href') || '';
      const cleanHref = href.split('#')[0].split('?')[0].trim().toLowerCase();
      const showForRole = role === 'authority'
        ? (cleanHref === 'authority.html' || cleanHref === 'maintenance.html')
        : isHrefAllowed(href);

      if (showForRole) {
        a.classList.remove('hidden');
        a.style.display = '';
        const badge = a.querySelector('span.w-6.h-6');
        if (badge) badge.textContent = String(visibleNum++);
      } else if (role === 'authority') {
        a.remove();
      } else {
        a.classList.add('hidden');
      }
    });

    // Update "All 10 Screens" heading for non-admins
    navPanel.querySelectorAll('span').forEach(sp => {
      const txt = sp.textContent.trim();
      if (txt === 'All 10 Screens' && role !== 'admin') {
        sp.textContent = role === 'authority' ? 'Authority Portal' : 'Citizen Menu';
      }
      if (txt === '1-Click Jump' && role === 'authority') {
        sp.textContent = 'Official Only';
      }
    });

    // Hide/remove Master SPA index.html footer row for non-admins & inject Sign Out button
    const masterLink = navPanel.querySelector('a[href="index.html"]');
    if (masterLink && masterLink.parentElement) {
      if (role === 'authority') {
        masterLink.parentElement.remove();
      } else if (role !== 'admin') {
        masterLink.parentElement.classList.add('hidden');
      } else {
        masterLink.parentElement.classList.remove('hidden');
      }
    }

    if (!document.getElementById('civic-sidebar-signout')) {
      const btn = document.createElement('button');
      btn.id = 'civic-sidebar-signout';
      btn.type = 'button';
      btn.onclick = () => civicSignOut();
      btn.className = 'mt-1 w-full py-2 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer';
      btn.innerHTML = '<span class="material-symbols-outlined text-[15px]">logout</span><span>Sign Out</span>';
      navPanel.appendChild(btn);
    }
  }

  // 2. Top Header (#civic-topbar) links
  const topbar = document.getElementById('civic-topbar');
  if (topbar) {
    if (role === 'authority') {
      const brandLink = topbar.querySelector('a[href="home.html"]');
      if (brandLink) brandLink.setAttribute('href', 'authority.html');
      const profBtn = topbar.querySelector('button[onclick*="profile.html"]');
      if (profBtn) {
        profBtn.setAttribute('title', 'Sign Out (Authority)');
        profBtn.onclick = () => {
          if (confirm('Sign out of Authority Portal?')) civicSignOut();
        };
      }
    }
    topbar.querySelectorAll('nav a').forEach(a => {
      const href = a.getAttribute('href') || '';
      const cleanHref = href.split('#')[0].split('?')[0].trim().toLowerCase();
      const showInTopbar = role === 'authority'
        ? (cleanHref === 'authority.html' || cleanHref === 'maintenance.html')
        : isHrefAllowed(href);
      if (showInTopbar) {
        a.classList.remove('hidden');
        a.style.display = '';
      } else if (role === 'authority') {
        a.remove();
      } else {
        a.classList.add('hidden');
      }
    });
  }

  // 3. Footer links & columns
  document.querySelectorAll('footer a').forEach(a => {
    const href = a.getAttribute('href') || '';
    const cleanHref = href.split('#')[0].split('?')[0].trim().toLowerCase();
    const li = a.closest('li') || a;
    const showInFooter = role === 'authority'
      ? (cleanHref === 'authority.html' || cleanHref === 'maintenance.html')
      : isHrefAllowed(href);
    if (showInFooter) {
      li.classList.remove('hidden');
      li.style.display = '';
    } else if (role === 'authority') {
      li.remove();
    } else {
      li.classList.add('hidden');
    }
  });
  document.querySelectorAll('footer > div:first-child > div').forEach(col => {
    const heading = col.querySelector('p.font-semibold');
    const ul = col.querySelector('ul');
    if (heading && ul) {
      const remaining = ul.querySelectorAll('li:not(.hidden)');
      if (remaining.length === 0) col.classList.add('hidden');
      else col.classList.remove('hidden');
    }
  });
}

async function enforceCivicPageAccess() {
  const page = getCurrentPageFileName();
  if (page === 'login.html') {
    revealCloakedPage();
    return;
  }

  const profile = await getUserProfile();
  if (page === 'index.html') {
    if (profile) {
      const preRole = resolveEffectiveRole({
        email: profile.email,
        dbRole: profile.dbRole || profile.role,
        staffVerified: !!profile.staffVerified,
        staffRole: profile.role,
        staffId: profile.id
      });
      if (preRole === 'authority') {
        window.location.replace('authority.html');
        return;
      }
    }
    revealCloakedPage();
    return;
  }

  if (!profile) {
    window.location.replace('login.html');
    return;
  }

  const role = resolveEffectiveRole({
    email: profile.email,
    dbRole: profile.dbRole || profile.role,
    staffVerified: !!profile.staffVerified,
    staffRole: profile.role,
    staffId: profile.id
  });
  profile.role = role;

  // Enforce Admin user/email block — cut access & sign out immediately
  if (role !== 'admin') {
    const blk = await civicCheckAccountBlocked({
      email: profile.email,
      phone: profile.phone,
      id: profile.id
    });
    if (blk && blk.blocked) {
      try { await supabase.auth.signOut(); } catch {}
      try {
        localStorage.removeItem('civic_staff_session_active');
        localStorage.removeItem('civic_current_profile');
        localStorage.removeItem('civic_user_profile');
        localStorage.removeItem('civic_user_email');
        localStorage.removeItem('civicUser');
        sessionStorage.setItem('civic_blocked_login_notice', JSON.stringify({
          identifier: profile.email || profile.phone || profile.full_name || 'Your account',
          reason: blk.reason || 'Too many fake reports submitted.'
        }));
      } catch {}
      window.location.replace('login.html?blocked=1');
      return;
    }
  }

  // If Admin just returned to home.html right from Google OAuth, route straight to admin.html
  try {
    if (page === 'home.html' && role === 'admin' && localStorage.getItem('civic_oauth_just_signed_in') === '1') {
      localStorage.removeItem('civic_oauth_just_signed_in');
      window.location.replace('admin.html');
      return;
    }
    localStorage.removeItem('civic_oauth_just_signed_in');
  } catch {}

  const allowed = CIVIC_ROLE_ALLOWED_PAGES[role] || CIVIC_ROLE_ALLOWED_PAGES.citizen;
  if (!allowed.includes(page)) {
    window.location.replace(getPortalRouteForRole(role));
    return;
  }

  applyCivicRoleNavigation(role, profile);
  revealCloakedPage();
}

window.addEventListener('DOMContentLoaded', () => {
  enforceCivicPageAccess();
});
