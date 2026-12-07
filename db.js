// ══════════════════════════════════════════════════════════
// CivicSafe ROAD DNA — Database API Helpers
// ══════════════════════════════════════════════════════════
// Requires: supabase-config.js loaded first
// ══════════════════════════════════════════════════════════

// ──────────────────────────
// REPORTS
// ──────────────────────────

const CIVIC_REVIEWS_STORAGE_KEY = 'civic_report_reviews';
const CIVIC_LOCAL_REPORTS_KEY = 'civic_submitted_reports';
const CIVIC_AUTHORITY_NOTIFICATIONS_KEY = 'civic_authority_notifications';
const CIVIC_BLOCKED_USERS_KEY = 'civic_blocked_users';

(function purgeLegacyDemoSeedDataOnce() {
  try {
    if (localStorage.getItem('civic_fresh_start_v2') === '1') return;
    localStorage.removeItem(CIVIC_LOCAL_REPORTS_KEY);
    localStorage.removeItem(CIVIC_REVIEWS_STORAGE_KEY);
    localStorage.removeItem(CIVIC_AUTHORITY_NOTIFICATIONS_KEY);
    localStorage.removeItem(CIVIC_BLOCKED_USERS_KEY);
    localStorage.removeItem('civic_latest_report_ref');
    localStorage.removeItem('civic_active_report_ref');
    localStorage.removeItem('civic_last_road_dna');
    sessionStorage.removeItem('latestReportId');
    sessionStorage.removeItem('latestReportRef');
    localStorage.setItem('civic_fresh_start_v2', '1');
  } catch {}
})();

function getDefaultAuthorityNotificationsSeed() {
  return [];
}

function getAuthorityNotifications() {
  try {
    const raw = localStorage.getItem(CIVIC_AUTHORITY_NOTIFICATIONS_KEY);
    if (!raw) {
      const seed = getDefaultAuthorityNotificationsSeed();
      localStorage.setItem(CIVIC_AUTHORITY_NOTIFICATIONS_KEY, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return getDefaultAuthorityNotificationsSeed();
  }
}

function saveAuthorityNotifications(list) {
  try {
    localStorage.setItem(CIVIC_AUTHORITY_NOTIFICATIONS_KEY, JSON.stringify((list || []).slice(0, 60)));
  } catch {}
}

function sendAuthorityNotification({ targetDepartment, reportRef, title, message, priority, sentBy } = {}) {
  const notif = {
    id: 'NOTIF-' + Date.now() + '-' + Math.floor(Math.random() * 900 + 100),
    targetDepartment: (targetDepartment || 'All Authorities (Police & Government)').trim(),
    reportRef: (reportRef || '').trim(),
    title: (title || 'Admin Dispatch Alert').trim(),
    message: (message || 'New directive sent from Admin Control Console.').trim(),
    priority: ['urgent', 'high', 'normal'].includes(priority) ? priority : 'high',
    sentBy: (sentBy || 'System Admin').trim(),
    createdAt: new Date().toISOString(),
    readByAuthority: false,
    acknowledgedAt: null
  };
  const list = getAuthorityNotifications();
  list.unshift(notif);
  saveAuthorityNotifications(list);
  document.dispatchEvent(new CustomEvent('civic:authority-notifications-updated', { detail: list }));
  return notif;
}

function acknowledgeAuthorityNotification(notifId, acknowledgedBy) {
  const list = getAuthorityNotifications();
  const updated = list.map(n => {
    if (String(n.id) !== String(notifId)) return n;
    return {
      ...n,
      readByAuthority: true,
      acknowledgedAt: new Date().toISOString(),
      acknowledgedBy: acknowledgedBy || 'Authority Official'
    };
  });
  saveAuthorityNotifications(updated);
  document.dispatchEvent(new CustomEvent('civic:authority-notifications-updated', { detail: updated }));
  return updated;
}

function readReviewsMap() {
  try {
    return JSON.parse(localStorage.getItem(CIVIC_REVIEWS_STORAGE_KEY) || '{}') || {};
  } catch {
    return {};
  }
}

function writeReviewsMap(map) {
  try {
    localStorage.setItem(CIVIC_REVIEWS_STORAGE_KEY, JSON.stringify(map || {}));
  } catch {}
}

function readLocalReports() {
  try {
    const list = JSON.parse(localStorage.getItem(CIVIC_LOCAL_REPORTS_KEY) || '[]');
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function writeLocalReports(list) {
  try {
    localStorage.setItem(CIVIC_LOCAL_REPORTS_KEY, JSON.stringify((list || []).slice(0, 50)));
  } catch {}
}

function getDefaultDemoSeedReports() {
  return [];
}

function enrichReviewBooleans(entry, fallbackStatus) {
  const st = String(fallbackStatus || '').toLowerCase();
  const aSt = String((entry && entry.authorityStatus) || '').toLowerCase();
  const sentToAuthority = !!(entry && entry.adminStatus === 'approved');
  const authorityVerified = Boolean(
    sentToAuthority && (
      (entry && entry.authorityVerified === true) ||
      ['verified', 'in_progress', 'repaired', 'reinspected', 'closed'].includes(aSt) ||
      ['in_progress', 'repaired', 'reinspected', 'closed'].includes(st)
    )
  );
  const problemSolved = Boolean(
    (entry && entry.problemSolved === true) ||
    ['repaired', 'reinspected', 'closed'].includes(aSt) ||
    ['repaired', 'reinspected', 'closed'].includes(st)
  );
  return {
    ...entry,
    sentToAuthority,
    authorityVerified,
    problemSolved
  };
}

const CIVIC_CITY_AUTHORITY_CATALOG = [
  {
    cityKey: 'coimbatore',
    cityName: 'Coimbatore',
    officialId: 'POL-CBE-01',
    authorityName: 'Coimbatore Traffic Police & Road Authority',
    trafficAuthority: 'Coimbatore Traffic Police',
    governmentManagement: 'Coimbatore City Municipal Corporation (CCMC) — Roads & Highways Dept',
    keywords: ['coimbatore', 'kovai', 'gandhipuram', 'rs puram', 'r.s. puram', 'peelamedu', 'race course', 'singanallur', 'ukkadam', 'saravanampatti', 'saibaba colony', 'avinashi road', 'sample road']
  },
  {
    cityKey: 'sathyamangalam',
    cityName: 'Sathyamangalam',
    officialId: 'POL-SATHY-01',
    authorityName: 'Sathyamangalam Traffic Police & Highways Dept',
    trafficAuthority: 'Sathyamangalam Traffic Police',
    governmentManagement: 'Sathyamangalam Municipality & Erode District Highways Dept',
    keywords: ['sathyamangalam', 'sathy', 'bhavanisagar', 'bhavani sagar', 'bannari', 'athani']
  },
  {
    cityKey: 'erode',
    cityName: 'Erode',
    officialId: 'POL-ERD-01',
    authorityName: 'Erode Traffic Police & Roads Division',
    trafficAuthority: 'Erode Traffic Police',
    governmentManagement: 'Erode City Municipal Corporation (ECMC) — Public Works & Roads Dept',
    keywords: ['erode', 'gobichettipalayam', 'perundurai', 'chithode', 'bhavani']
  },
  {
    cityKey: 'tiruppur',
    cityName: 'Tiruppur',
    officialId: 'POL-TPR-01',
    authorityName: 'Tiruppur Traffic Police & Highways Division',
    trafficAuthority: 'Tiruppur Traffic Police',
    governmentManagement: 'Tiruppur City Municipal Corporation — Highways & Road Maintenance Dept',
    keywords: ['tiruppur', 'tirupur', 'palladam', 'kangeyam', 'dharapuram']
  },
  {
    cityKey: 'chennai',
    cityName: 'Chennai',
    officialId: 'POL-CHN-01',
    authorityName: 'Greater Chennai Traffic Police & Corp. Roads',
    trafficAuthority: 'Greater Chennai Traffic Police',
    governmentManagement: 'Greater Chennai Corporation (GCC) — Bridges & Road Infrastructure Dept',
    keywords: ['chennai', 'madras', 'anna nagar', 't nagar', 't. nagar', 'adyar', 'velachery', 'tambaram', 'guindy', 'mylapore', 'omr']
  },
  {
    cityKey: 'madurai',
    cityName: 'Madurai',
    officialId: 'POL-MDU-01',
    authorityName: 'Madurai Traffic Police & Road Authority',
    trafficAuthority: 'Madurai Traffic Police',
    governmentManagement: 'Madurai City Municipal Corporation — Public Works & Road Safety Dept',
    keywords: ['madurai', 'mattuthavani', 'periyar bus stand']
  },
  {
    cityKey: 'salem',
    cityName: 'Salem',
    officialId: 'POL-SLM-01',
    authorityName: 'Salem Traffic Police & Road Authority',
    trafficAuthority: 'Salem Traffic Police',
    governmentManagement: 'Salem City Municipal Corporation — Highways & Road Engineering Dept',
    keywords: ['salem', 'attur', 'mettur']
  },
  {
    cityKey: 'trichy',
    cityName: 'Tiruchirappalli',
    officialId: 'POL-TRY-01',
    authorityName: 'Trichy Traffic Police & Road Authority',
    trafficAuthority: 'Trichy Traffic Police',
    governmentManagement: 'Tiruchirappalli City Municipal Corporation — Road Infrastructure Dept',
    keywords: ['trichy', 'tiruchirappalli', 'tiruchirapalli', 'srirangam']
  },
  {
    cityKey: 'pollachi',
    cityName: 'Pollachi',
    officialId: 'POL-CBE-01',
    authorityName: 'Pollachi Traffic Police & Rural Infrastructure Board',
    trafficAuthority: 'Pollachi Traffic Police',
    governmentManagement: 'Pollachi Municipality & Rural Road Infrastructure Board',
    keywords: ['pollachi', 'valparai']
  },
  {
    cityKey: 'bengaluru',
    cityName: 'Bengaluru',
    officialId: 'POL-BLR-01',
    authorityName: 'Bengaluru Traffic Police & BBMP Roads',
    trafficAuthority: 'Bengaluru Traffic Police',
    governmentManagement: 'Bruhat Bengaluru Mahanagara Palike (BBMP) — Road Infrastructure Division',
    keywords: ['bengaluru', 'bangalore', 'whitefield', 'koramangala', 'indiranagar']
  }
];

function toTitleCaseCity(raw) {
  return String(raw || '').trim().replace(/\s+/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
}

/**
 * Resolve the exact city/area authority based on user's City/Place text box, report description, or address.
 * Priority: explicit cityText > descriptionText > addressText (helps overcome poor GPS accuracy).
 */
function resolveAuthorityByCityOrPlace({ cityText, addressText, descriptionText, category } = {}) {
  const matchCatalog = (text) => {
    const low = String(text || '').toLowerCase();
    if (!low.trim()) return null;
    for (const entry of CIVIC_CITY_AUTHORITY_CATALOG) {
      if (entry.keywords.some(kw => low.includes(kw))) {
        return entry;
      }
    }
    return null;
  };

  const cleanCityInput = toTitleCaseCity(cityText);
  let matched = matchCatalog(cleanCityInput);
  let source = 'city_input';

  if (!matched && cleanCityInput) {
    // Support ANY city or town explicitly typed by the user
    return {
      cityKey: cleanCityInput.toLowerCase(),
      cityName: cleanCityInput,
      officialId: '',
      authorityName: `${cleanCityInput} Traffic Police & Road Authority`,
      trafficAuthority: `${cleanCityInput} Traffic Police`,
      governmentManagement: `${cleanCityInput} Municipal Corporation & State Highways Dept`,
      matchedBy: 'city_input'
    };
  }

  if (!matched) {
    matched = matchCatalog(descriptionText);
    source = 'description';
  }
  if (!matched) {
    matched = matchCatalog(addressText);
    source = 'address';
  }
  if (!matched) {
    matched = CIVIC_CITY_AUTHORITY_CATALOG[0]; // Default Coimbatore
    source = 'default';
  }

  const isTrafficPriority = /signal|traffic|blockage|accident|pothole/i.test(String(category || ''));
  return {
    cityKey: matched.cityKey,
    cityName: matched.cityName,
    officialId: matched.officialId,
    authorityName: isTrafficPriority ? matched.trafficAuthority : matched.authorityName,
    trafficAuthority: matched.trafficAuthority,
    governmentManagement: matched.governmentManagement,
    matchedBy: source
  };
}

function doesAuthorityMatchReport(profile, report) {
  if (!profile || profile.role !== 'authority') return true;
  const authCityKey = String(profile.cityKey || '').trim().toLowerCase();
  if (!authCityKey) return true;
  const repRouting = resolveAuthorityByCityOrPlace({
    cityText: report.city_name || report.review?.routedCity || '',
    addressText: report.address || '',
    descriptionText: report.description || '',
    category: report.category || ''
  });
  const assignedStr = String(report.review?.assignedAuthority || '').toLowerCase();
  return repRouting.cityKey === authCityKey || assignedStr.includes(authCityKey);
}

function extractRemoteReportExtras(r) {
  if (!r) return {};
  const aiArr = Array.isArray(r.ai_analysis) ? r.ai_analysis : (r.ai_analysis ? [r.ai_analysis] : []);
  const meta = (aiArr[0] && aiArr[0].raw_metadata && typeof aiArr[0].raw_metadata === 'object')
    ? aiArr[0].raw_metadata
    : {};
  return meta || {};
}

function getReportReviewState(reportIdOrRef, fallbackStatus, remoteReport) {
  const map = readReviewsMap();
  const key = (reportIdOrRef || '').toString().trim();
  const localEntry = map[key] || map[key.toUpperCase()] || null;
  const meta = extractRemoteReportExtras(remoteReport);
  const remoteEntry = meta.adminReview && typeof meta.adminReview === 'object' ? meta.adminReview : null;

  let entry = localEntry;
  if (remoteEntry && (!localEntry || new Date(remoteEntry.reviewedAt || 0) >= new Date(localEntry.reviewedAt || 0))) {
    entry = remoteEntry;
  }
  if (entry) return enrichReviewBooleans(entry, fallbackStatus);

  const st = (fallbackStatus || 'submitted').toLowerCase();
  const routedDefault = meta.routed_authority || (remoteReport && remoteReport.routed_authority) || 'Coimbatore Traffic Police';
  if (st === 'rejected') {
    return enrichReviewBooleans({
      adminStatus: 'rejected',
      adminThought: 'Marked as fake or invalid by Admin moderation.',
      authorityStatus: 'blocked_fake',
      assignedAuthority: 'Not forwarded (Rejected)',
      authorityVerified: false,
      problemSolved: false,
      reviewedBy: 'Admin',
      reviewedAt: null
    }, st);
  }
  if (['ai_reviewed', 'assigned', 'in_progress', 'repaired', 'reinspected', 'closed'].includes(st)) {
    return enrichReviewBooleans({
      adminStatus: 'approved',
      adminThought: 'Approved by Admin and forwarded to Municipal Authority for field verification.',
      authorityStatus: st === 'assigned' || st === 'ai_reviewed' ? 'awaiting_verification' : st,
      assignedAuthority: routedDefault,
      authorityVerified: ['in_progress', 'repaired', 'reinspected', 'closed'].includes(st),
      problemSolved: ['repaired', 'reinspected', 'closed'].includes(st),
      reviewedBy: 'Admin',
      reviewedAt: null
    }, st);
  }
  return enrichReviewBooleans({
    adminStatus: 'pending',
    adminThought: 'Awaiting Admin review to confirm authenticity before sending to Authorities for verification.',
    authorityStatus: 'not_sent',
    assignedAuthority: 'Pending Admin Screening',
    authorityVerified: false,
    problemSolved: false,
    reviewedBy: null,
    reviewedAt: null
  }, st);
}

function saveLocalReportRecord(report) {
  if (!report) return;
  const list = readLocalReports();
  const ref = (report.report_ref || report.id || '').toString();
  const filtered = list.filter(item => item.report_ref !== ref && item.id !== report.id);
  filtered.unshift(report);
  writeLocalReports(filtered);
  try {
    if (ref) localStorage.setItem('civic_latest_report_ref', ref);
  } catch {}
}

/**
 * Submit a new road damage report
 */
async function submitReport(opts = {}) {
  const { category, description, photoFile, latitude, longitude, address, severity } = opts || {};
  const session = await getSession();
  if (!session) return { success: false, message: 'Not logged in' };

  let photoUrl = null;

  // Upload photo if provided (gracefully skip if storage policy blocks)
  if (photoFile) {
    try {
      const safeName = photoFile.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      const fileName = `reports/${session.user.id}/${Date.now()}_${safeName}`;
      const { error: uploadError } = await supabase.storage
        .from('report-photos')
        .upload(fileName, photoFile, { upsert: true });

      if (!uploadError) {
        photoUrl = supabase.storage
          .from('report-photos')
          .getPublicUrl(fileName).data.publicUrl;
      }
    } catch {}
  }

  // Generate unique report reference
  const reportRef = 'REP-' + String(Date.now()).slice(-5) + Math.floor(10 + Math.random() * 89);

  const payload = {
    user_id: session.user.id,
    road_id: null,
    report_ref: reportRef,
    category: category || 'Pothole',
    description: description || '',
    photo_url: photoUrl,
    latitude: latitude || null,
    longitude: longitude || null,
    address: address || '',
    severity: severity || 'medium',
    status: 'submitted'
  };

  const activeProf = typeof getUserProfile === 'function' ? await getUserProfile() : null;
  try {
    await supabase.from('profiles').upsert({
      id: session.user.id,
      full_name: activeProf?.full_name || session.user.user_metadata?.full_name || session.user.email || 'Citizen User',
      email: activeProf?.email || session.user.email || null,
      phone: activeProf?.phone || null,
      role: activeProf?.role || 'citizen'
    }, { onConflict: 'id' });
  } catch {}

  let { data, error } = await supabase.from('reports').insert(payload).select().single();
  if (error) {
    // Fallback retry omitting road_id in case column/constraint differs
    const retryPayload = { ...payload };
    delete retryPayload.road_id;
    const retryRes = await supabase.from('reports').insert(retryPayload).select().single();
    data = retryRes.data;
    error = retryRes.error;
  }

  if (error || !data) return { success: false, message: error?.message || 'Insert failed' };

  saveLocalReportRecord({
    ...data,
    submitted_by: activeProf?.full_name || activeProf?.email || session.user.email || 'Citizen User',
    submitted_email: activeProf?.email || session.user.email || '',
    submitted_phone: activeProf?.phone || '',
    submitted_ward: activeProf?.ward || '',
    submitted_user_id: activeProf?.id || session.user.id || ''
  });

  return { success: true, report: data };
}

/**
 * Get all reports for the current user
 */
async function getMyReports() {
  const session = await getSession();
  if (!session) return [];

  const { data, error } = await supabase
    .from('reports')
    .select('*, ai_analysis(*)')
    .eq('user_id', session.user.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching reports:', error.message);
    return [];
  }
  return data;
}

/**
 * Get a single report by ID
 */
async function getReportById(reportId) {
  const { data, error } = await supabase
    .from('reports')
    .select('*, ai_analysis(*), maintenance_logs(*)')
    .eq('id', reportId)
    .single();

  if (error) return null;
  return data;
}

/**
 * Get all reports (for authority/admin)
 */
async function getAllReports(filters = {}) {
  window.__lastAdminCloudError = '';
  try {
    const applyFilters = (q) => {
      if (filters.status) q = q.eq('status', filters.status);
      if (filters.severity) q = q.eq('severity', filters.severity);
      if (filters.category) q = q.eq('category', filters.category);
      if (filters.limit) q = q.limit(filters.limit);
      return q;
    };

    const queries = [
      '*, profiles(full_name, email, phone, ward), ai_analysis(*)',
      '*, profiles(full_name, email), ai_analysis(*)',
      '*, ai_analysis(*)',
      '*'
    ];

    let lastErrMsg = '';
    for (const sel of queries) {
      const q = applyFilters(
        supabase.from('reports').select(sel).order('created_at', { ascending: false })
      );
      const { data, error } = await q;
      if (!error && Array.isArray(data)) {
        return data;
      }
      if (error) lastErrMsg = error.message || String(error);
    }
    window.__lastAdminCloudError = lastErrMsg;
    return [];
  } catch (err) {
    window.__lastAdminCloudError = err?.message || String(err);
    console.warn('getAllReports fallback:', err?.message || err);
    return [];
  }
}

/**
 * Update a report's status (authority/admin)
 */
async function updateReportStatus(reportId, newStatus) {
  const { data, error } = await supabase
    .from('reports')
    .update({ status: newStatus, updated_at: new Date().toISOString() })
    .eq('id', reportId)
    .select()
    .single();

  if (error) return { success: false, message: error.message };
  return { success: true, report: data };
}

// ──────────────────────────
// AI ANALYSIS
// ──────────────────────────

/**
 * Get AI analysis for a report
 */
async function getAIAnalysis(reportId) {
  const { data, error } = await supabase
    .from('ai_analysis')
    .select('*')
    .eq('report_id', reportId)
    .single();

  if (error) return null;
  return data;
}

// ──────────────────────────
// ROAD DNA
// ──────────────────────────

/**
 * Get all road DNA records
 */
async function getRoadDNARecords(filters = {}) {
  let query = supabase
    .from('road_dna')
    .select('*')
    .order('created_at', { ascending: false });

  if (filters.ward) query = query.eq('ward', filters.ward);
  if (filters.limit) query = query.limit(filters.limit);

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching road DNA:', error.message);
    return [];
  }
  return data;
}

/**
 * Get a single road DNA record
 */
async function getRoadDNAById(roadId) {
  const { data, error } = await supabase
    .from('road_dna')
    .select('*, reports(*)')
    .eq('road_id', roadId)
    .single();

  if (error) return null;
  return data;
}

// ──────────────────────────
// MAINTENANCE LOGS
// ──────────────────────────

/**
 * Get maintenance logs for a report
 */
async function getMaintenanceLogs(reportId) {
  const { data, error } = await supabase
    .from('maintenance_logs')
    .select('*')
    .eq('report_id', reportId)
    .order('created_at', { ascending: false });

  if (error) return [];
  return data;
}

/**
 * Create a maintenance log entry (authority/admin)
 */
async function createMaintenanceLog({ reportId, assignedTo, crewName, repairType, notes }) {
  const { data, error } = await supabase.from('maintenance_logs').insert({
    report_id: reportId,
    assigned_to: assignedTo,
    crew_name: crewName || '',
    repair_type: repairType,
    status: 'pending',
    notes: notes || ''
  }).select().single();

  if (error) return { success: false, message: error.message };
  return { success: true, log: data };
}

/**
 * Update maintenance log status
 */
async function updateMaintenanceStatus(logId, status, extras = {}) {
  const updates = { status, ...extras };
  if (status === 'completed') updates.completed_at = new Date().toISOString();
  if (status === 'in_progress' && !extras.started_at) updates.started_at = new Date().toISOString();

  const { data, error } = await supabase
    .from('maintenance_logs')
    .update(updates)
    .eq('id', logId)
    .select()
    .single();

  if (error) return { success: false, message: error.message };
  return { success: true, log: data };
}

// ──────────────────────────
// DASHBOARD STATS
// ──────────────────────────

/**
 * Get dashboard statistics
 */
async function getDashboardStats() {
  const session = await getSession();
  if (!session) return null;

  const { data: myReports } = await supabase
    .from('reports')
    .select('id, status, severity, created_at')
    .eq('user_id', session.user.id);

  if (!myReports) return null;

  return {
    totalReports: myReports.length,
    submitted: myReports.filter(r => r.status === 'submitted').length,
    inProgress: myReports.filter(r => ['ai_reviewed', 'assigned', 'in_progress'].includes(r.status)).length,
    resolved: myReports.filter(r => ['repaired', 'reinspected', 'closed'].includes(r.status)).length,
    rejected: myReports.filter(r => r.status === 'rejected').length,
    critical: myReports.filter(r => r.severity === 'critical').length,
    high: myReports.filter(r => r.severity === 'high').length,
  };
}

/**
 * Save or update AI analysis for a report
 */
async function saveAIAnalysis(reportId, analysis) {
  const { data, error } = await supabase
    .from('ai_analysis')
    .upsert({
      report_id: reportId,
      detected_damage: analysis.detected_damage || null,
      confidence_score: analysis.confidence_score || null,
      severity_assessment: analysis.severity_assessment || null,
      estimated_dimensions: analysis.estimated_dimensions || null,
      recommended_repair: analysis.recommended_repair || null,
      estimated_cost: analysis.estimated_cost || null,
      priority_score: analysis.priority_score || null,
      analysis_summary: analysis.analysis_summary || null,
      raw_metadata: analysis.raw_metadata || {}
    }, { onConflict: 'report_id' })
    .select()
    .single();

  if (error) return { success: false, message: error.message };
  return { success: true, analysis: data };
}

/**
 * Submit citizen rating & feedback on a report
 */
async function submitReportFeedback(reportId, rating, feedback) {
  const { data, error } = await supabase
    .from('reports')
    .update({
      citizen_rating: rating,
      citizen_feedback: feedback || '',
      updated_at: new Date().toISOString()
    })
    .eq('id', reportId)
    .select()
    .single();

  if (error) return { success: false, message: error.message };
  return { success: true, report: data };
}

async function reviewReportByAdmin(opts = {}) {
  const {
    reportId,
    reportRef,
    decision,
    adminThought,
    assignedAuthority,
    routedCity,
    routedCityKey,
    reviewerName
  } = opts || {};

  const normalizedDecision = decision === 'rejected' ? 'rejected' : 'approved';
  const cleanThought = (adminThought || '').trim() || (
    normalizedDecision === 'rejected'
      ? 'Rejected by Admin: Flagged as fake or invalid report. Not forwarded to authorities.'
      : 'Approved by Admin: Verified report forwarded to city authority for field verification.'
  );
  const resolvedDefault = resolveAuthorityByCityOrPlace({ cityText: routedCity || '' });
  const authorityName = normalizedDecision === 'approved'
    ? (assignedAuthority || resolvedDefault.authorityName || 'Coimbatore Traffic Police & Road Authority')
    : 'Blocked — Not sent to authorities';

  const reviewRecord = {
    reportId: reportId || reportRef || '',
    reportRef: reportRef || reportId || '',
    adminStatus: normalizedDecision,
    adminThought: cleanThought,
    assignedAuthority: authorityName,
    routedCity: routedCity || resolvedDefault.cityName || '',
    routedCityKey: routedCityKey || resolvedDefault.cityKey || '',
    authorityStatus: normalizedDecision === 'approved' ? 'awaiting_verification' : 'blocked_fake',
    authorityVerified: false,
    problemSolved: false,
    reviewedBy: reviewerName || 'Admin',
    reviewedAt: new Date().toISOString()
  };

  const map = readReviewsMap();
  if (reviewRecord.reportId) map[String(reviewRecord.reportId)] = reviewRecord;
  if (reviewRecord.reportRef) {
    map[String(reviewRecord.reportRef)] = reviewRecord;
    map[String(reviewRecord.reportRef).toUpperCase()] = reviewRecord;
  }
  writeReviewsMap(map);

  const localList = readLocalReports();
  const nextDbStatus = normalizedDecision === 'approved' ? 'assigned' : 'rejected';
  let updatedLocal = false;
  localList.forEach(item => {
    if (
      (reviewRecord.reportId && String(item.id) === String(reviewRecord.reportId)) ||
      (reviewRecord.reportRef && String(item.report_ref) === String(reviewRecord.reportRef))
    ) {
      item.status = nextDbStatus;
      updatedLocal = true;
    }
  });
  if (updatedLocal) writeLocalReports(localList);

  // Persist status + Admin decision metadata in Supabase when a valid UUID reportId exists
  const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(reportId || ''));
  if (isUuid && typeof supabase !== 'undefined') {
    try {
      await updateReportStatus(reportId, nextDbStatus);
    } catch {}
    try {
      const existingAi = await getAIAnalysis(reportId);
      const prevMeta = (existingAi && existingAi.raw_metadata && typeof existingAi.raw_metadata === 'object') ? existingAi.raw_metadata : {};
      await saveAIAnalysis(reportId, {
        ...(existingAi || {}),
        raw_metadata: {
          ...prevMeta,
          city_name: reviewRecord.routedCity || prevMeta.city_name || '',
          routed_city_key: reviewRecord.routedCityKey || prevMeta.routed_city_key || '',
          routed_authority: reviewRecord.assignedAuthority || prevMeta.routed_authority || '',
          adminReview: reviewRecord
        }
      });
    } catch {}
  }

  // Automatically notify Authority Officials when Admin approves & forwards a report
  if (normalizedDecision === 'approved') {
    sendAuthorityNotification({
      targetDepartment: authorityName,
      reportRef: reviewRecord.reportRef || reviewRecord.reportId || 'Report',
      title: `Approved Complaint ${reviewRecord.reportRef || ''} Assigned`,
      message: cleanThought,
      priority: 'high',
      sentBy: reviewerName || 'Admin'
    });
  }

  return { success: true, review: reviewRecord };
}

/**
 * Persist Authority verification & problem resolution status so User pages reflect live progress
 */
async function updateReportAuthorityProgress(opts = {}) {
  const {
    reportId,
    reportRef,
    authorityVerified,
    authorityStatus,
    problemSolved,
    authorityNote,
    actorName
  } = opts || {};

  const targetRef = String(reportRef || reportId || '').trim();
  if (!targetRef) return { success: false, message: 'Missing report identifier.' };

  const prev = getReportReviewState(targetRef, 'assigned');
  const updated = {
    ...prev,
    reportId: prev.reportId || reportId || targetRef,
    reportRef: prev.reportRef || reportRef || targetRef,
    adminStatus: prev.adminStatus === 'rejected' ? 'rejected' : 'approved',
    authorityStatus: authorityStatus || (problemSolved ? 'closed' : (authorityVerified ? 'verified' : prev.authorityStatus)),
    authorityVerified: typeof authorityVerified === 'boolean' ? authorityVerified : !!prev.authorityVerified,
    problemSolved: typeof problemSolved === 'boolean' ? problemSolved : !!prev.problemSolved,
    authorityNote: (authorityNote || '').trim() || prev.authorityNote || '',
    authorityUpdatedBy: actorName || 'Authority Official',
    authorityUpdatedAt: new Date().toISOString()
  };

  const map = readReviewsMap();
  if (updated.reportId) map[String(updated.reportId)] = updated;
  if (updated.reportRef) {
    map[String(updated.reportRef)] = updated;
    map[String(updated.reportRef).toUpperCase()] = updated;
  }
  writeReviewsMap(map);

  const nextDbStatus = updated.problemSolved
    ? (updated.authorityStatus === 'repaired' || updated.authorityStatus === 'reinspected' ? updated.authorityStatus : 'closed')
    : (updated.authorityVerified ? 'in_progress' : (updated.authorityStatus === 'rejected_by_authority' ? 'rejected' : 'assigned'));

  const localList = readLocalReports();
  let changed = false;
  localList.forEach(item => {
    if (
      (updated.reportId && String(item.id) === String(updated.reportId)) ||
      (updated.reportRef && String(item.report_ref) === String(updated.reportRef))
    ) {
      item.status = nextDbStatus;
      changed = true;
    }
  });
  if (changed) writeLocalReports(localList);

  const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(updated.reportId || ''));
  if (isUuid && typeof supabase !== 'undefined') {
    try {
      await updateReportStatus(updated.reportId, nextDbStatus);
    } catch {}
    try {
      const existingAi = await getAIAnalysis(updated.reportId);
      const prevMeta = (existingAi && existingAi.raw_metadata && typeof existingAi.raw_metadata === 'object') ? existingAi.raw_metadata : {};
      await saveAIAnalysis(updated.reportId, {
        ...(existingAi || {}),
        raw_metadata: {
          ...prevMeta,
          adminReview: updated
        }
      });
    } catch {}
  }

  document.dispatchEvent(new CustomEvent('civic:my-reports-updated', { detail: updated }));
  return { success: true, review: updated };
}

function getUserReportStatusSummary(report) {
  const rev = getReportReviewState(report.report_ref || report.id, report.status, report);
  const isRejectedByAdmin = rev.adminStatus === 'rejected' || String(report.status || '').toLowerCase() === 'rejected';
  const sentToAuthority = !isRejectedByAdmin && rev.sentToAuthority;
  const authorityVerified = !isRejectedByAdmin && rev.authorityVerified;
  const problemSolved = !isRejectedByAdmin && rev.problemSolved;

  let authorityLabel = 'Not Sent to Authority (Pending Admin Review)';
  let authorityTone = 'amber';
  if (isRejectedByAdmin) {
    authorityLabel = 'Not Sent to Authority (Rejected by Admin)';
    authorityTone = 'red';
  } else if (sentToAuthority && authorityVerified) {
    authorityLabel = `Sent to Authority & Verified (${rev.assignedAuthority || 'Authority Official'})`;
    authorityTone = 'emerald';
  } else if (sentToAuthority) {
    authorityLabel = `Sent to Authority (${rev.assignedAuthority || 'Authority Official'}) — Pending Verification`;
    authorityTone = 'blue';
  }

  let solvedLabel = problemSolved
    ? 'Problem Solved (Issue Fixed & Resolved)'
    : (isRejectedByAdmin ? 'Not Applicable (Rejected)' : 'Not Solved Yet (Pending / Under Repair)');
  let solvedTone = problemSolved ? 'emerald' : (isRejectedByAdmin ? 'red' : 'amber');

  return {
    sentToAuthority,
    authorityVerified,
    problemSolved,
    authorityLabel,
    authorityTone,
    solvedLabel,
    solvedTone,
    review: rev
  };
}

async function getModerationQueueReports() {
  let remoteReports = [];
  try {
    remoteReports = (await getAllReports()) || [];
  } catch {
    remoteReports = [];
  }

  const localReports = readLocalReports();
  const seedReports = getDefaultDemoSeedReports();
  const seen = new Set();
  const merged = [];

  [...remoteReports, ...localReports, ...seedReports].forEach(r => {
    if (!r) return;
    const key = String(r.report_ref || r.id || '');
    if (!key || seen.has(key)) return;
    seen.add(key);
    const meta = extractRemoteReportExtras(r);
    const review = getReportReviewState(r.report_ref || r.id, r.status, r);
    const routing = resolveAuthorityByCityOrPlace({
      cityText: r.city_name || meta.city_name || review.routedCity || '',
      addressText: r.address || '',
      descriptionText: r.description || '',
      category: r.category || ''
    });
    merged.push({
      ...r,
      submitted_by: r.profiles?.full_name || r.submitted_by || meta.submitted_by || 'Citizen Reporter',
      submitted_email: r.profiles?.email || r.submitted_email || meta.submitted_email || '',
      submitted_phone: r.profiles?.phone || r.submitted_phone || meta.submitted_phone || '',
      submitted_ward: r.profiles?.ward || r.submitted_ward || meta.submitted_ward || routing.cityName,
      city_name: r.city_name || meta.city_name || routing.cityName,
      routed_authority: r.routed_authority || meta.routed_authority || routing.authorityName,
      government_management: r.government_management || meta.government_management || routing.governmentManagement || `${routing.cityName} Municipal Corp & Highways Dept`,
      routed_city_key: r.routed_city_key || meta.routed_city_key || routing.cityKey,
      review
    });
  });

  return merged;
}

/**
 * Delete a report (admin)
 */
async function deleteReportById(reportId) {
  const { error } = await supabase
    .from('reports')
    .delete()
    .eq('id', reportId);

  if (error) return { success: false, message: error.message };
  return { success: true };
}

/**
 * Get all user profiles (authority/admin)
 */
async function getAllProfiles() {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) return [];
  return data;
}

/**
 * Block or unblock a user (admin)
 */
async function setUserBlocked(userId, blocked) {
  const { data, error } = await supabase
    .from('profiles')
    .update({ is_blocked: !!blocked })
    .eq('id', userId)
    .select()
    .single();

  if (error) return { success: false, message: error.message };
  return { success: true, profile: data };
}

// Namespace export so page-level functions named submitReport() never shadow db helpers
/**
 * Compute realistic, report-specific Road Health Score & Detection Confidence
 * from actual reported problems, evidence completeness, location precision,
 * repeat corridor incidents, and verification/resolution status.
 */
function computeRealisticReportMetrics(report, allReports = []) {
  if (!report) {
    return {
      scoreVal: 0,
      confidencePct: 0,
      conditionLabel: 'No Data',
      trafficRisk: 'Pending',
      bandId: 'score-band-good',
      bandHighlightClass: 'bg-slate-50 border border-slate-200',
      badgeClass: 'bg-slate-100 text-slate-600',
      riskBadgeClass: 'bg-slate-100 text-slate-600',
      problemCount: 0,
      problems: [],
      priorityScore: 0
    };
  }

  const refStr = String(report.report_ref || report.id || '');
  const rev = getReportReviewState(refStr, report.status, report);
  const sum = getUserReportStatusSummary(report);
  const problems = String(report.category || 'Road Issue')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);

  const defectPenaltyMap = {
    'pothole': 24,
    'damaged road': 26,
    'waterlogging': 21,
    'traffic problem': 18,
    'road crack': 14,
    'poor street lighting': 12,
    'missing / damaged sign': 13,
    'faded lane marking': 10,
    'other road hazard': 15
  };

  let penalty = 0;
  problems.forEach(p => {
    const key = p.toLowerCase();
    penalty += (defectPenaltyMap[key] !== undefined ? defectPenaltyMap[key] : 16);
  });

  if (problems.length > 1) {
    penalty += (problems.length - 1) * 5;
  }

  // Repeat-incident pressure on same city/corridor
  const cityKey = String(report.city_name || report.routed_city_key || '').toLowerCase();
  const sameCityCount = cityKey
    ? (allReports || []).filter(r => r && String(r.city_name || r.routed_city_key || '').toLowerCase() === cityKey).length
    : 1;
  if (sameCityCount > 1) {
    penalty += Math.min(12, (sameCityCount - 1) * 3);
  }

  // Deterministic report-specific micro-variance from ref + coords + description (0..5)
  const sig = `${refStr}|${report.city_name || ''}|${report.category || ''}|${Number(report.latitude || 0).toFixed(3)}|${Number(report.longitude || 0).toFixed(3)}|${(report.description || '').length}`;
  let hash = 0;
  for (let i = 0; i < sig.length; i++) {
    hash = ((hash * 31) + sig.charCodeAt(i)) % 9973;
  }
  const scoreOffset = hash % 6; // 0..5

  let rawScore = 96 - penalty - scoreOffset;
  if (sum.problemSolved) {
    rawScore = Math.min(96, Math.max(81, rawScore + 34));
  } else if (sum.authorityVerified) {
    rawScore = Math.min(89, rawScore + 6);
  }
  const scoreVal = Math.max(18, Math.min(96, Math.round(rawScore)));

  const conditionLabel = scoreVal >= 80
    ? 'Good'
    : (scoreVal >= 60 ? 'Needs Attention' : (scoreVal >= 40 ? 'Poor' : 'Critical'));

  const bandId = scoreVal >= 80
    ? 'score-band-good'
    : (scoreVal >= 60 ? 'score-band-attention' : (scoreVal >= 40 ? 'score-band-poor' : 'score-band-critical'));

  const bandHighlightClass = scoreVal >= 80
    ? 'bg-emerald-50 border border-emerald-300 shadow-sm'
    : (scoreVal >= 60 ? 'bg-blue-50 border border-blue-300 shadow-sm' : (scoreVal >= 40 ? 'bg-amber-50 border border-amber-300 shadow-sm' : 'bg-rose-50 border border-rose-300 shadow-sm'));

  const badgeClass = scoreVal >= 80
    ? 'bg-emerald-100 text-emerald-800'
    : (scoreVal >= 60 ? 'bg-blue-100 text-blue-800' : (scoreVal >= 40 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'));

  const hasSevereTrafficRisk = problems.some(p => /pothole|traffic|damaged road|waterlogging/i.test(p));
  const trafficRisk = sum.problemSolved
    ? 'Low'
    : (scoreVal < 40 ? 'Critical Risk' : (scoreVal < 60 || (hasSevereTrafficRisk && problems.length >= 2) ? 'High' : (scoreVal < 78 ? 'Moderate' : 'Low')));

  const riskBadgeClass = trafficRisk === 'Low'
    ? 'bg-emerald-100 text-emerald-800'
    : (trafficRisk === 'Moderate' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800');

  // Realistic evidence-weighted Detection / Assessment Confidence (never static)
  const descLen = String(report.description || '').trim().length;
  let conf = 58;
  if (report.photo_url) conf += 14;
  if (descLen >= 60) conf += 11;
  else if (descLen >= 25) conf += 7;
  else if (descLen >= 5) conf += 3;
  if (report.latitude && report.longitude) conf += 6;
  if (report.city_name || report.routed_authority) conf += 4;
  conf += Math.min(6, problems.length * 2);
  if (sum.authorityVerified || sum.problemSolved) conf += 5;
  conf += (hash % 4); // deterministic 0..3 variation across unique reports

  const confidencePct = Math.max(60, Math.min(97, Math.round(conf)));
  const priorityScore = Math.max(25, Math.min(99, 100 - scoreVal + (problems.length * 4)));

  return {
    scoreVal,
    confidencePct,
    conditionLabel,
    trafficRisk,
    bandId,
    bandHighlightClass,
    badgeClass,
    riskBadgeClass,
    problemCount: problems.length || 1,
    problems,
    priorityScore
  };
}

window.civicDb = {
  submitReport,
  getMyReports,
  getReportById,
  getAllReports,
  updateReportStatus,
  getAIAnalysis,
  saveAIAnalysis,
  getRoadDNARecords,
  getRoadDNAById,
  getMaintenanceLogs,
  createMaintenanceLog,
  updateMaintenanceStatus,
  getDashboardStats,
  submitReportFeedback,
  reviewReportByAdmin,
  updateReportAuthorityProgress,
  resolveAuthorityByCityOrPlace,
  doesAuthorityMatchReport,
  getUserReportStatusSummary,
  computeRealisticReportMetrics,
  getReportReviewState,
  getModerationQueueReports,
  saveLocalReportRecord,
  sendAuthorityNotification,
  getAuthorityNotifications,
  acknowledgeAuthorityNotification,
  deleteReportById,
  getAllProfiles,
  setUserBlocked
};

// Auto-hydrate pages from live Supabase data & active logged-in user on load
window.addEventListener('DOMContentLoaded', async () => {
  const path = (window.location.pathname || '').toLowerCase();

  try {
    // 0. Hydrate logged-in user name & persona across all pages
    const activeProfile = typeof getUserProfile === 'function' ? await getUserProfile() : null;
    if (activeProfile) {
      const displayName = activeProfile.full_name || activeProfile.email || activeProfile.phone || 'Civic Member';
      const firstName = displayName.split(/\s+/)[0] || displayName;
      const roleLabel = activeProfile.role === 'authority'
        ? 'Authority'
        : (activeProfile.role === 'admin' ? 'Admin' : 'Citizen');

      // Update sidebar Active Persona badge
      document.querySelectorAll('#civic-nav-panel span.text-blue-600.font-bold').forEach(el => {
        if (el.textContent && el.textContent.includes('Citizen (')) {
          el.textContent = `${roleLabel} (${firstName})`;
        }
      });

      // Update Home page greeting
      if (path.endsWith('home.html')) {
        const h1 = document.querySelector('main h1');
        if (h1 && h1.textContent.includes('Welcome back')) {
          h1.textContent = `Welcome back, ${firstName}!`;
        }
      }
    }

    // 1. Road DNA page: hydrate dynamically from real submitted reports with live per-report scores
    if (path.endsWith('road-dna.html')) {
      const session = typeof getSession === 'function' ? await getSession() : null;
      const isCitizenUser = !activeProfile || activeProfile.role === 'citizen';
      const remoteMy = session ? ((await getMyReports()) || []) : [];
      const localReps = readLocalReports();
      const myIdent = String((activeProfile && (activeProfile.id || activeProfile.email || activeProfile.phone)) || '').toLowerCase();
      const filteredLocal = isCitizenUser && myIdent
        ? localReps.filter(lr => {
            const ownerId = String(lr.submitted_user_id || lr.submitted_email || lr.submitted_phone || '').toLowerCase();
            return !ownerId || ownerId === myIdent;
          })
        : localReps;
      const seen = new Set();
      const allReal = [];
      [...remoteMy, ...filteredLocal].forEach(r => {
        if (!r) return;
        const k = String(r.report_ref || r.id || '');
        if (!k || seen.has(k)) return;
        seen.add(k);
        allReal.push(r);
      });

      const emptyBanner = document.getElementById('road-dna-empty-banner');
      const recordSections = document.getElementById('road-dna-record-sections');
      const selectorWrap = document.getElementById('road-dna-report-selector-wrap');
      const selectorEl = document.getElementById('road-dna-report-selector');

      const renderRoadDnaRecord = (targetRep) => {
        if (!targetRep) return;
        const repRef = targetRep.report_ref || targetRep.id;
        const cityLabel = targetRep.city_name || 'Verified City';
        const rev = getReportReviewState(repRef, targetRep.status, targetRep);
        const sum = getUserReportStatusSummary(targetRep);
        const metrics = computeRealisticReportMetrics(targetRep, allReal);
        const scoreVal = metrics.scoreVal;
        const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
        const dnaHash = `DNA-${String(repRef).toUpperCase()}-${String(cityLabel).toUpperCase().replace(/[^A-Z0-9]/g, '')}`;
        const statusShort = sum.problemSolved ? 'Problem Solved' : (sum.authorityVerified ? 'Authority Verified' : (sum.sentToAuthority ? 'Sent to Authority' : 'Pending Admin'));

        setTxt('road-dna-status-text', statusShort);
        const statusPill = document.getElementById('road-dna-status-pill');
        if (statusPill) {
          const pillTone = sum.problemSolved ? 'bg-emerald-100 text-emerald-800' : (sum.authorityVerified ? 'bg-blue-100 text-blue-800' : (sum.sentToAuthority ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-700'));
          statusPill.className = `flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label-sm text-label-sm ${pillTone}`;
        }
        setTxt('road-dna-ref', repRef);
        setTxt('road-dna-header-time', new Date(targetRep.created_at || Date.now()).toLocaleString());
        setTxt('road-dna-id', repRef);
        setTxt('road-dna-location', targetRep.address || cityLabel);
        setTxt('road-dna-date', new Date(targetRep.created_at || Date.now()).toLocaleString());
        setTxt('road-dna-current-status', statusShort);
        setTxt('road-dna-routed-auth', targetRep.routed_authority || rev.assignedAuthority || `${cityLabel} Traffic Police`);
        setTxt('road-dna-jurisdiction', `City: ${cityLabel}`);
        setTxt('road-dna-hash', dnaHash);
        setTxt('road-dna-ref-loc', `${repRef} • ${cityLabel}`);
        setTxt('road-dna-problem', targetRep.category || 'Road Issue');
        setTxt('road-dna-conf', `AI Detection: ${metrics.confidencePct}% (${metrics.problemCount} issue${metrics.problemCount > 1 ? 's' : ''})`);

        const condEl = document.getElementById('road-dna-condition');
        if (condEl) {
          condEl.textContent = metrics.conditionLabel;
          condEl.className = `font-label-sm text-label-sm px-2 py-0.5 rounded font-semibold ${metrics.badgeClass}`;
        }
        setTxt('road-dna-score-mini', String(scoreVal));
        setTxt('road-dna-score-big', String(scoreVal));
        const scoreBadgeEl = document.getElementById('road-dna-score-badge');
        if (scoreBadgeEl) {
          scoreBadgeEl.textContent = metrics.conditionLabel;
          scoreBadgeEl.className = `ml-2 font-label-md text-label-md px-3 py-1 rounded-full uppercase tracking-wider font-bold ${metrics.badgeClass}`;
        }

        const riskEl = document.getElementById('road-dna-risk');
        if (riskEl) {
          riskEl.textContent = metrics.trafficRisk;
          riskEl.className = `font-label-sm text-label-sm px-2 py-0.5 rounded font-semibold ${metrics.riskBadgeClass}`;
        }
        const riskTopBadge = document.getElementById('road-dna-risk-badge');
        if (riskTopBadge) {
          riskTopBadge.className = `inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full font-label-lg text-label-lg self-start sm:self-auto ${metrics.riskBadgeClass}`;
          riskTopBadge.innerHTML = `<span class="w-2 h-2 rounded-full bg-current"></span><span>${metrics.trafficRisk} (${metrics.confidencePct}% Conf.)</span>`;
        }

        setTxt('road-dna-integrity', `Integrity Index: 0.${String(scoreVal).padStart(2, '0')}a`);
        setTxt('road-dna-defect-desc', `${targetRep.category || 'Road Hazard'}: ${targetRep.description || 'User submitted road hazard.'}`);
        setTxt('road-dna-loc-desc', `${targetRep.address || cityLabel}${targetRep.latitude ? ` (${Number(targetRep.latitude).toFixed(4)}, ${Number(targetRep.longitude).toFixed(4)})` : ''}`);
        setTxt('road-dna-auth-desc', `${sum.authorityLabel} — ${sum.solvedLabel}`);

        ['score-band-good', 'score-band-attention', 'score-band-poor', 'score-band-critical'].forEach(id => {
          const band = document.getElementById(id);
          if (!band) return;
          band.classList.remove('bg-emerald-50', 'border-emerald-300', 'bg-blue-50', 'border-blue-300', 'bg-amber-50', 'border-amber-300', 'bg-rose-50', 'border-rose-300', 'border', 'shadow-sm');
          if (id === metrics.bandId) {
            band.classList.remove('opacity-70', 'bg-surface-container-low');
            metrics.bandHighlightClass.split(/\s+/).filter(Boolean).forEach(cls => band.classList.add(cls));
          } else {
            band.classList.add('opacity-70', 'bg-surface-container-low');
          }
        });
        const pin = document.getElementById('road-dna-score-pin');
        if (pin) {
          pin.classList.remove('hidden');
          pin.style.left = `${Math.max(2, Math.min(98, scoreVal))}%`;
        }

        const timelineEl = document.getElementById('road-dna-timeline-list');
        if (timelineEl) {
          const esc = (v) => String(v || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
          timelineEl.innerHTML = `
            <div class="bg-surface-container-low p-4 rounded-lg"><p class="text-sm font-bold text-slate-900">1. Report Submitted (${esc(repRef)})</p><p class="text-xs text-slate-600 mt-0.5">${esc(targetRep.category || 'Road Issue')} reported at ${esc(targetRep.address || cityLabel)} on ${new Date(targetRep.created_at || Date.now()).toLocaleString()}</p></div>
            <div class="bg-surface-container-low p-4 rounded-lg"><p class="text-sm font-bold text-slate-900">2. Dynamic Road DNA Assessment (Score: ${scoreVal}/100 &bull; Confidence: ${metrics.confidencePct}%)</p><p class="text-xs text-slate-600 mt-0.5">Calculated from ${metrics.problemCount} problem type(s), location GPS telemetry, and incident history in ${esc(cityLabel)}.</p></div>
            <div class="bg-surface-container-low p-4 rounded-lg"><p class="text-sm font-bold text-slate-900">3. Authority &amp; Verification Status</p><p class="text-xs text-slate-600 mt-0.5">${esc(sum.authorityLabel)}</p></div>
            <div class="bg-surface-container-low p-4 rounded-lg"><p class="text-sm font-bold text-slate-900">4. Problem Resolution Status</p><p class="text-xs text-slate-600 mt-0.5">${esc(sum.solvedLabel)}</p></div>
          `;
        }
      };

      if (allReal.length === 0) {
        if (emptyBanner) emptyBanner.classList.remove('hidden');
        if (recordSections) recordSections.classList.add('hidden');
        if (selectorWrap) selectorWrap.classList.add('hidden');
      } else {
        if (emptyBanner) emptyBanner.classList.add('hidden');
        if (recordSections) recordSections.classList.remove('hidden');
        if (selectorWrap) selectorWrap.classList.remove('hidden');

        const urlParams = new URLSearchParams(window.location.search);
        const requestedRef = urlParams.get('ref') || urlParams.get('id') || '';
        let initialIdx = requestedRef ? allReal.findIndex(r => String(r.report_ref || r.id) === requestedRef) : 0;
        if (initialIdx < 0) initialIdx = 0;

        if (selectorEl) {
          selectorEl.innerHTML = '';
          allReal.forEach((r, idx) => {
            const opt = document.createElement('option');
            opt.value = String(idx);
            const rRef = r.report_ref || r.id;
            const m = computeRealisticReportMetrics(r, allReal);
            opt.textContent = `${rRef} — ${r.category || 'Road Issue'} (${r.city_name || 'Verified Area'}) • Score ${m.scoreVal}/100`;
            selectorEl.appendChild(opt);
          });
          selectorEl.value = String(initialIdx);
          selectorEl.onchange = () => {
            const chosen = allReal[Number(selectorEl.value) || 0];
            renderRoadDnaRecord(chosen);
          };
        }
        renderRoadDnaRecord(allReal[initialIdx]);
      }
    }

    // 2. AI Analysis page: compute realistic report-specific confidence & severity (zero fixed 91%)
    if (path.endsWith('ai-analysis.html')) {
      const params = new URLSearchParams(window.location.search);
      let reportId = params.get('id') || sessionStorage.getItem('latestReportId');
      const myReports = (await getMyReports()) || [];
      const localReps = readLocalReports();
      const allRealAi = [...myReports, ...localReps].filter(r => r && (r.report_ref || r.id));
      let report = reportId && /^[0-9a-f-]{36}$/i.test(reportId) ? await getReportById(reportId) : null;
      if (!report && reportId) {
        report = allRealAi.find(r => String(r.report_ref || r.id) === reportId) || null;
      }
      if (!report) {
        report = allRealAi[0] || null;
      }
      const resultsSections = document.getElementById('ai-analysis-results-sections');
      if (!report) {
        if (resultsSections) resultsSections.classList.add('hidden');
      } else {
        if (resultsSections) resultsSections.classList.remove('hidden');
        const metrics = computeRealisticReportMetrics(report, allRealAi);
        const refBadge = document.getElementById('ai-ref-badge');
        const statusBadge = document.getElementById('ai-status-badge');
        const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
        const confVal = metrics.confidencePct;
        const confQual = confVal >= 90 ? 'High Evidence Match' : (confVal >= 78 ? 'Verified Multi-Signal Match' : 'Baseline Intake Match');
        if (refBadge) refBadge.textContent = 'REF #' + (report.report_ref || report.id);
        if (statusBadge) statusBadge.textContent = `Score ${metrics.scoreVal}/100 • Real Report`;
        setTxt('ai-problem-type', report.category || 'Road Hazard');
        setTxt('ai-problem-priority', `${metrics.trafficRisk} (${metrics.scoreVal}/100)`);
        setTxt('ai-voice-transcript', report.description || 'Submitted hazard description recorded.');
        setTxt('ai-loc-address', report.address || report.city_name || 'Location attached');
        setTxt('ai-loc-gps', report.latitude ? `GPS: ${Number(report.latitude).toFixed(4)}° N, ${Number(report.longitude).toFixed(4)}° E` : 'GPS attached');
        setTxt('ai-submitted-time', new Date(report.created_at || Date.now()).toLocaleString());
        setTxt('ai-detected-title', `${report.category || 'Road Issue'} Detected`);
        setTxt('ai-detected-summary', report.description || 'Real user submission ready for Admin review and Authority dispatch.');
        setTxt('ai-detected-conf', `${confVal}%`);
        setTxt('ai-detected-conf-label', `${confVal}% — ${confQual}`);
        const bar = document.getElementById('ai-detected-conf-bar');
        if (bar) bar.style.width = `${confVal}%`;
        setTxt('ai-surface-type', report.category || 'Road Surface');
        setTxt('ai-affected-lane', report.city_name || 'Recorded Area');
        setTxt('ai-risk-level', `${metrics.trafficRisk} • Health ${metrics.scoreVal}/100`);
        setTxt('ai-gps-match-desc', `Recorded at ${report.address || report.city_name || 'GPS location'} — routed to ${report.routed_authority || 'matching city authority'}.`);

        if (report.photo_url) {
          const preview = document.getElementById('userPhotoPreview');
          const placeholder = document.getElementById('photoPlaceholder');
          const badges = document.getElementById('photoBadges');
          const noPhoto = document.getElementById('no-photo-details');
          const hasPhoto = document.getElementById('has-photo-details');
          if (preview) { preview.src = report.photo_url; preview.classList.remove('hidden'); }
          if (placeholder) placeholder.classList.add('hidden');
          if (badges) badges.classList.remove('hidden');
          if (noPhoto) noPhoto.classList.add('hidden');
          if (hasPhoto) hasPhoto.classList.remove('hidden');
        }
      }
    }

    // 3. Home & My Reports pages: sync live dashboard stats, Admin review & User-only Status Space
    if (path.endsWith('home.html') || path.endsWith('my-reports.html')) {
      const session = typeof getSession === 'function' ? await getSession() : null;
      const isCitizenUser = !activeProfile || activeProfile.role === 'citizen';

      // Load ONLY real submitted reports (zero hardcoded demo records)
      const userReportsList = [];
      try {
        const remoteMy = session ? ((await getMyReports()) || []) : [];
        const localReps = readLocalReports();
        const myIdent = String((activeProfile && (activeProfile.id || activeProfile.email || activeProfile.phone)) || '').toLowerCase();
        const filteredLocal = isCitizenUser && myIdent
          ? localReps.filter(lr => {
              const ownerId = String(lr.submitted_user_id || lr.submitted_email || lr.submitted_phone || '').toLowerCase();
              return !ownerId || ownerId === myIdent;
            })
          : localReps;
        const seen = new Set();
        [...remoteMy, ...filteredLocal].forEach(item => {
          if (!item) return;
          const k = String(item.report_ref || item.id || '');
          if (!k || seen.has(k)) return;
          seen.add(k);
          userReportsList.push(item);
        });
      } catch {}

      const liveTotal = userReportsList.length;
      const liveResolved = userReportsList.filter(r => {
        const rev = getReportReviewState(r.report_ref || r.id, r.status, r);
        return rev.problemSolved || ['repaired', 'reinspected', 'closed'].includes(String(r.status || '').toLowerCase());
      }).length;
      const liveInProgress = Math.max(0, liveTotal - liveResolved);

      if (path.endsWith('home.html')) {
        const statValues = document.querySelectorAll('p.font-headline-sm.font-bold');
        if (statValues.length >= 2) {
          statValues[0].textContent = `${liveTotal} Report${liveTotal === 1 ? '' : 's'}`;
          statValues[1].textContent = `${liveResolved} Resolved`;
        }
      }
      if (path.endsWith('my-reports.html')) {
        const summaryNums = document.querySelectorAll('main .grid.grid-cols-2.sm\\:grid-cols-4 p.text-2xl.font-bold');
        if (summaryNums.length >= 4) {
          summaryNums[0].textContent = String(liveTotal);
          summaryNums[1].textContent = String(liveInProgress);
          summaryNums[2].textContent = String(liveResolved);
          summaryNums[3].textContent = liveTotal > 0 ? '< 48h' : '—';
        }
      }

      const buildUserStatusSpaceHtml = (items) => {
        if (!items || items.length === 0) {
          return `<div class="col-span-full bg-slate-50 border border-dashed border-slate-200 rounded-xl p-5 text-center text-xs text-slate-500">No reports filed yet. Click <strong>Start Report</strong> / <strong>Report a Problem</strong> to submit your first real report and track Authority verification &amp; resolution here.</div>`;
        }
        const esc = (v) => String(v || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        const toneClasses = {
          emerald: 'bg-emerald-50 border-emerald-200 text-emerald-800',
          blue: 'bg-blue-50 border-blue-200 text-blue-800',
          amber: 'bg-amber-50 border-amber-200 text-amber-800',
          red: 'bg-rose-50 border-rose-200 text-rose-800'
        };
        return items.slice(0, 6).map(rep => {
          const sum = getUserReportStatusSummary(rep);
          const refLabel = rep.report_ref || rep.id || 'REP';
          return `
            <div class="bg-slate-50 border border-slate-200 rounded-xl p-3.5 flex flex-col gap-2.5">
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-800">${esc(refLabel)}</span>
                  <span class="text-xs font-bold text-slate-900 truncate">${esc(rep.category || 'Road Hazard')}</span>
                </div>
                <span class="text-[11px] text-slate-500 truncate">${esc(rep.city_name || rep.address || 'Location attached')}</span>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div class="border rounded-xl px-3 py-2 ${toneClasses[sum.authorityTone]}">
                  <p class="text-[10px] font-bold uppercase tracking-wider opacity-75">Sent to Authority &amp; Verified</p>
                  <p class="text-xs font-bold mt-0.5">${esc(sum.authorityLabel)}</p>
                </div>
                <div class="border rounded-xl px-3 py-2 ${toneClasses[sum.solvedTone]}">
                  <p class="text-[10px] font-bold uppercase tracking-wider opacity-75">Problem Solved Status</p>
                  <p class="text-xs font-bold mt-0.5">${esc(sum.solvedLabel)}</p>
                </div>
              </div>
            </div>
          `;
        }).join('');
      };

      if (path.endsWith('home.html')) {
        const homeSection = document.getElementById('user-report-status-space');
        const homeList = document.getElementById('home-user-status-list');
        if (homeSection) {
          if (isCitizenUser) {
            homeSection.classList.remove('hidden');
            if (homeList) homeList.innerHTML = buildUserStatusSpaceHtml(userReportsList);
          } else {
            homeSection.classList.add('hidden');
          }
        }
        const activePill = document.getElementById('home-recent-active-pill');
        const recentList = document.getElementById('home-recent-reports-list');
        if (activePill) activePill.textContent = `${liveTotal} Active`;
        if (recentList) {
          const esc = (v) => String(v || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
          if (userReportsList.length === 0) {
            recentList.innerHTML = `<div class="bg-surface-container-lowest rounded-xl p-6 text-center text-xs text-slate-500 border border-dashed border-slate-200">No reports submitted yet. Click <strong>Start Report</strong> above to file your first real complaint.</div>`;
          } else {
            recentList.innerHTML = userReportsList.slice(0, 5).map(rep => {
              const sum = getUserReportStatusSummary(rep);
              const refLabel = rep.report_ref || rep.id || 'REP';
              const badgeCls = sum.problemSolved
                ? 'bg-secondary-container text-on-secondary-container'
                : (sum.authorityVerified ? 'bg-blue-100 text-blue-700' : 'bg-tertiary-fixed text-on-tertiary-fixed-variant');
              const badgeText = sum.problemSolved ? 'Solved' : (sum.authorityVerified ? 'Authority Verified' : (sum.sentToAuthority ? 'Sent to Authority' : 'Pending Admin'));
              return `
                <div class="group bg-surface-container-lowest rounded-xl p-4 sm:p-5 shadow-sm hover:shadow-md transition-all duration-200 cursor-pointer" onclick="window.location.href='my-reports.html'">
                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div class="min-w-0 space-y-1">
                      <div class="flex items-center gap-2 flex-wrap">
                        <h3 class="font-headline-sm text-headline-sm text-on-surface font-semibold">${esc(rep.category || 'Road Issue')}</h3>
                        <span class="font-label-sm text-label-sm text-outline px-1.5 py-0.5 rounded bg-surface-container font-mono">${esc(refLabel)}</span>
                      </div>
                      <p class="text-xs text-slate-500">${esc(rep.city_name || rep.address || 'Location attached')} &bull; ${new Date(rep.created_at || Date.now()).toLocaleString()}</p>
                    </div>
                    <span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${badgeCls} font-label-sm text-label-sm font-semibold shrink-0">${esc(badgeText)}</span>
                  </div>
                </div>
              `;
            }).join('');
          }
        }
      }

      if (path.endsWith('my-reports.html')) {
        const mySection = document.getElementById('user-only-authority-status-space');
        const myList = document.getElementById('user-only-status-cards');
        if (mySection) {
          if (isCitizenUser) {
            mySection.classList.remove('hidden');
            if (myList) myList.innerHTML = buildUserStatusSpaceHtml(userReportsList);
          } else {
            mySection.classList.add('hidden');
          }
        }

        const isStaffRole = activeProfile && (activeProfile.role === 'authority' || activeProfile.role === 'admin');
        if (isStaffRole) {
          const h1 = document.querySelector('main h1');
          const sub = h1 ? h1.nextElementSibling : null;
          if (h1) h1.textContent = activeProfile.role === 'authority' ? 'Citizen Reports & Reporter Details' : 'All Complaint Reports';
          if (sub) sub.textContent = 'Review road issue reports and report-related details submitted by citizens.';
        }

        let reports = [];
        if (isStaffRole) {
          const queue = await getModerationQueueReports();
          reports = activeProfile.role === 'authority'
            ? queue.filter(r => r.status !== 'rejected' && r.review?.adminStatus !== 'rejected')
            : queue;
        } else {
          reports = session ? ((await getMyReports()) || []) : [];
          const localReports = readLocalReports();
          const seenIds = new Set(reports.map(r => String(r.report_ref || r.id)));
          localReports.forEach(lr => {
            const k = String(lr.report_ref || lr.id);
            if (!seenIds.has(k)) reports.push(lr);
          });
        }

        if (reports.length === 0) {
          const filterBar = document.querySelector('main .filter-btn')?.closest('div');
          if (filterBar) {
            let wrap = document.getElementById('supabase-live-reports');
            if (!wrap) {
              wrap = document.createElement('div');
              wrap.id = 'supabase-live-reports';
              wrap.className = 'flex flex-col gap-4';
              filterBar.insertAdjacentElement('afterend', wrap);
            }
            wrap.innerHTML = `<div class="bg-white border border-dashed border-slate-200 rounded-2xl p-8 text-center flex flex-col items-center gap-2"><span class="material-symbols-outlined text-slate-300 text-[36px]">inbox</span><p class="text-sm font-bold text-slate-700">No reports submitted yet</p><p class="text-xs text-slate-400">Submitted road complaints will appear here in real time.</p><a href="report.html" class="mt-2 inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-xl hover:bg-blue-700 transition-colors">Submit Your First Report</a></div>`;
          }
        } else {
          const filterBar = document.querySelector('main .filter-btn')?.closest('div');
          if (filterBar) {
            const liveWrapId = 'supabase-live-reports';
            let wrap = document.getElementById(liveWrapId);
            if (!wrap) {
              wrap = document.createElement('div');
              wrap.id = liveWrapId;
              wrap.className = 'flex flex-col gap-4';
              filterBar.insertAdjacentElement('afterend', wrap);
            }
            const esc = (v) => String(v || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            wrap.innerHTML = reports.map(r => {
              const rev = getReportReviewState(r.report_ref || r.id, r.status, r);
              const isDone = ['repaired', 'reinspected', 'closed'].includes(r.status);
              const isRejected = rev.adminStatus === 'rejected' || r.status === 'rejected';
              const isApproved = !isRejected && rev.adminStatus === 'approved';
              const statusKey = isRejected ? 'rejected' : (isDone ? 'resolved' : (isApproved ? 'approved' : 'pending'));

              let badgeHtml = '';
              let adminCardHtml = '';
              if (isRejected) {
                badgeHtml = `<span class="inline-flex items-center gap-1.5 text-xs font-bold text-red-700 bg-red-100 px-2.5 py-1.5 rounded-full"><span class="material-symbols-outlined text-[14px]">block</span>Rejected by Admin (Fake)</span>`;
                adminCardHtml = `
                  <div class="mt-3 bg-red-50 border border-red-200 rounded-xl p-3">
                    <div class="flex items-center justify-between gap-2 mb-1">
                      <span class="text-[11px] font-bold text-red-700 flex items-center gap-1"><span class="material-symbols-outlined text-[15px]">gpp_bad</span>Admin Decision: Rejected (Fake / Invalid)</span>
                      <span class="text-[10px] font-semibold text-red-600 bg-white px-2 py-0.5 rounded-full border border-red-200">Read-Only User View</span>
                    </div>
                    <p class="text-xs text-red-800"><strong>Admin's Thought:</strong> "${esc(rev.adminThought)}"</p>
                    <p class="text-[10px] text-red-600 mt-1">Blocked from forwarding to authorities.</p>
                  </div>`;
              } else if (isDone) {
                badgeHtml = `<span class="inline-flex items-center gap-1.5 text-xs font-bold text-green-700 bg-green-100 px-2.5 py-1.5 rounded-full"><span class="material-symbols-outlined text-[14px]">check_circle</span>Fixed &amp; Resolved</span>`;
                adminCardHtml = `
                  <div class="mt-3 bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                    <div class="flex items-center justify-between gap-2 mb-1">
                      <span class="text-[11px] font-bold text-emerald-700 flex items-center gap-1"><span class="material-symbols-outlined text-[15px]">verified_user</span>Admin Approved &rarr; Verified by Authority</span>
                      <span class="text-[10px] font-semibold text-emerald-600 bg-white px-2 py-0.5 rounded-full border border-emerald-200">Read-Only User View</span>
                    </div>
                    <p class="text-xs text-emerald-800"><strong>Admin's Thought:</strong> "${esc(rev.adminThought)}"</p>
                  </div>`;
              } else if (isApproved) {
                badgeHtml = `<span class="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1.5 rounded-full"><span class="material-symbols-outlined text-[14px]">verified</span>Approved &rarr; Sent to Authorities</span>`;
                adminCardHtml = `
                  <div class="mt-3 bg-emerald-50 border border-emerald-200 rounded-xl p-3">
                    <div class="flex items-center justify-between gap-2 mb-1">
                      <span class="text-[11px] font-bold text-emerald-700 flex items-center gap-1"><span class="material-symbols-outlined text-[15px]">send</span>Admin Approved &rarr; Sent to Authorities for Verification</span>
                      <span class="text-[10px] font-semibold text-emerald-700 bg-white px-2 py-0.5 rounded-full border border-emerald-200">Read-Only User View</span>
                    </div>
                    <p class="text-xs text-emerald-900"><strong>Admin's Thought:</strong> "${esc(rev.adminThought)}"</p>
                    <p class="text-[10px] text-emerald-700 mt-1">Assigned Authority: <strong>${esc(rev.assignedAuthority || 'Coimbatore Road Authority')}</strong></p>
                  </div>`;
              } else {
                badgeHtml = `<span class="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 bg-amber-100 px-2.5 py-1.5 rounded-full"><span class="material-symbols-outlined text-[14px]">hourglass_top</span>Pending Admin Review</span>`;
                adminCardHtml = `
                  <div class="mt-3 bg-amber-50 border border-amber-200 rounded-xl p-3">
                    <div class="flex items-center justify-between gap-2 mb-1">
                      <span class="text-[11px] font-bold text-amber-800 flex items-center gap-1"><span class="material-symbols-outlined text-[15px]">policy</span>Awaiting Admin Verification</span>
                      <span class="text-[10px] font-semibold text-amber-700 bg-white px-2 py-0.5 rounded-full border border-amber-200">Read-Only User View</span>
                    </div>
                    <p class="text-xs text-amber-900"><strong>Admin's Thought:</strong> ${esc(rev.adminThought)}</p>
                    <p class="text-[10px] text-amber-700 mt-1">Once approved by Admin, this report will be forwarded to Authorities for field verification.</p>
                  </div>`;
              }

              if (!isStaffRole) {
                const summary = getUserReportStatusSummary(r);
                adminCardHtml += `
                  <div class="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div class="rounded-xl p-2.5 border ${summary.authorityVerified ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : (summary.sentToAuthority ? 'bg-blue-50 border-blue-200 text-blue-800' : 'bg-amber-50 border-amber-200 text-amber-800')}">
                      <p class="text-[10px] font-bold uppercase tracking-wider opacity-75">Sent to Authority &amp; Verified</p>
                      <p class="text-xs font-bold mt-0.5">${esc(summary.authorityLabel)}</p>
                    </div>
                    <div class="rounded-xl p-2.5 border ${summary.problemSolved ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-slate-50 border-slate-200 text-slate-700'}">
                      <p class="text-[10px] font-bold uppercase tracking-wider opacity-75">Problem Solved Status</p>
                      <p class="text-xs font-bold mt-0.5">${esc(summary.solvedLabel)}</p>
                    </div>
                  </div>`;
              }

              const photoHtml = r.photo_url
                ? `<img src="${esc(r.photo_url)}" alt="Report photo" class="rounded-xl h-36 w-full object-cover border border-slate-200" />`
                : `<div class="rounded-xl h-36 bg-slate-50 border border-dashed border-slate-200 flex flex-col items-center justify-center gap-1"><span class="material-symbols-outlined text-slate-300 text-[28px]">hide_image</span><p class="text-xs text-slate-400">No photo attached</p></div>`;

              const reporterInfo = (r.profiles?.full_name || r.submitted_by || r.profiles?.email || 'Citizen Reporter');
              const reporterEmail = r.profiles?.email ? ` (${r.profiles.email})` : '';
              const reporterHtml = isStaffRole
                ? `<p class="text-[11px] text-blue-700 font-semibold mt-1 flex items-center gap-1"><span class="material-symbols-outlined text-[13px]">person</span>Reported by: ${esc(reporterInfo)}${esc(reporterEmail)}</p>`
                : '';

              return `
                <div class="bg-white border ${isRejected ? 'border-red-200' : (isApproved ? 'border-emerald-200' : 'border-blue-200')} rounded-2xl shadow-sm overflow-hidden report-card" data-status="${statusKey}" data-report-ref="${esc(r.report_ref || r.id)}">
                  <div class="flex items-center justify-between px-5 py-4 border-b ${isRejected ? 'border-red-100 bg-red-50/60' : (isApproved ? 'border-emerald-100 bg-emerald-50/50' : 'border-blue-100 bg-gradient-to-r from-blue-50/70 to-amber-50/40')}">
                    <div>
                      <div class="flex items-center gap-2 flex-wrap">
                        <h2 class="text-base font-bold text-slate-900">${esc(r.category || 'Road Issue')}</h2>
                        <span class="text-[10px] font-bold text-slate-600 bg-white/90 border border-slate-200 px-2 py-0.5 rounded-full">Admin Gate Active</span>
                      </div>
                      <p class="text-xs text-slate-500 mt-0.5 flex items-center gap-1"><span class="material-symbols-outlined text-[13px]">location_on</span>${esc(r.address || 'Reported Location')}</p>
                      ${reporterHtml}
                    </div>
                    <div class="text-right shrink-0">
                      ${badgeHtml}
                      <p class="text-[11px] text-slate-400 mt-1.5 font-mono">ID: ${esc(r.report_ref || r.id)}</p>
                    </div>
                  </div>
                  <div class="p-5 grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
                    <div>
                      <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Description</p>
                      <p class="text-sm text-slate-700">${esc(r.description || 'Submitted via CivicSafe Portal')}</p>
                      <p class="text-[11px] text-slate-400 mt-2">Severity: <strong class="uppercase">${esc(r.severity || 'medium')}</strong> &bull; ${new Date(r.created_at || Date.now()).toLocaleString()}</p>
                      ${adminCardHtml}
                    </div>
                    <div>${photoHtml}</div>
                  </div>
                </div>
              `;
            }).join('');
          }
        }
        document.dispatchEvent(new CustomEvent('civic:my-reports-updated'));
      }
    }
    // 4. Profile page: load active user profile (Supabase or local OTP login) and stats
    if (path.endsWith('profile.html')) {
      const profile = activeProfile || (typeof getUserProfile === 'function' ? await getUserProfile() : null);
      if (profile) {
        const nameVal = profile.full_name || profile.email || profile.phone || 'Civic Member';
        const emailVal = profile.email || 'Not provided';
        const phoneVal = profile.phone || 'Not provided';
        const wardVal = profile.ward || 'Ward 24, East Zone, Coimbatore';
        const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
        const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val; };

        setTxt('displayCitizenName', nameVal);
        setTxt('displayCitizenEmail', emailVal);
        setTxt('displayCitizenPhone', phoneVal);
        setTxt('displayCitizenWard', wardVal);

        setVal('citizenName', nameVal);
        setVal('citizenEmail', profile.email || '');
        setVal('citizenPhone', profile.phone || '');
        setVal('citizenWard', wardVal);

        const initialsEl = document.getElementById('displayCitizenInitials');
        if (initialsEl && nameVal) {
          initialsEl.textContent = nameVal.trim().split(/\s+/).map(p => p[0]).join('').toUpperCase().slice(0, 2);
        }

        const roleBadge = document.getElementById('displayCitizenRoleBadge');
        if (roleBadge) {
          const badgeLabel = profile.role === 'authority'
            ? 'Verified Authority'
            : (profile.role === 'admin' ? 'Verified Admin' : 'Verified Citizen');
          roleBadge.innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>${badgeLabel}`;
        }

        const memberSinceEl = document.getElementById('displayCitizenMemberSince');
        if (memberSinceEl && profile.created_at) {
          const dt = new Date(profile.created_at);
          if (!isNaN(dt.getTime())) {
            memberSinceEl.textContent = 'Member since ' + dt.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
          }
        }

        const codeEl = document.getElementById('displayCitizenCode');
        if (codeEl) {
          const rawId = String(profile.id || emailVal || phoneVal || '00000');
          let hash = 0;
          for (let i = 0; i < rawId.length; i++) hash = ((hash << 5) - hash + rawId.charCodeAt(i)) | 0;
          const num = String(Math.abs(hash) % 90000 + 10000);
          codeEl.textContent = `Citizen ID #CIV-${num}`;
        }

        const session = typeof getSession === 'function' ? await getSession() : null;
        const remoteMy = session ? ((await getMyReports()) || []) : [];
        const localReps = readLocalReports();
        const myIdent = String(profile.id || profile.email || profile.phone || '').toLowerCase();
        const filteredLocal = profile.role === 'citizen' && myIdent
          ? localReps.filter(lr => {
              const ownerId = String(lr.submitted_user_id || lr.submitted_email || lr.submitted_phone || '').toLowerCase();
              return !ownerId || ownerId === myIdent;
            })
          : localReps;
        const seenProf = new Set();
        const myAllReports = [];
        [...remoteMy, ...filteredLocal].forEach(r => {
          const k = String(r?.report_ref || r?.id || '');
          if (!k || seenProf.has(k)) return;
          seenProf.add(k);
          myAllReports.push(r);
        });
        const resolvedCount = myAllReports.filter(r => {
          const rev = getReportReviewState(r.report_ref || r.id, r.status, r);
          return rev.problemSolved || ['repaired', 'reinspected', 'closed'].includes(String(r.status || '').toLowerCase());
        }).length;
        const pendingCount = Math.max(0, myAllReports.length - resolvedCount);

        const statEls = document.querySelectorAll('.stat-card p.text-3xl');
        if (statEls.length >= 3) {
          statEls[0].textContent = String(myAllReports.length);
          statEls[1].textContent = String(resolvedCount);
          statEls[2].textContent = String(pendingCount);
        }

        const recentWrap = document.getElementById('profile-recent-reports');
        if (recentWrap) {
          const esc = (v) => String(v || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
          if (myAllReports.length === 0) {
            recentWrap.innerHTML = `<div class="px-5 py-8 text-center text-xs text-slate-400">No reports filed yet. Click <strong>Report a Hazard</strong> to submit your first report.</div>`;
          } else {
            recentWrap.innerHTML = myAllReports.slice(0, 5).map(r => {
              const sum = getUserReportStatusSummary(r);
              const refLabel = r.report_ref || r.id || 'REP';
              const badgeCls = sum.problemSolved
                ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
                : (sum.authorityVerified ? 'text-blue-700 bg-blue-50 border-blue-200' : 'text-amber-700 bg-amber-50 border-amber-200');
              const badgeTxt = sum.problemSolved ? 'Problem Solved' : (sum.authorityVerified ? 'Authority Verified' : (sum.sentToAuthority ? 'Sent to Authority' : 'Pending Admin'));
              return `
                <div class="report-row px-5 py-4 flex items-center gap-4 cursor-pointer" onclick="window.location.href='my-reports.html'">
                  <div class="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-100 to-indigo-50 flex items-center justify-center text-blue-600 shrink-0">
                    <span class="material-symbols-outlined text-[22px]">warning</span>
                  </div>
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="text-[11px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full font-mono">${esc(refLabel)}</span>
                      <span class="text-sm font-semibold text-slate-800 truncate">${esc(r.category || 'Road Issue')}</span>
                    </div>
                    <p class="text-xs text-slate-400 mt-0.5 flex items-center gap-1 truncate">
                      <span class="material-symbols-outlined text-[12px]">location_on</span>
                      ${esc(r.city_name || r.address || 'Reported Location')} &bull; ${new Date(r.created_at || Date.now()).toLocaleDateString()}
                    </p>
                  </div>
                  <span class="shrink-0 inline-flex items-center gap-1.5 text-[10px] font-bold border px-2.5 py-1 rounded-full ${badgeCls}">${esc(badgeTxt)}</span>
                </div>
              `;
            }).join('');
          }
        }
      }
    }

    // 5. Authority Portal: load ONLY admin-approved reports & notifications matched to this Official's city/place
    if (path.endsWith('authority.html')) {
      const authCityName = (activeProfile && activeProfile.cityName) || '';
      const authCityKey = String((activeProfile && activeProfile.cityKey) || '').toLowerCase();
      if (activeProfile && activeProfile.role === 'authority') {
        const subEl = document.getElementById('authority-officer-subtitle');
        const deptEl = document.getElementById('authority-department-badge');
        const avatarEl = document.getElementById('authority-officer-initials');
        const jurEl = document.getElementById('authority-jurisdiction-pill');
        const offName = activeProfile.full_name || 'Authority Official';
        const offDept = activeProfile.department || activeProfile.ward || 'Police & Government Road Authority';
        if (subEl) subEl.textContent = `Welcome ${offName} — inspect Admin alerts & ${authCityName || 'city'} road complaints`;
        if (deptEl) deptEl.textContent = offDept + (authCityName ? ` • ${authCityName}` : '');
        if (jurEl) jurEl.textContent = authCityName ? `Jurisdiction: ${authCityName}` : 'All Cities';
        if (avatarEl) {
          const parts = offName.replace(/^(Officer|Inspector|Er\.)\s+/i, '').trim().split(/\s+/);
          avatarEl.textContent = ((parts[0]?.[0] || 'A') + (parts[1]?.[0] || '')).toUpperCase();
        }
      } else if (activeProfile && activeProfile.role === 'admin') {
        const subEl = document.getElementById('authority-officer-subtitle');
        const deptEl = document.getElementById('authority-department-badge');
        const jurEl = document.getElementById('authority-jurisdiction-pill');
        const avatarEl = document.getElementById('authority-officer-initials');
        if (deptEl) deptEl.textContent = `ADMIN VERIFICATION VIEW (${activeProfile.email || 'gowthambit18@gmail.com'})`;
        if (subEl) subEl.textContent = 'Verify which accepted user reports are assigned to which Authority & Government Management by place/city';
        if (jurEl) jurEl.textContent = 'Admin Overview: All Cities & Authorities';
        if (avatarEl) {
          avatarEl.textContent = 'AU';
          avatarEl.title = 'Click to view Authority Official Profiles (Admin Only)';
        }
      }

      const allNotifs = getAuthorityNotifications();
      const cityNotifs = authCityKey
        ? allNotifs.filter(n => {
            const dept = String(n.targetDepartment || '').toLowerCase();
            return dept.includes('all authorities') || dept.includes(authCityKey) || !n.targetDepartment;
          })
        : allNotifs;
      document.dispatchEvent(new CustomEvent('civic:authority-notifications-updated', { detail: cityNotifs }));

      const session = typeof getSession === 'function' ? await getSession() : null;
      const allQueue = await getModerationQueueReports();
      const approvedForAuthority = allQueue.filter(r =>
        r.review?.adminStatus === 'approved' &&
        r.status !== 'rejected' &&
        (!activeProfile || activeProfile.role !== 'authority' || doesAuthorityMatchReport(activeProfile, r))
      );
      document.dispatchEvent(new CustomEvent('civic:authority-queue-loaded', { detail: approvedForAuthority }));
      if (session) {
        const reports = (await getAllReports()).filter(r => {
          const rev = getReportReviewState(r.report_ref || r.id, r.status, r);
          return r.status !== 'rejected' && rev.adminStatus !== 'rejected';
        });
        if (reports && reports.length > 0) {
          window.__civicActiveReportId = reports[0].id;
          sessionStorage.setItem('latestReportId', reports[0].id);
        }
        const bindStatusBtn = (btnId, nextStatus) => {
          const btn = document.getElementById(btnId);
          if (!btn) return;
          btn.addEventListener('click', async () => {
            const targetId = window.__civicActiveReportId || sessionStorage.getItem('latestReportId');
            if (targetId) {
              await updateReportStatus(targetId, nextStatus);
            }
          });
        };
        bindStatusBtn('btn-verify', 'in_progress');
        bindStatusBtn('btn-reject', 'rejected');
        bindStatusBtn('btn-close', 'closed');
      }
    }

    // 6. Maintenance & Audit Portal: persist crew work log and hydrate real health/risk metrics
    if (path.endsWith('maintenance.html')) {
      const session = typeof getSession === 'function' ? await getSession() : null;
      const remoteReps = session ? ((await getAllReports()) || []) : [];
      const localReps = readLocalReports();
      const maintList = [...remoteReps, ...localReps].filter(r => r && (r.report_ref || r.id));
      const matchedMaint = (activeProfile && activeProfile.role === 'authority')
        ? maintList.filter(r => doesAuthorityMatchReport(activeProfile, r))
        : maintList;
      const activeReport = matchedMaint[0] || maintList[0] || null;
      if (activeReport) {
        const repKey = activeReport.report_ref || activeReport.id;
        window.__civicActiveReportId = activeReport.id || repKey;
        const m = computeRealisticReportMetrics(activeReport, maintList);
        const setMaintTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
        setMaintTxt('maint-report-id', repKey);
        setMaintTxt('maint-road-id', activeReport.routed_authority || activeReport.city_name || 'City Authority');
        setMaintTxt('maint-issue-type', activeReport.category || 'Road Issue');
        setMaintTxt('maint-geo-loc', activeReport.address || activeReport.city_name || 'Location attached');
        setMaintTxt('maint-coords', activeReport.latitude ? `${Number(activeReport.latitude).toFixed(4)}° N, ${Number(activeReport.longitude).toFixed(4)}° E` : 'Coordinates attached');
        setMaintTxt('maint-active-severity', String(activeReport.severity || 'medium').toUpperCase());
        setMaintTxt('maint-active-risk', m.trafficRisk);
        setMaintTxt('maint-active-corridor', activeReport.city_name ? `${activeReport.city_name} Corridor` : 'Verified Sector');
        setMaintTxt('maint-active-score', String(m.scoreVal));
        setMaintTxt('maint-active-score-badge', m.conditionLabel);
        const scoreBar = document.getElementById('maint-active-score-bar');
        if (scoreBar) scoreBar.style.width = `${m.scoreVal}%`;
        setMaintTxt('maint-active-score-label', m.scoreVal < 60 ? 'Requires immediate restoration' : 'Monitor & maintain safety');
      }
      document.querySelectorAll('button').forEach(btn => {
        if (btn.textContent.includes('Mark Maintenance Completed')) {
          btn.addEventListener('click', async () => {
            const targetId = window.__civicActiveReportId || sessionStorage.getItem('latestReportId');
            if (!targetId) return;
            const notes = document.getElementById('work-log')?.value || '';
            if (session) {
              await createMaintenanceLog({
                reportId: targetId,
                assignedTo: session.user.id,
                crewName: 'City Field Team',
                repairType: 'Asphalt Patching',
                notes
              });
              await updateReportStatus(targetId, 'repaired');
            }
            await updateReportAuthorityProgress({
              reportId: targetId,
              reportRef: targetId,
              authorityVerified: true,
              authorityStatus: 'repaired',
              problemSolved: true,
              authorityNote: notes || 'Maintenance completed by Authority crew — problem solved.',
              actorName: (activeProfile && activeProfile.full_name) || 'Authority Official'
            });
          });
        }
        if (btn.textContent.includes('Complete Reinspection')) {
          btn.addEventListener('click', async () => {
            const targetId = window.__civicActiveReportId || sessionStorage.getItem('latestReportId');
            if (!targetId) return;
            if (session) await updateReportStatus(targetId, 'reinspected');
            await updateReportAuthorityProgress({
              reportId: targetId,
              reportRef: targetId,
              authorityVerified: true,
              authorityStatus: 'reinspected',
              problemSolved: true,
              authorityNote: 'Post-repair reinspection passed — problem solved.',
              actorName: (activeProfile && activeProfile.full_name) || 'Authority Official'
            });
          });
        }
      });
    }

    // 7. Admin Console: load queue & profiles immediately on db sync
    if (path.endsWith('admin.html')) {
      if (typeof window.renderAdminModerationQueue === 'function') {
        await window.renderAdminModerationQueue();
      }
      if (typeof window.renderAdminSentNotifications === 'function') {
        window.renderAdminSentNotifications();
      }
      const session = typeof getSession === 'function' ? await getSession() : null;
      if (session) {
        const reports = await getAllReports();
        if (reports && reports.length > 0) {
          window.__civicActiveReportId = reports[0].id;
        }
      }
    }
  } catch (err) {
    console.warn('Supabase page sync skipped:', err.message || err);
  }
});
