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

function getAuthorityNotificationDedupeKey(notif) {
  const n = notif || {};
  const ref = String(n.reportRef || '').trim().toUpperCase();
  const sentBy = String(n.sentBy || '').trim().toLowerCase();
  if (ref && ref !== 'REPORT') {
    if (sentBy.includes('auto-matcher')) return `ref:${ref}:related`;
    if (sentBy.includes('corroboration') || sentBy.includes('citizen verification')) return `ref:${ref}:corroboration`;
    return `ref:${ref}`;
  }
  const dept = String(n.targetDepartment || '').trim().toLowerCase();
  const title = String(n.title || '').trim().toLowerCase();
  const message = String(n.message || '').trim().toLowerCase();
  return `msg:${dept}|${title}|${message}`;
}

function deduplicateAuthorityNotifications(items) {
  const list = Array.isArray(items) ? items : [];
  const sorted = list
    .map((item, idx) => ({ item, idx }))
    .sort((a, b) => {
      const ta = a.item && a.item.createdAt ? new Date(a.item.createdAt).getTime() : 0;
      const tb = b.item && b.item.createdAt ? new Date(b.item.createdAt).getTime() : 0;
      if (tb !== ta) return tb - ta;
      return a.idx - b.idx;
    })
    .map(entry => entry.item);

  const byKey = new Map();
  for (const raw of sorted) {
    if (!raw || typeof raw !== 'object') continue;
    const key = getAuthorityNotificationDedupeKey(raw);
    const existing = byKey.get(key);
    if (!existing) {
      byKey.set(key, { ...raw });
      continue;
    }
    const existingMsg = String(existing.message || '').trim().toLowerCase();
    const rawMsg = String(raw.message || '').trim().toLowerCase();
    const sameContent = existingMsg === rawMsg;
    if (!existing.readByAuthority && raw.readByAuthority && sameContent) {
      existing.readByAuthority = true;
      existing.acknowledgedAt = raw.acknowledgedAt || existing.acknowledgedAt || null;
      existing.acknowledgedBy = raw.acknowledgedBy || existing.acknowledgedBy || '';
    }
  }
  return Array.from(byKey.values());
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
    if (!Array.isArray(parsed)) return [];
    const deduped = deduplicateAuthorityNotifications(parsed);
    if (deduped.length !== parsed.length) {
      saveAuthorityNotifications(deduped);
    }
    return deduped;
  } catch {
    return getDefaultAuthorityNotificationsSeed();
  }
}

function saveAuthorityNotifications(list) {
  try {
    const deduped = deduplicateAuthorityNotifications(list || []);
    localStorage.setItem(CIVIC_AUTHORITY_NOTIFICATIONS_KEY, JSON.stringify(deduped.slice(0, 60)));
  } catch {}
}

function sendAuthorityNotification({ targetDepartment, reportRef, title, message, priority, sentBy } = {}) {
  const normalizedPriority = ['urgent', 'high', 'normal'].includes(priority) ? priority : 'high';
  const notif = {
    id: 'NOTIF-' + Date.now() + '-' + Math.floor(Math.random() * 900 + 100),
    targetDepartment: (targetDepartment || 'All Authorities (Police & Government)').trim(),
    reportRef: (reportRef || '').trim(),
    title: (title || 'Admin Dispatch Alert').trim(),
    message: (message || 'New directive sent from Admin Control Console.').trim(),
    priority: normalizedPriority,
    sentBy: (sentBy || 'System Admin').trim(),
    createdAt: new Date().toISOString(),
    readByAuthority: false,
    acknowledgedAt: null
  };
  const list = getAuthorityNotifications();
  const incomingKey = getAuthorityNotificationDedupeKey(notif);
  const existingIdx = list.findIndex(item => getAuthorityNotificationDedupeKey(item) === incomingKey);

  if (existingIdx !== -1) {
    const existing = list[existingIdx];
    const sameMessage = String(existing.message || '').trim().toLowerCase() === notif.message.toLowerCase();
    const isUrgentEscalation = notif.priority === 'urgent' && existing.priority !== 'urgent';
    const keepAcknowledged = Boolean(existing.readByAuthority) && sameMessage && !isUrgentEscalation;
    const merged = {
      ...existing,
      targetDepartment: notif.targetDepartment || existing.targetDepartment,
      reportRef: notif.reportRef || existing.reportRef,
      title: notif.title || existing.title,
      message: notif.message || existing.message,
      priority: isUrgentEscalation ? 'urgent' : (notif.priority || existing.priority),
      sentBy: notif.sentBy || existing.sentBy,
      createdAt: keepAcknowledged ? (existing.createdAt || notif.createdAt) : notif.createdAt,
      readByAuthority: keepAcknowledged,
      acknowledgedAt: keepAcknowledged ? (existing.acknowledgedAt || null) : null,
      acknowledgedBy: keepAcknowledged ? (existing.acknowledgedBy || '') : ''
    };
    list.splice(existingIdx, 1);
    list.unshift(merged);
    saveAuthorityNotifications(list);
    document.dispatchEvent(new CustomEvent('civic:authority-notifications-updated', { detail: list }));
    return merged;
  }

  list.unshift(notif);
  saveAuthorityNotifications(list);
  document.dispatchEvent(new CustomEvent('civic:authority-notifications-updated', { detail: list }));
  return notif;
}

function acknowledgeAuthorityNotification(notifId, acknowledgedBy) {
  const list = getAuthorityNotifications();
  const target = list.find(n => String(n.id) === String(notifId));
  const targetKey = target ? getAuthorityNotificationDedupeKey(target) : null;
  const nowIso = new Date().toISOString();
  const actor = acknowledgedBy || 'Authority Official';

  const updated = deduplicateAuthorityNotifications(list.map(n => {
    const sameNotif = String(n.id) === String(notifId);
    const sameKey = targetKey && getAuthorityNotificationDedupeKey(n) === targetKey;
    if (!sameNotif && !sameKey) return n;
    return {
      ...n,
      readByAuthority: true,
      acknowledgedAt: n.acknowledgedAt || nowIso,
      acknowledgedBy: n.acknowledgedBy || actor
    };
  }));
  saveAuthorityNotifications(updated);
  document.dispatchEvent(new CustomEvent('civic:authority-notifications-updated', { detail: updated }));
  return updated;
}

const CIVIC_CORROBORATIONS_KEY = 'civic_citizen_corroborations_v1';
const CIVIC_RELATED_NOTIFIED_KEY = 'civic_related_notified_refs_v1';

function readCorroborationsMap() {
  try {
    return JSON.parse(localStorage.getItem(CIVIC_CORROBORATIONS_KEY) || '{}') || {};
  } catch {
    return {};
  }
}

function writeCorroborationsMap(map) {
  try {
    localStorage.setItem(CIVIC_CORROBORATIONS_KEY, JSON.stringify(map || {}));
  } catch {}
}

function findRelatedRoadReports(targetRep, pool = []) {
  if (!targetRep || typeof targetRep !== 'object') return [];
  const targetRef = String(targetRep.report_ref || targetRep.id || '').trim().toUpperCase();
  const targetId = String(targetRep.id || '').trim();

  const extractTokens = (str) => String(str || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(w => w.length >= 3 && !['road', 'street', 'lane', 'main', 'near', 'the', 'and', 'tamil', 'nadu', 'india', 'city', 'area', 'sector', 'verified', 'zone'].includes(w));

  const targetAddrTokens = new Set([
    ...extractTokens(targetRep.address),
    ...extractTokens(targetRep.city_name)
  ]);
  const targetCity = String(targetRep.city_name || '').trim().toLowerCase();
  const targetProblems = String(targetRep.category || '')
    .split(',')
    .map(s => s.trim().toLowerCase())
    .filter(Boolean);
  const tLat = Number(targetRep.latitude);
  const tLng = Number(targetRep.longitude);
  const hasTargetGps = Number.isFinite(tLat) && Number.isFinite(tLng) && (tLat !== 0 || tLng !== 0);

  const seen = new Set();
  const matches = [];

  (Array.isArray(pool) ? pool : []).forEach(cand => {
    if (!cand || typeof cand !== 'object') return;
    const cRef = String(cand.report_ref || cand.id || '').trim();
    const cRefUpper = cRef.toUpperCase();
    const cId = String(cand.id || '').trim();
    if (!cRef) return;
    if ((targetRef && cRefUpper === targetRef) || (targetId && cId && cId === targetId)) return;
    if (seen.has(cRefUpper)) return;
    seen.add(cRefUpper);

    const candRev = typeof getReportReviewState === 'function' ? getReportReviewState(cRef, cand.status, cand) : null;
    if (candRev && candRev.adminStatus === 'rejected') return;

    const cAddrTokens = extractTokens((cand.address || '') + ' ' + (cand.city_name || ''));
    const sharedLocTokens = cAddrTokens.filter(t => targetAddrTokens.has(t));
    const cCity = String(cand.city_name || '').trim().toLowerCase();
    const sameCity = Boolean(targetCity && cCity && targetCity !== 'verified city' && cCity === targetCity);

    let nearGps = false;
    const cLat = Number(cand.latitude);
    const cLng = Number(cand.longitude);
    if (hasTargetGps && Number.isFinite(cLat) && Number.isFinite(cLng) && (cLat !== 0 || cLng !== 0)) {
      nearGps = Math.abs(tLat - cLat) <= 0.035 && Math.abs(tLng - cLng) <= 0.035;
    }

    const locationMatch = nearGps || sharedLocTokens.length >= 2 || (sameCity && sharedLocTokens.length >= 1) || sameCity;

    const cProblems = String(cand.category || '')
      .split(',')
      .map(s => s.trim().toLowerCase())
      .filter(Boolean);
    const sharedProbs = cProblems.filter(p => targetProblems.some(tp => tp === p || tp.includes(p) || p.includes(tp)));
    const problemMatch = sharedProbs.length > 0;

    if (!locationMatch && !problemMatch) return;

    let rank = 1;
    let matchType = 'problem';
    let matchLabel = 'Same Problem Type';
    if (locationMatch && problemMatch) {
      rank = 3;
      matchType = 'location_and_problem';
      matchLabel = 'Same Location & Problem';
    } else if (locationMatch) {
      rank = 2;
      matchType = 'location';
      matchLabel = 'Same Location / Nearby';
    }

    const dt = new Date(cand.created_at || Date.now());
    const dateLabel = isNaN(dt.getTime()) ? '—' : dt.toLocaleDateString([], { day: '2-digit', month: 'short', year: 'numeric' });
    const timeLabel = isNaN(dt.getTime()) ? '—' : dt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const sum = typeof getUserReportStatusSummary === 'function' ? getUserReportStatusSummary(cand) : null;
    const statusLabel = sum
      ? (sum.problemSolved ? 'Problem Solved' : (sum.authorityVerified ? 'Authority Verified' : (sum.sentToAuthority ? 'Sent to Authority' : 'Pending Admin')))
      : (cand.status || 'Submitted');

    matches.push({
      rank,
      matchType,
      matchLabel,
      ref: cRef,
      id: cand.id || cRef,
      category: cand.category || 'Road Issue',
      locationLabel: cand.address || cand.city_name || 'Verified Area',
      cityLabel: cand.city_name || 'Verified City',
      dateLabel,
      timeLabel,
      statusLabel,
      description: String(cand.description || '').replace(/\[Triage:[^\]]*\]/gi, '').replace(/\[VoiceNote:[^\]]*\]/gi, '').trim(),
      report: cand
    });
  });

  matches.sort((a, b) => (b.rank - a.rank) || ((Date.parse(b.report?.created_at || 0) || 0) - (Date.parse(a.report?.created_at || 0) || 0)));
  return matches.slice(0, 8);
}

function autoNotifyRelatedMatchForAdminAndAuthority(targetRep, matches = []) {
  if (!targetRep || !Array.isArray(matches) || matches.length === 0) return null;
  const repRef = String(targetRep.report_ref || targetRep.id || '').trim();
  if (!repRef) return null;
  const topRefs = matches.slice(0, 3).map(m => m.ref).join(', ');
  const key = `${repRef}:${matches.length}:${topRefs}`;
  try {
    const sentMap = JSON.parse(localStorage.getItem(CIVIC_RELATED_NOTIFIED_KEY) || '{}') || {};
    if (sentMap[repRef] === key) return null;
    sentMap[repRef] = key;
    localStorage.setItem(CIVIC_RELATED_NOTIFIED_KEY, JSON.stringify(sentMap));
  } catch {}

  const authDept = targetRep.routed_authority || (typeof resolveAuthorityByCityOrPlace === 'function'
    ? resolveAuthorityByCityOrPlace({ cityText: targetRep.city_name, addressText: targetRep.address, category: targetRep.category }).authorityName
    : 'All Authorities (Police & Government)');

  return sendAuthorityNotification({
    targetDepartment: authDept,
    reportRef: repRef,
    title: `Related Reports Auto-Match (${matches.length} Prior Report${matches.length > 1 ? 's' : ''})`,
    message: `Auto-Match Alert for Admin & Authority: ${repRef} (${targetRep.category || 'Road Issue'} at ${targetRep.address || targetRep.city_name || 'Reported Spot'}) matches ${matches.length} existing report(s): ${topRefs}. Multiple reports confirm issue reliability.`,
    priority: matches.some(m => m.matchType === 'location_and_problem') ? 'urgent' : 'high',
    sentBy: 'Road DNA Auto-Matcher'
  });
}

function recordCitizenProblemCorroboration(targetRep, actorInfo = {}) {
  if (!targetRep || typeof targetRep !== 'object') return { count: 0, verifiedByCurrent: false, list: [] };
  const repRef = String(targetRep.report_ref || targetRep.id || '').trim();
  if (!repRef) return { count: 0, verifiedByCurrent: false, list: [] };
  const actorKey = String(actorInfo.email || actorInfo.phone || actorInfo.id || actorInfo.name || 'citizen-user').trim().toLowerCase();
  const actorName = String(actorInfo.name || actorInfo.email || 'Citizen User').trim();
  const note = String(actorInfo.note || '').trim();
  const map = readCorroborationsMap();
  const cur = Array.isArray(map[repRef]) ? map[repRef] : [];
  const alreadyIdx = cur.findIndex(x => String(x.actorKey || '').toLowerCase() === actorKey);
  const entry = {
    actorKey,
    actorName,
    note,
    verifiedAt: new Date().toISOString()
  };
  if (alreadyIdx >= 0) cur[alreadyIdx] = entry;
  else cur.unshift(entry);
  map[repRef] = cur;
  writeCorroborationsMap(map);

  const authDept = targetRep.routed_authority || 'All Authorities (Police & Government)';
  sendAuthorityNotification({
    targetDepartment: authDept,
    reportRef: repRef,
    title: `Citizen On-Site Corroboration (${cur.length} Verification${cur.length > 1 ? 's' : ''})`,
    message: `Reliability Update for Admin & Authority: ${actorName} verified that ${targetRep.category || 'this issue'} exists at ${targetRep.address || targetRep.city_name || 'reported location'}${note ? ` ("${note}")` : ''}. Total citizen confirmations: ${cur.length}.`,
    priority: 'high',
    sentBy: 'Road DNA Citizen Verification'
  });

  return { count: cur.length, verifiedByCurrent: true, list: cur };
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

const CIVIC_NON_LATIN_RX = /[\u0B80-\u0BFF\u0900-\u097F\u3040-\u30FF\u4E00-\u9FFF]/;
const CIVIC_EN_GEO_CACHE_KEY = 'civic_en_geo_cache_v1';

function getDbActiveLanguage() {
  if (typeof window.getCivicLanguage === 'function') return window.getCivicLanguage();
  try {
    const c = String(localStorage.getItem('civic_lang') || 'en').trim().toLowerCase();
    return ['en', 'ta', 'hi', 'es', 'de', 'ja'].includes(c) ? c : 'en';
  } catch {
    return 'en';
  }
}

function readEnGeoCache() {
  try { return JSON.parse(localStorage.getItem(CIVIC_EN_GEO_CACHE_KEY) || '{}') || {}; } catch { return {}; }
}

function writeEnGeoCache(coordKey, cleanAddr) {
  if (!coordKey || !cleanAddr) return;
  try {
    const cache = readEnGeoCache();
    cache[coordKey] = cleanAddr;
    localStorage.setItem(CIVIC_EN_GEO_CACHE_KEY, JSON.stringify(cache));
  } catch {}
}

function sanitizeStringSingleLanguage(rawStr, targetLang) {
  const lang = targetLang || getDbActiveLanguage();
  const text = String(rawStr || '').trim();
  if (!text) return '';
  if (lang === 'en' && CIVIC_NON_LATIN_RX.test(text)) {
    if (typeof window.civicNormalizeMixedTextForEnglish === 'function') {
      return window.civicNormalizeMixedTextForEnglish(text);
    }
    if (text.includes(',')) {
      const parts = text.split(',').map(p => p.trim()).filter(Boolean);
      const out = [];
      const seen = new Set();
      for (const part of parts) {
        const clean = part
          .replace(/[\u0B80-\u0BFF\u0900-\u097F\u3040-\u30FF\u4E00-\u9FFF]+/g, ' ')
          .replace(/\s{2,}/g, ' ')
          .replace(/^[\s\-–—/|,]+|[\s\-–—/|,]+$/g, '')
          .trim();
        if (!clean || seen.has(clean.toLowerCase())) continue;
        seen.add(clean.toLowerCase());
        out.push(clean);
      }
      if (out.length > 0) return out.join(', ');
    }
    if (/[A-Za-z]/.test(text)) {
      return text
        .replace(/[\u0B80-\u0BFF\u0900-\u097F\u3040-\u30FF\u4E00-\u9FFF]+/g, ' ')
        .replace(/,\s*,+/g, ',')
        .replace(/\s{2,}/g, ' ')
        .replace(/^[\s,]+|[\s,]+$/g, '')
        .trim() || text;
    }
  }
  return text;
}

function normalizeReportForActiveLanguage(r, targetLang) {
  if (!r || typeof r !== 'object') return r;
  const lang = targetLang || getDbActiveLanguage();
  if (lang !== 'en') return r;

  let nextAddr = String(r.address || '');
  const lat = Number(r.latitude);
  const lng = Number(r.longitude);
  const hasCoords = Number.isFinite(lat) && Number.isFinite(lng) && (lat !== 0 || lng !== 0);
  const coordKey = hasCoords ? `${lat.toFixed(4)},${lng.toFixed(4)}` : '';

  if (nextAddr && CIVIC_NON_LATIN_RX.test(nextAddr)) {
    const cache = readEnGeoCache();
    if (coordKey && cache[coordKey] && !CIVIC_NON_LATIN_RX.test(cache[coordKey])) {
      nextAddr = cache[coordKey];
    } else {
      nextAddr = sanitizeStringSingleLanguage(nextAddr, 'en');
      if (coordKey) {
        window.__civicEnGeoPending = window.__civicEnGeoPending || new Set();
        if (!window.__civicEnGeoPending.has(coordKey)) {
          window.__civicEnGeoPending.add(coordKey);
          fetch(`https://nominatim.openstreetmap.org/reverse?format=json&addressdetails=1&accept-language=en&lat=${lat}&lon=${lng}`)
            .then(res => res.ok ? res.json() : null)
            .then(d => {
              if (!d || !d.display_name) return;
              const resolved = (typeof window.civicNormalizeAddressForLang === 'function')
                ? window.civicNormalizeAddressForLang(d.display_name, 'en', d.address)
                : sanitizeStringSingleLanguage(d.display_name, 'en');
              if (resolved && !CIVIC_NON_LATIN_RX.test(resolved)) {
                writeEnGeoCache(coordKey, resolved);
              }
            })
            .catch(() => {});
        }
      }
    }
  }

  let nextCity = sanitizeStringSingleLanguage(r.city_name || '', 'en');
  let nextDesc = String(r.description || '');
  if (nextDesc && CIVIC_NON_LATIN_RX.test(nextDesc)) {
    nextDesc = sanitizeStringSingleLanguage(nextDesc, 'en');
  }

  return {
    ...r,
    address: nextAddr || r.address,
    city_name: nextCity || r.city_name,
    description: nextDesc || r.description
  };
}

function readLocalReports() {
  try {
    const list = JSON.parse(localStorage.getItem(CIVIC_LOCAL_REPORTS_KEY) || '[]');
    return Array.isArray(list) ? list.map(item => normalizeReportForActiveLanguage(item)) : [];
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

const CIVIC_CUSTOM_AUTHORITIES_KEY = 'civic_custom_authorities_directory';
const CIVIC_AUTHORITY_PEER_NOTES_KEY = 'civic_authority_peer_notes';

const CIVIC_INVOLVED_AUTHORITIES_DIRECTORY = [
  // === Tamil Nadu: Western / Kongu Belt ===
  { id: 'POL-CBE-01', cityKey: 'coimbatore', cityName: 'Coimbatore', district: 'Coimbatore', state: 'Tamil Nadu', name: 'Inspector R. Kumar', position: 'Inspector of Police — Traffic & Road Safety Enforcement', department: 'Coimbatore Traffic Police', govtManagement: 'Coimbatore City Municipal Corporation (CCMC) — Roads & Highways Dept', zone: 'Gandhipuram, R.S. Puram, Peelamedu, Race Course, Ukkadam, Avinashi Road', email: 'traffic.inspector.cbe@tnpolice.gov.in', phone: '+91 422 230 1122', neighbors: ['tiruppur', 'pollachi', 'erode', 'sathyamangalam', 'ooty', 'kochi'] },
  { id: 'GOV-AUTH-01', cityKey: 'coimbatore', cityName: 'Coimbatore', district: 'Coimbatore', state: 'Tamil Nadu', name: 'Er. S. Karthik', position: 'Assistant Executive Engineer (Roads & Bridges)', department: 'Coimbatore Government Road Authority', govtManagement: 'Coimbatore City Municipal Corporation (CCMC) — Road Engineering Wing', zone: 'Ward 24, East & Central Municipal Zones, Saravanampatti', email: 'aee.roads@ccmc.gov.in', phone: '+91 422 239 0261', neighbors: ['tiruppur', 'pollachi', 'erode', 'sathyamangalam', 'ooty'] },
  { id: 'AUTH-CBE-01', cityKey: 'coimbatore', cityName: 'Coimbatore', district: 'Coimbatore', state: 'Tamil Nadu', name: 'Officer J. Miller', position: 'Traffic & Municipal Liaison Officer', department: 'Coimbatore Traffic Police & Road Authority', govtManagement: 'Coimbatore City Municipal Corporation (CCMC) — Roads & Highways Dept', zone: 'Ward 24, East Zone, Singanallur, Saibaba Colony', email: 'ward24.roads@ccmc.gov.in', phone: '+91 422 239 0104', neighbors: ['tiruppur', 'pollachi', 'erode', 'sathyamangalam', 'ooty'] },
  { id: 'GOV-CBE-2024-0088', cityKey: 'coimbatore', cityName: 'Coimbatore', district: 'Coimbatore', state: 'Tamil Nadu', name: 'Coimbatore Road Authority Officer', position: 'Senior Infrastructure Control Officer', department: 'Coimbatore Road Authority', govtManagement: 'Coimbatore City Municipal Corporation (CCMC) — Infrastructure Control', zone: 'Ward 24, East Zone & Arterial Junctions', email: 'control.cbe@ccmc.gov.in', phone: '+91 422 230 0088', neighbors: ['tiruppur', 'pollachi', 'erode', 'sathyamangalam', 'ooty'] },
  { id: 'POL-PLH-01', cityKey: 'pollachi', cityName: 'Pollachi', district: 'Coimbatore', state: 'Tamil Nadu', name: 'Inspector M. Prakash', position: 'Inspector — Rural Highways Traffic Unit', department: 'Pollachi Traffic Police & Rural Infrastructure Board', govtManagement: 'Pollachi Municipality & Rural Road Infrastructure Board', zone: 'Pollachi & Valparai Ghat Corridor', email: 'traffic.pollachi@tnpolice.gov.in', phone: '+91 4259 224 100', neighbors: ['coimbatore', 'tiruppur', 'dindigul', 'kochi'] },
  { id: 'POL-ERD-01', cityKey: 'erode', cityName: 'Erode', district: 'Erode', state: 'Tamil Nadu', name: 'Inspector K. Murugan', position: 'Inspector — Erode District Traffic & Road Control', department: 'Erode Traffic Police & Roads Division', govtManagement: 'Erode City Municipal Corporation (ECMC) — Public Works & Roads Dept', zone: 'Erode Junction, Brough Road, Perundurai Road, Chithode', email: 'traffic.erode@tnpolice.gov.in', phone: '+91 424 226 1100', neighbors: ['sathyamangalam', 'tiruppur', 'salem', 'coimbatore', 'namakkal', 'karur'] },
  { id: 'ECMC-PWD-01', cityKey: 'erode', cityName: 'Erode', district: 'Erode', state: 'Tamil Nadu', name: 'Er. T. Senthil', position: 'Executive Engineer — Public Works & Road Maintenance', department: 'Erode City Municipal Corporation (ECMC) — Public Works & Roads Dept', govtManagement: 'Erode City Municipal Corporation (ECMC) — Municipal Engineering Wing', zone: 'Erode Corporation Wards 1–60, Perundurai & Bhavani Ring Corridors', email: 'ee.roads@ecmc.gov.in', phone: '+91 424 225 4100', neighbors: ['sathyamangalam', 'tiruppur', 'salem', 'coimbatore', 'namakkal', 'karur'] },
  { id: 'ERD-HWY-02', cityKey: 'erode', cityName: 'Erode', district: 'Erode', state: 'Tamil Nadu', name: 'Er. P. Kavitha', position: 'Divisional Engineer — District Highways & Bridges', department: 'Erode District Highways & Rural Roads Wing', govtManagement: 'Tamil Nadu Highways & Minor Ports Dept — Erode Division', zone: 'Gobichettipalayam, Bhavani, Perundurai, Chithode & NH-544 Link', email: 'de.highways.erode@tnhighways.gov.in', phone: '+91 424 226 3320', neighbors: ['sathyamangalam', 'tiruppur', 'salem', 'coimbatore', 'namakkal', 'karur'] },
  { id: 'POL-SATHY-01', cityKey: 'sathyamangalam', cityName: 'Sathyamangalam', district: 'Erode', state: 'Tamil Nadu', name: 'Inspector A. Selvam', position: 'Sub-Inspector — NH-948 Highway Patrol', department: 'Sathyamangalam Traffic Police & Highways Dept', govtManagement: 'Sathyamangalam Municipality & Erode District Highways Dept', zone: 'NH-948, Bhavani Sagar, Bannari & Athani Corridor (Erode District)', email: 'sathy.traffic@tnpolice.gov.in', phone: '+91 4295 220 100', neighbors: ['erode', 'coimbatore', 'tiruppur', 'ooty', 'mysuru'] },
  { id: 'POL-TPR-01', cityKey: 'tiruppur', cityName: 'Tiruppur', district: 'Tiruppur', state: 'Tamil Nadu', name: 'Inspector S. Nathan', position: 'Traffic Inspector — Industrial Highway Unit', department: 'Tiruppur Traffic Police & Highways Division', govtManagement: 'Tiruppur City Municipal Corporation — Highways & Road Maintenance Dept', zone: 'Tiruppur City, Palladam, Kangeyam & Dharapuram Corridors', email: 'traffic.tiruppur@tnpolice.gov.in', phone: '+91 421 224 2100', neighbors: ['erode', 'coimbatore', 'pollachi', 'karur', 'dindigul'] },
  { id: 'POL-OOTY-01', cityKey: 'ooty', cityName: 'Ooty (Udhagamandalam)', district: 'Nilgiris', state: 'Tamil Nadu', name: 'Inspector B. Nanjan', position: 'Inspector — Nilgiris Ghat Road & Hill Traffic Unit', department: 'Nilgiris Traffic Police & Hill Highways Wing', govtManagement: 'Udhagamandalam Municipality & TN Highways (Nilgiris Ghat Division)', zone: 'Ooty, Coonoor, Kotagiri, Gudalur & Mettupalayam Ghat Road', email: 'traffic.nilgiris@tnpolice.gov.in', phone: '+91 423 244 2100', neighbors: ['coimbatore', 'sathyamangalam', 'mysuru'] },
  { id: 'POL-SLM-01', cityKey: 'salem', cityName: 'Salem', district: 'Salem', state: 'Tamil Nadu', name: 'Inspector P. Babu', position: 'Traffic Inspector — NH-44 Central Zone', department: 'Salem Traffic Police & Road Authority', govtManagement: 'Salem City Municipal Corporation — Highways & Road Engineering Dept', zone: 'Salem Central, Attur, Omalur & Mettur Road', email: 'traffic.salem@tnpolice.gov.in', phone: '+91 427 241 1100', neighbors: ['erode', 'namakkal', 'dharmapuri', 'kallakurichi', 'bengaluru'] },
  { id: 'POL-NMK-01', cityKey: 'namakkal', cityName: 'Namakkal', district: 'Namakkal', state: 'Tamil Nadu', name: 'Er. K. Elangovan', position: 'Assistant Divisional Engineer — NH-44 Freight Corridor', department: 'Namakkal Traffic Police & Municipal Roads Dept', govtManagement: 'Namakkal City Municipal Corporation — Highways & Freight Safety Wing', zone: 'Namakkal, Rasipuram, Tiruchengode & Paramathi Velur', email: 'roads.namakkal@tnpolice.gov.in', phone: '+91 4286 220 112', neighbors: ['salem', 'erode', 'karur', 'trichy'] },
  { id: 'POL-KRR-01', cityKey: 'karur', cityName: 'Karur', district: 'Karur', state: 'Tamil Nadu', name: 'Inspector M. Aravindhan', position: 'Traffic Inspector — Textile & NH-81 Belt', department: 'Karur City Municipal Corporation & Traffic Police', govtManagement: 'Karur City Municipal Corporation — Public Works & Bridges Dept', zone: 'Karur Junction, Kulithalai, Pallapatti & NH-81', email: 'traffic.karur@tnpolice.gov.in', phone: '+91 4324 241 100', neighbors: ['erode', 'tiruppur', 'namakkal', 'trichy', 'dindigul'] },
  { id: 'POL-DPI-01', cityKey: 'dharmapuri', cityName: 'Dharmapuri', district: 'Dharmapuri', state: 'Tamil Nadu', name: 'Inspector R. Venkatesh', position: 'Inspector — Thoppur Ghat & NH-44 Safety Unit', department: 'Dharmapuri District Traffic & Highways Control', govtManagement: 'Dharmapuri Municipality & TN Highways Dept', zone: 'Dharmapuri, Harur, Palacode & Thoppur Ghat Section', email: 'traffic.dharmapuri@tnpolice.gov.in', phone: '+91 4342 260 100', neighbors: ['salem', 'hosur', 'tiruvannamalai', 'erode'] },
  { id: 'POL-HSR-01', cityKey: 'hosur', cityName: 'Hosur', district: 'Krishnagiri', state: 'Tamil Nadu', name: 'Er. S. Vijayakumar', position: 'Executive Engineer — Hosur Industrial Corridor Roads', department: 'Hosur City Municipal Corporation & Traffic Police', govtManagement: 'Hosur City Municipal Corporation — SIPCOT & NH-44 Engineering Wing', zone: 'Hosur, SIPCOT, Denkanikottai & Krishnagiri Highway', email: 'roads.hosur@hmc.gov.in', phone: '+91 4344 242 100', neighbors: ['bengaluru', 'dharmapuri', 'tirupattur', 'vellore'] },

  // === Tamil Nadu: Northern & Metropolitan Belt ===
  { id: 'POL-CHN-01', cityKey: 'chennai', cityName: 'Chennai', district: 'Chennai', state: 'Tamil Nadu', name: 'Inspector M. Sundar', position: 'Traffic Inspector — Metropolitan Corridor Safety', department: 'Greater Chennai Traffic Police & Corp. Roads', govtManagement: 'Greater Chennai Corporation (GCC) — Bridges & Road Infrastructure Dept', zone: 'Anna Nagar, T. Nagar, Adyar, Velachery, Guindy, OMR', email: 'traffic.north.chn@tnpolice.gov.in', phone: '+91 44 2345 2360', neighbors: ['tiruvallur', 'kanchipuram', 'chengalpattu', 'vellore', 'tirupati', 'bengaluru'] },
  { id: 'GOV-CHN-02', cityKey: 'chennai', cityName: 'Chennai', district: 'Chennai', state: 'Tamil Nadu', name: 'Er. K. Divya', position: 'Divisional Engineer — Bus Route Roads', department: 'Greater Chennai Corporation (GCC) — Special Projects & Roads', govtManagement: 'Greater Chennai Corporation (GCC) — Special Projects & Roads Dept', zone: 'Chennai Metropolitan Zones 1–15', email: 'de.roads@chennaicorporation.gov.in', phone: '+91 44 2561 9200', neighbors: ['tiruvallur', 'kanchipuram', 'chengalpattu', 'vellore', 'tirupati'] },
  { id: 'POL-CGL-01', cityKey: 'chengalpattu', cityName: 'Chengalpattu', district: 'Chengalpattu', state: 'Tamil Nadu', name: 'Inspector D. Saravanan', position: 'Inspector — OMR, ECR & GST Highway Corridor', department: 'Chengalpattu Traffic Police & Highways Wing', govtManagement: 'Tambaram / Chengalpattu Municipal Roads & TN Highways', zone: 'Tambaram, Chengalpattu, Mahabalipuram (ECR), Maraimalai Nagar', email: 'traffic.chengalpattu@tnpolice.gov.in', phone: '+91 44 2742 2100', neighbors: ['chennai', 'kanchipuram', 'villupuram', 'puducherry'] },
  { id: 'POL-KPM-01', cityKey: 'kanchipuram', cityName: 'Kanchipuram', district: 'Kanchipuram', state: 'Tamil Nadu', name: 'Inspector G. Balaji', position: 'Traffic Inspector — NH-48 Industrial Belt', department: 'Kanchipuram Traffic Police & Municipal Roads', govtManagement: 'Kanchipuram City Municipal Corporation — Roads & Public Works', zone: 'Kanchipuram, Sriperumbudur, Walajabad & NH-48', email: 'traffic.kanchipuram@tnpolice.gov.in', phone: '+91 44 2722 2100', neighbors: ['chennai', 'chengalpattu', 'tiruvallur', 'vellore', 'tiruvannamalai'] },
  { id: 'POL-TLR-01', cityKey: 'tiruvallur', cityName: 'Tiruvallur', district: 'Tiruvallur', state: 'Tamil Nadu', name: 'Er. R. Madhavan', position: 'Divisional Engineer — North Chennai & Port Link Roads', department: 'Tiruvallur Traffic Police & Highways Division', govtManagement: 'Avadi Municipal Corporation & Tiruvallur Highways Dept', zone: 'Avadi, Ambattur, Tiruvallur, Ponneri & Ennore Port Road', email: 'roads.tiruvallur@tnhighways.gov.in', phone: '+91 44 2766 2100', neighbors: ['chennai', 'kanchipuram', 'vellore', 'tirupati'] },
  { id: 'POL-VLR-01', cityKey: 'vellore', cityName: 'Vellore', district: 'Vellore', state: 'Tamil Nadu', name: 'Inspector N. Karthikeyan', position: 'Inspector — NH-48 & Fort City Traffic Control', department: 'Vellore Traffic Police & Corporation Roads', govtManagement: 'Vellore City Municipal Corporation — Engineering & Roads Wing', zone: 'Vellore, Katpadi, Gudiyatham & Ranipet Link', email: 'traffic.vellore@tnpolice.gov.in', phone: '+91 416 222 2100', neighbors: ['ranipet', 'tirupattur', 'kanchipuram', 'tiruvannamalai', 'chennai', 'tirupati'] },
  { id: 'POL-RPT-01', cityKey: 'ranipet', cityName: 'Ranipet', district: 'Ranipet', state: 'Tamil Nadu', name: 'Er. M. Subramanian', position: 'Assistant Engineer — SIPCOT & NH-48 Highway Roads', department: 'Ranipet District Highways & Traffic Control', govtManagement: 'Ranipet Municipality & TN Highways Division', zone: 'Ranipet, Walajapet, Arcot & Arakkonam', email: 'highways.ranipet@tnhighways.gov.in', phone: '+91 4172 272 100', neighbors: ['vellore', 'kanchipuram', 'tiruvallur', 'tiruvannamalai'] },
  { id: 'POL-TPT-TN-01', cityKey: 'tirupattur', cityName: 'Tirupattur', district: 'Tirupattur', state: 'Tamil Nadu', name: 'Inspector S. Gunasekaran', position: 'Traffic Inspector — Vaniyambadi & Ambur Corridor', department: 'Tirupattur District Traffic & Highways Unit', govtManagement: 'Tirupattur Municipality & Highways Dept', zone: 'Tirupattur, Ambur, Vaniyambadi & Yelagiri Ghat Road', email: 'traffic.tirupattur@tnpolice.gov.in', phone: '+91 4179 220 100', neighbors: ['vellore', 'hosur', 'dharmapuri', 'tiruvannamalai', 'bengaluru'] },
  { id: 'POL-TVM-01', cityKey: 'tiruvannamalai', cityName: 'Tiruvannamalai', district: 'Tiruvannamalai', state: 'Tamil Nadu', name: 'Inspector V. Shankar', position: 'Inspector — Girivalam & District Ring Roads', department: 'Tiruvannamalai Traffic Police & PWD Roads', govtManagement: 'Tiruvannamalai City Municipal Corporation — Roads & Traffic', zone: 'Tiruvannamalai, Polur, Arni & Chengam', email: 'traffic.tvmalai@tnpolice.gov.in', phone: '+91 4175 222 100', neighbors: ['vellore', 'kanchipuram', 'villupuram', 'kallakurichi', 'dharmapuri'] },

  // === Tamil Nadu: Central, East Coast & Cauvery Delta ===
  { id: 'POL-VPM-01', cityKey: 'villupuram', cityName: 'Villupuram', district: 'Villupuram', state: 'Tamil Nadu', name: 'Inspector K. Rajendran', position: 'Inspector — NH-45 & NH-32 Highway Junction Patrol', department: 'Villupuram Traffic Police & Highway Patrol', govtManagement: 'Villupuram Municipality & TN Highways (NH-45 Division)', zone: 'Villupuram, Tindivanam, Gingee & Vikravandi', email: 'traffic.villupuram@tnpolice.gov.in', phone: '+91 4146 222 100', neighbors: ['chengalpattu', 'cuddalore', 'kallakurichi', 'tiruvannamalai', 'puducherry'] },
  { id: 'POL-KLK-01', cityKey: 'kallakurichi', cityName: 'Kallakurichi', district: 'Kallakurichi', state: 'Tamil Nadu', name: 'Er. A. Pugazhendhi', position: 'Divisional Engineer — Ulundurpet & Salem Link', department: 'Kallakurichi Highways & Traffic Safety Dept', govtManagement: 'Kallakurichi Municipality & TN Highways Wing', zone: 'Kallakurichi, Ulundurpet, Sankarapuram & Chinnasalem', email: 'highways.kallakurichi@tnhighways.gov.in', phone: '+91 4151 222 100', neighbors: ['villupuram', 'salem', 'cuddalore', 'tiruvannamalai', 'trichy'] },
  { id: 'POL-CDL-01', cityKey: 'cuddalore', cityName: 'Cuddalore', district: 'Cuddalore', state: 'Tamil Nadu', name: 'Inspector P. Thirumalai', position: 'Traffic Inspector — Coastal & Industrial Road Belt', department: 'Cuddalore Traffic Police & Municipal Roads', govtManagement: 'Cuddalore City Municipal Corporation — Coastal Roads & PWD', zone: 'Cuddalore, Neyveli, Chidambaram & Panruti', email: 'traffic.cuddalore@tnpolice.gov.in', phone: '+91 4142 230 100', neighbors: ['puducherry', 'villupuram', 'nagapattinam', 'thanjavur', 'kallakurichi'] },
  { id: 'POL-TRY-01', cityKey: 'trichy', cityName: 'Tiruchirappalli', district: 'Tiruchirappalli', state: 'Tamil Nadu', name: 'Inspector R. Arvind', position: 'Inspector — Urban Traffic Management', department: 'Trichy Traffic Police & Road Authority', govtManagement: 'Tiruchirappalli City Municipal Corporation — Road Infrastructure Dept', zone: 'Trichy Central, Srirangam, Thillai Nagar & Cantonment', email: 'traffic.trichy@tnpolice.gov.in', phone: '+91 431 241 1100', neighbors: ['thanjavur', 'pudukkottai', 'karur', 'namakkal', 'dindigul', 'madurai', 'kallakurichi'] },
  { id: 'POL-TJ-01', cityKey: 'thanjavur', cityName: 'Thanjavur', district: 'Thanjavur', state: 'Tamil Nadu', name: 'Er. L. Manikandan', position: 'Executive Engineer — Delta Smart City Roads', department: 'Thanjavur City Municipal Corporation & Traffic Police', govtManagement: 'Thanjavur City Municipal Corporation — Smart City & Highways Dept', zone: 'Thanjavur, Vallam, Thiruvaiyaru & Orathanadu', email: 'roads.thanjavur@tcmc.gov.in', phone: '+91 4362 230 100', neighbors: ['trichy', 'kumbakonam', 'nagapattinam', 'pudukkottai', 'cuddalore'] },
  { id: 'POL-KMB-01', cityKey: 'kumbakonam', cityName: 'Kumbakonam', district: 'Thanjavur', state: 'Tamil Nadu', name: 'Inspector S. Ramesh', position: 'Traffic Inspector — Cauvery Delta Arterial Roads', department: 'Kumbakonam Traffic Police & Corporation Roads', govtManagement: 'Kumbakonam City Municipal Corporation — Engineering Dept', zone: 'Kumbakonam, Papanasam, Mayiladuthurai & Swamimalai', email: 'traffic.kumbakonam@tnpolice.gov.in', phone: '+91 435 242 2100', neighbors: ['thanjavur', 'nagapattinam', 'cuddalore', 'trichy'] },
  { id: 'POL-NGP-01', cityKey: 'nagapattinam', cityName: 'Nagapattinam', district: 'Nagapattinam', state: 'Tamil Nadu', name: 'Er. K. Veeramani', position: 'Assistant Executive Engineer — East Coast Delta Roads', department: 'Nagapattinam Coastal Highways & Traffic Unit', govtManagement: 'Nagapattinam Municipality & Coastal Highways Dept', zone: 'Nagapattinam, Velankanni, Tiruvarur & Vedaranyam', email: 'roads.nagapattinam@tnhighways.gov.in', phone: '+91 4365 242 100', neighbors: ['thanjavur', 'kumbakonam', 'cuddalore', 'puducherry'] },
  { id: 'POL-PDK-01', cityKey: 'pudukkottai', cityName: 'Pudukkottai', district: 'Pudukkottai', state: 'Tamil Nadu', name: 'Inspector M. Selvaraj', position: 'Inspector — Central-South Highway Transit Unit', department: 'Pudukkottai Traffic Police & Highways Wing', govtManagement: 'Pudukkottai Municipality & TN Highways Dept', zone: 'Pudukkottai, Aranthangi, Viralimalai & Alangudi', email: 'traffic.pudukkottai@tnpolice.gov.in', phone: '+91 4322 221 100', neighbors: ['trichy', 'thanjavur', 'sivaganga', 'madurai', 'ramanathapuram'] },

  // === Tamil Nadu: Southern & Coastal Districts ===
  { id: 'POL-MDU-01', cityKey: 'madurai', cityName: 'Madurai', district: 'Madurai', state: 'Tamil Nadu', name: 'Inspector V. Rajan', position: 'Inspector — Traffic Planning & Road Safety', department: 'Madurai Traffic Police & Road Authority', govtManagement: 'Madurai City Municipal Corporation — Public Works & Road Safety Dept', zone: 'Mattuthavani, Periyar Bus Stand, Anna Nagar & Ring Road Sectors', email: 'traffic.madurai@tnpolice.gov.in', phone: '+91 452 253 1100', neighbors: ['dindigul', 'theni', 'virudhunagar', 'sivaganga', 'trichy', 'pudukkottai'] },
  { id: 'POL-DGL-01', cityKey: 'dindigul', cityName: 'Dindigul', district: 'Dindigul', state: 'Tamil Nadu', name: 'Inspector C. Pandian', position: 'Traffic Inspector — Palani & Kodaikanal Ghat Corridor', department: 'Dindigul City Municipal Corporation & Traffic Police', govtManagement: 'Dindigul City Municipal Corporation — Roads & Ghat Safety Dept', zone: 'Dindigul, Palani, Oddanchatram & Kodaikanal Road', email: 'traffic.dindigul@tnpolice.gov.in', phone: '+91 451 242 2100', neighbors: ['madurai', 'karur', 'tiruppur', 'trichy', 'theni', 'pollachi'] },
  { id: 'POL-THN-01', cityKey: 'theni', cityName: 'Theni', district: 'Theni', state: 'Tamil Nadu', name: 'Inspector R. Muthukumar', position: 'Inspector — Western Ghats Inter-State Road Unit', department: 'Theni Traffic Police & Ghat Highways Dept', govtManagement: 'Theni-Allinagaram Municipality & Highways Dept', zone: 'Theni, Periyakulam, Bodinayakanur, Cumbum & Kumily Ghat', email: 'traffic.theni@tnpolice.gov.in', phone: '+91 4546 252 100', neighbors: ['madurai', 'dindigul', 'virudhunagar', 'kochi'] },
  { id: 'POL-SVG-01', cityKey: 'sivaganga', cityName: 'Sivaganga', district: 'Sivaganga', state: 'Tamil Nadu', name: 'Er. S. Alagappan', position: 'Divisional Engineer — Karaikudi & Chettinad Roads', department: 'Sivaganga District Highways & Traffic Control', govtManagement: 'Karaikudi & Sivaganga Municipal Roads Wing', zone: 'Sivaganga, Karaikudi, Devakottai & Manamadurai', email: 'roads.sivaganga@tnhighways.gov.in', phone: '+91 4575 241 100', neighbors: ['madurai', 'pudukkottai', 'ramanathapuram', 'virudhunagar'] },
  { id: 'POL-RMD-01', cityKey: 'ramanathapuram', cityName: 'Ramanathapuram', district: 'Ramanathapuram', state: 'Tamil Nadu', name: 'Inspector A. Syed Ibrahim', position: 'Traffic Inspector — East Coast & Rameswaram Corridor', department: 'Ramanathapuram Traffic Police & Coastal Highways', govtManagement: 'Ramanathapuram Municipality & NH-87 Pamban Division', zone: 'Ramanathapuram, Paramakudi, Rameswaram & Mandapam', email: 'traffic.ramnad@tnpolice.gov.in', phone: '+91 4567 220 100', neighbors: ['sivaganga', 'madurai', 'thoothukudi', 'virudhunagar', 'pudukkottai'] },
  { id: 'POL-VDN-01', cityKey: 'virudhunagar', cityName: 'Virudhunagar', district: 'Virudhunagar', state: 'Tamil Nadu', name: 'Inspector K. Balasubramanian', position: 'Inspector — Sivakasi & NH-44 Industrial Zone', department: 'Virudhunagar District Traffic & Municipal Roads', govtManagement: 'Sivakasi Corporation & Virudhunagar Highways Dept', zone: 'Virudhunagar, Sivakasi, Rajapalayam & Aruppukottai', email: 'traffic.virudhunagar@tnpolice.gov.in', phone: '+91 4562 242 100', neighbors: ['madurai', 'tirunelveli', 'thoothukudi', 'theni', 'tenkasi', 'ramanathapuram'] },
  { id: 'POL-TNV-01', cityKey: 'tirunelveli', cityName: 'Tirunelveli', district: 'Tirunelveli', state: 'Tamil Nadu', name: 'Inspector J. Antony Raj', position: 'Inspector — Southern Zone City Traffic & Bridges', department: 'Tirunelveli City Traffic Police & Corporation Roads', govtManagement: 'Tirunelveli City Municipal Corporation — Public Works & Roads', zone: 'Tirunelveli Junction, Palayamkottai, Vannarpettai & NH-44', email: 'traffic.nellai@tnpolice.gov.in', phone: '+91 462 250 1100', neighbors: ['thoothukudi', 'tenkasi', 'virudhunagar', 'nagercoil', 'madurai'] },
  { id: 'POL-TNK-01', cityKey: 'tenkasi', cityName: 'Tenkasi', district: 'Tenkasi', state: 'Tamil Nadu', name: 'Er. M. Senthilkumar', position: 'Assistant Engineer — Courtallam & Western Border Roads', department: 'Tenkasi Traffic Police & District Highways', govtManagement: 'Tenkasi Municipality & TN Highways Dept', zone: 'Tenkasi, Courtallam, Sankarankovil & Shencottah', email: 'roads.tenkasi@tnhighways.gov.in', phone: '+91 4633 222 100', neighbors: ['tirunelveli', 'virudhunagar', 'thiruvananthapuram'] },
  { id: 'POL-TUT-01', cityKey: 'thoothukudi', cityName: 'Thoothukudi', district: 'Thoothukudi', state: 'Tamil Nadu', name: 'Inspector P. Jesu Rajan', position: 'Traffic Inspector — Port Express & Industrial Corridor', department: 'Thoothukudi Traffic Police & Port Road Authority', govtManagement: 'Thoothukudi City Municipal Corporation — Harbour & Roads Dept', zone: 'Thoothukudi Port Road, Kovilpatti, Tiruchendur & Ettayapuram', email: 'traffic.tuticorin@tnpolice.gov.in', phone: '+91 461 232 1100', neighbors: ['tirunelveli', 'virudhunagar', 'ramanathapuram', 'nagercoil'] },
  { id: 'POL-NGL-01', cityKey: 'nagercoil', cityName: 'Nagercoil', district: 'Kanyakumari', state: 'Tamil Nadu', name: 'Inspector S. Augustin', position: 'Inspector — Kanyakumari Coastal & NH-44 Terminus', department: 'Nagercoil Traffic Police & Kanyakumari Roads', govtManagement: 'Nagercoil City Municipal Corporation — Highways & Public Works', zone: 'Nagercoil, Marthandam, Kanyakumari & Colachel', email: 'traffic.nagercoil@tnpolice.gov.in', phone: '+91 4652 220 100', neighbors: ['tirunelveli', 'thoothukudi', 'thiruvananthapuram'] },

  // === Outside Tamil Nadu (Major Neighboring & Metro Cities Only) ===
  { id: 'POL-BLR-01', cityKey: 'bengaluru', cityName: 'Bengaluru', district: 'Bengaluru', state: 'Karnataka', name: 'Inspector N. Rajesh', position: 'Police Inspector — Traffic East Division', department: 'Bengaluru Traffic Police & BBMP Roads', govtManagement: 'Bruhat Bengaluru Mahanagara Palike (BBMP) — Road Infrastructure Division', zone: 'Whitefield, Indiranagar, Electronic City & Koramangala', email: 'inspector.east@btp.gov.in', phone: '+91 80 2294 2000', neighbors: ['hosur', 'salem', 'chennai', 'mysuru', 'hyderabad'] },
  { id: 'POL-MYS-01', cityKey: 'mysuru', cityName: 'Mysuru', district: 'Mysuru', state: 'Karnataka', name: 'Inspector K. Harish', position: 'Traffic Inspector — Ring Road & Bandipur Corridor', department: 'Mysuru City Traffic Police & MCC Roads', govtManagement: 'Mysuru City Corporation (MCC) — Road Engineering Wing', zone: 'Mysuru Central, Hebbal, Nanjangud & Highway Ring', email: 'traffic.mysuru@ksp.gov.in', phone: '+91 821 241 8100', neighbors: ['bengaluru', 'ooty', 'sathyamangalam'] },
  { id: 'POL-PY-01', cityKey: 'puducherry', cityName: 'Puducherry', district: 'Puducherry', state: 'Puducherry', name: 'Inspector L. Jean Paul', position: 'Inspector — ECR & Heritage Boulevard Traffic Unit', department: 'Puducherry Traffic Police & PWD Roads', govtManagement: 'Puducherry Public Works Department (PWD) — Roads & Bridges', zone: 'White Town, Lawspet, Oulgaret, ECR & Villianur', email: 'traffic.puducherry@py.gov.in', phone: '+91 413 233 4100', neighbors: ['cuddalore', 'villupuram', 'chengalpattu', 'chennai'] },
  { id: 'POL-COK-01', cityKey: 'kochi', cityName: 'Kochi', district: 'Ernakulam', state: 'Kerala', name: 'Inspector T. Vineeth', position: 'Traffic Inspector — Metro Corridor & NH-544 Link', department: 'Kochi City Traffic Police & Corporation Roads', govtManagement: 'Kochi Municipal Corporation — Urban Road Infrastructure Dept', zone: 'Edappally, Vyttila, MG Road, Kakkanad & Aluva', email: 'traffic.kochi@keralapolice.gov.in', phone: '+91 484 239 4100', neighbors: ['coimbatore', 'pollachi', 'theni', 'thiruvananthapuram'] },
  { id: 'POL-TRV-01', cityKey: 'thiruvananthapuram', cityName: 'Thiruvananthapuram', district: 'Thiruvananthapuram', state: 'Kerala', name: 'Inspector R. Nair', position: 'Inspector — Capital City Traffic & NH-66 Unit', department: 'Thiruvananthapuram Traffic Police & PWD Roads', govtManagement: 'Thiruvananthapuram Corporation — Road Maintenance Wing', zone: 'Technopark, Kazhakootam, Thampanoor & Kovalam Bypass', email: 'traffic.trivandrum@keralapolice.gov.in', phone: '+91 471 255 8100', neighbors: ['nagercoil', 'tenkasi', 'kochi'] },
  { id: 'POL-TPT-AP-01', cityKey: 'tirupati', cityName: 'Tirupati', district: 'Tirupati', state: 'Andhra Pradesh', name: 'Inspector B. Srinivasulu', position: 'Traffic Inspector — Pilgrim & Urban Highway Control', department: 'Tirupati Traffic Police & Municipal Roads', govtManagement: 'Tirupati Municipal Corporation — Urban Roads & Engineering', zone: 'Tirupati Central, Renigunta, Alipiri & Tiruchanur Bypass', email: 'traffic.tirupati@appolice.gov.in', phone: '+91 877 228 9100', neighbors: ['chennai', 'vellore', 'tiruvallur', 'bengaluru'] },
  { id: 'POL-HYD-01', cityKey: 'hyderabad', cityName: 'Hyderabad', district: 'Hyderabad', state: 'Telangana', name: 'Inspector M. Vikram Reddy', position: 'Traffic Inspector — IT Corridor & ORR Division', department: 'Hyderabad Traffic Police & GHMC Roads', govtManagement: 'Greater Hyderabad Municipal Corporation (GHMC) — Road Maintenance', zone: 'HITEC City, Gachibowli, Banjara Hills & Secunderabad', email: 'traffic.hyd@tspolice.gov.in', phone: '+91 40 2785 2482', neighbors: ['bengaluru', 'chennai'] },
  { id: 'POL-BOM-01', cityKey: 'mumbai', cityName: 'Mumbai', district: 'Mumbai', state: 'Maharashtra', name: 'Inspector A. Deshmukh', position: 'Traffic Inspector — Western & Eastern Expressways', department: 'Mumbai Traffic Police & BMC Roads', govtManagement: 'Brihanmumbai Municipal Corporation (BMC) — Roads & Traffic Dept', zone: 'BKC, Andheri, Dadar, Bandra & South Mumbai Arterials', email: 'traffic.mumbai@mahapolice.gov.in', phone: '+91 22 2493 7755', neighbors: ['bengaluru', 'hyderabad'] }
];

function getInvolvedAuthoritiesDirectory() {
  let custom = [];
  try {
    const raw = localStorage.getItem(CIVIC_CUSTOM_AUTHORITIES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) custom = parsed;
    }
  } catch {}
  return [...CIVIC_INVOLVED_AUTHORITIES_DIRECTORY, ...custom];
}

function saveCustomAuthorityEntry({ name, region, contact }) {
  const cleanName = String(name || '').trim();
  const cleanRegion = String(region || '').trim();
  const cleanContact = String(contact || '').trim();
  if (!cleanName || !cleanRegion) return null;
  const slug = cleanRegion.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 6) || 'CITY';
  const entry = {
    id: `CUSTOM-${slug.toUpperCase()}-${String(Date.now()).slice(-3)}`,
    cityKey: cleanRegion.toLowerCase().split(/[\s,]+/)[0] || slug,
    cityName: cleanRegion,
    district: cleanRegion,
    name: `${cleanName} Duty Officer`,
    position: 'Connected Municipal / Road Authority',
    department: cleanName,
    govtManagement: `${cleanRegion} Municipal & Road Infrastructure Authority`,
    zone: cleanRegion,
    email: cleanContact.includes('@') ? cleanContact : `contact@${slug}.gov.in`,
    phone: cleanContact && !cleanContact.includes('@') ? cleanContact : 'Municipal Control Desk',
    neighbors: [],
    isCustom: true
  };
  let existing = [];
  try {
    const raw = localStorage.getItem(CIVIC_CUSTOM_AUTHORITIES_KEY);
    if (raw) existing = JSON.parse(raw) || [];
  } catch {}
  existing.unshift(entry);
  try {
    localStorage.setItem(CIVIC_CUSTOM_AUTHORITIES_KEY, JSON.stringify(existing.slice(0, 40)));
  } catch {}
  return entry;
}

function getAuthorityPeerNotes() {
  try {
    const raw = localStorage.getItem(CIVIC_AUTHORITY_PEER_NOTES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {}
  return [];
}

function sendAuthorityPeerNote({ fromName, fromCity, fromDept, toId, toName, toDept, toCity, message }) {
  const cleanMsg = String(message || '').trim();
  if (!cleanMsg) return null;
  const list = getAuthorityPeerNotes();
  const note = {
    id: 'PEER-' + Date.now() + '-' + Math.floor(100 + Math.random() * 899),
    fromName: fromName || 'Authority Official',
    fromCity: fromCity || 'Verified City',
    fromDept: fromDept || 'Road Authority',
    toId: toId || '',
    toName: toName || 'Peer Authority',
    toDept: toDept || '',
    toCity: toCity || '',
    message: cleanMsg,
    createdAt: new Date().toISOString()
  };
  list.unshift(note);
  try {
    localStorage.setItem(CIVIC_AUTHORITY_PEER_NOTES_KEY, JSON.stringify(list.slice(0, 80)));
  } catch {}
  document.dispatchEvent(new CustomEvent('civic:authority-peer-notes-updated', { detail: list }));
  return note;
}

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

const CIVIC_VOICE_NOTES_KEY = 'civic_report_voice_notes_v1';

function readVoiceNotesMap() {
  try { return JSON.parse(localStorage.getItem(CIVIC_VOICE_NOTES_KEY) || '{}') || {}; } catch { return {}; }
}

function saveReportVoiceNoteRecord(ref, voiceObj) {
  if (!ref || !voiceObj) return;
  try {
    const map = readVoiceNotesMap();
    map[String(ref)] = voiceObj;
    localStorage.setItem(CIVIC_VOICE_NOTES_KEY, JSON.stringify(map));
  } catch {}
}

function extractVoiceNote(report) {
  if (!report || typeof report !== 'object') return null;
  const extras = extractRemoteReportExtras(report);
  const refKey = String(report.report_ref || report.id || '');
  const localMap = readVoiceNotesMap();
  const vn = (report.voice_note && typeof report.voice_note === 'object')
    ? report.voice_note
    : ((extras.voice_note && typeof extras.voice_note === 'object') ? extras.voice_note : (refKey ? localMap[refKey] : null));

  let audioUrl = vn && vn.audioUrl ? String(vn.audioUrl) : '';
  let duration = vn && vn.duration ? String(vn.duration) : '';
  let transcript = vn && vn.transcript ? String(vn.transcript) : '';

  const desc = String(report.description || '');
  const m = desc.match(/\[VoiceNote:\s*([^\]]+)\]/i);
  if (m && m[1]) {
    const raw = m[1].trim();
    const dashIdx = raw.indexOf(' - ');
    if (dashIdx !== -1) {
      if (!duration) duration = raw.slice(0, dashIdx).trim();
      if (!transcript) transcript = raw.slice(dashIdx + 3).trim();
    } else if (!duration) {
      duration = raw;
    }
  }

  if (!audioUrl && !duration && !transcript) return null;
  return { audioUrl, duration: duration || 'Recorded', transcript };
}

function extractSiteTriage(report) {
  if (!report || typeof report !== 'object') {
    return { issueDuration: '', trafficImpact: '', roadType: '', surfaceCondition: '', landmark: '' };
  }
  const extras = extractRemoteReportExtras(report);
  const direct = (report.site_triage && typeof report.site_triage === 'object')
    ? report.site_triage
    : ((extras.site_triage && typeof extras.site_triage === 'object') ? extras.site_triage : {});

  const out = {
    issueDuration: String(direct.issueDuration || '').trim(),
    trafficImpact: String(direct.trafficImpact || '').trim(),
    roadType: String(direct.roadType || '').trim(),
    surfaceCondition: String(direct.surfaceCondition || '').trim(),
    landmark: String(direct.landmark || '').trim()
  };

  const desc = String(report.description || '');
  const m = desc.match(/\[Triage:\s*([^\]]+)\]/i);
  if (m && m[1]) {
    m[1].split('|').forEach(seg => {
      const idx = seg.indexOf(':');
      if (idx === -1) return;
      const k = seg.slice(0, idx).trim().toLowerCase();
      const v = seg.slice(idx + 1).trim();
      if (!v) return;
      if (k === 'duration' && !out.issueDuration) out.issueDuration = v;
      if (k === 'impact' && !out.trafficImpact) out.trafficImpact = v;
      if (k === 'road' && !out.roadType) out.roadType = v;
      if (k === 'surface' && !out.surfaceCondition) out.surfaceCondition = v;
      if (k === 'landmark' && !out.landmark) out.landmark = v;
    });
  }
  return out;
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
  if (st === 'needs_info') {
    return enrichReviewBooleans({
      adminStatus: 'needs_info',
      adminThought: 'Admin requested additional information before accepting or rejecting this report.',
      adminInfoRequest: 'Admin requested additional information before accepting or rejecting this report.',
      authorityStatus: 'awaiting_user_info',
      assignedAuthority: 'Pending Admin Re-Verification (Info Requested)',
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
    adminThought: 'Your report is currently under administrative verification. Upon approval, it will be formally transferred to the designated municipal authority for field inspection and action.',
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
  const prev = list.find(item => (ref && item.report_ref === ref) || (report.id && item.id === report.id)) || {};
  const mergedReport = {
    ...prev,
    ...report,
    photo_url: report.photo_url || prev.photo_url || null,
    voice_note: report.voice_note || prev.voice_note || null,
    site_triage: (report.site_triage && Object.values(report.site_triage).some(Boolean)) ? report.site_triage : (prev.site_triage || {}),
    problems_list: (Array.isArray(report.problems_list) && report.problems_list.length > 0) ? report.problems_list : (prev.problems_list || []),
    latitude: report.latitude ?? prev.latitude ?? null,
    longitude: report.longitude ?? prev.longitude ?? null,
    submitted_email: report.submitted_email || prev.submitted_email || '',
    submitted_phone: report.submitted_phone || prev.submitted_phone || ''
  };
  const filtered = list.filter(item => item.report_ref !== ref && item.id !== report.id);
  filtered.unshift(mergedReport);
  writeLocalReports(filtered);
  try {
    if (ref) localStorage.setItem('civic_latest_report_ref', ref);
  } catch {}
  return mergedReport;
}

/**
 * Submit a new road damage report
 */
async function submitReport(opts = {}) {
  const { category, description, photoFile, photoDataUrl, voiceFile, voiceDataUrl, voiceDuration, voiceTranscript, latitude, longitude, address, severity, reportRef: passedRef, cityName, problemsList, siteTriage } = opts || {};
  const cleanTriage = {
    issueDuration: String(siteTriage?.issueDuration || '').trim(),
    trafficImpact: String(siteTriage?.trafficImpact || '').trim(),
    roadType: String(siteTriage?.roadType || '').trim(),
    surfaceCondition: String(siteTriage?.surfaceCondition || '').trim(),
    landmark: String(siteTriage?.landmark || '').trim()
  };
  const activeLang = getDbActiveLanguage();
  const cleanAddress = sanitizeStringSingleLanguage(address || '', activeLang);
  const cleanPassedCity = sanitizeStringSingleLanguage(cityName || '', activeLang);
  const session = await getSession();
  const activeProf = typeof getUserProfile === 'function' ? await getUserProfile() : null;
  const blockStatus = await checkIfUserBlocked({
    email: session?.user?.email || activeProf?.email || '',
    phone: session?.user?.phone || activeProf?.phone || '',
    id: session?.user?.id || activeProf?.id || ''
  });
  if (blockStatus && blockStatus.blocked) {
    return {
      success: false,
      blocked: true,
      message: blockStatus.reason || 'Your account has been blocked by Admin for repeated fake reports.'
    };
  }
  const resolvedRoute = resolveAuthorityByCityOrPlace({ cityText: cleanPassedCity || '', addressText: cleanAddress || '' });
  const finalCity = (cleanPassedCity || resolvedRoute.cityName || '').trim();
  const reportRef = String(passedRef || ('REP-' + String(Date.now()).slice(-5) + Math.floor(10 + Math.random() * 89)));
  const reporterName = activeProf?.full_name || session?.user?.user_metadata?.full_name || activeProf?.email || session?.user?.email || activeProf?.phone || 'Citizen Reporter';
  const reporterEmail = activeProf?.email || session?.user?.email || '';
  const reporterPhone = activeProf?.phone || session?.user?.phone || '';

  let photoUrl = null;

  // Upload photo if provided and authenticated (gracefully skip if storage policy blocks)
  if (photoFile && session) {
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
  const safeInlinePhoto = (photoDataUrl && typeof photoDataUrl === 'string' && photoDataUrl.length < 360000) ? photoDataUrl : null;
  if (!photoUrl && safeInlinePhoto) {
    photoUrl = safeInlinePhoto;
  }

  let voiceCloudUrl = '';
  if (voiceFile && session) {
    try {
      const voiceFileName = `reports/${session.user.id}/voice_${Date.now()}.webm`;
      const { error: vErr } = await supabase.storage
        .from('report-photos')
        .upload(voiceFileName, voiceFile, { upsert: true, contentType: voiceFile.type || 'audio/webm' });
      if (!vErr) {
        voiceCloudUrl = supabase.storage
          .from('report-photos')
          .getPublicUrl(voiceFileName).data.publicUrl;
      }
    } catch {}
  }
  const hasVoiceNote = Boolean(voiceFile || voiceCloudUrl || voiceDataUrl);
  const safeInlineAudio = voiceDataUrl && String(voiceDataUrl).length < 750000 ? String(voiceDataUrl) : '';
  const voiceNoteRecord = hasVoiceNote
    ? {
        audioUrl: voiceCloudUrl || safeInlineAudio || '',
        duration: String(voiceDuration || '0:05'),
        transcript: String(voiceTranscript || '').trim()
      }
    : null;
  if (voiceNoteRecord) {
    saveReportVoiceNoteRecord(reportRef, voiceNoteRecord);
  }

  const triageParts = [];
  if (cleanTriage.issueDuration) triageParts.push(`Duration: ${cleanTriage.issueDuration}`);
  if (cleanTriage.trafficImpact) triageParts.push(`Impact: ${cleanTriage.trafficImpact}`);
  if (cleanTriage.roadType) triageParts.push(`Road: ${cleanTriage.roadType}`);
  if (cleanTriage.surfaceCondition) triageParts.push(`Surface: ${cleanTriage.surfaceCondition}`);
  if (cleanTriage.landmark) triageParts.push(`Landmark: ${cleanTriage.landmark}`);
  const triageBracket = triageParts.length > 0 ? ` [Triage: ${triageParts.join(' | ')}]` : '';
  const voiceBracket = voiceNoteRecord
    ? ` [VoiceNote: ${voiceNoteRecord.duration}${voiceNoteRecord.transcript ? ' - ' + voiceNoteRecord.transcript : ''}]`
    : '';
  const baseMetaSummary = `[Location: ${cleanAddress || finalCity || 'Verified Location'}${finalCity ? ' | City: ' + finalCity : ''}] [Reporter: ${reporterName}${reporterEmail ? ' / ' + reporterEmail : ''}${reporterPhone ? ' / ' + reporterPhone : ''}]${triageBracket}${voiceBracket}`;
  const cleanDescription = sanitizeStringSingleLanguage(String(description || '').trim(), activeLang);

  const payload = {
    user_id: session?.user?.id || null,
    road_id: null,
    report_ref: reportRef,
    category: category || 'Pothole',
    description: session ? ((cleanDescription || `${category || 'Road Issue'} reported`) + triageBracket + voiceBracket) : `${cleanDescription || (category || 'Road Issue') + ' reported'} — ${baseMetaSummary}`,
    photo_url: photoUrl,
    latitude: latitude || null,
    longitude: longitude || null,
    address: cleanAddress || finalCity || '',
    severity: severity || 'medium',
    status: 'submitted'
  };

  if (session?.user?.id) {
    try {
      await supabase.from('profiles').upsert({
        id: session.user.id,
        full_name: reporterName,
        email: reporterEmail || null,
        phone: reporterPhone || null,
        role: activeProf?.role || 'citizen'
      }, { onConflict: 'id' });
    } catch {}
  }

  let data = null;
  let error = null;
  try {
    const res = await supabase.from('reports').insert(payload).select().single();
    data = res.data;
    error = res.error;
    if (error) {
      // Fallback retry omitting road_id in case column/constraint differs
      const retryPayload = { ...payload };
      delete retryPayload.road_id;
      const retryRes = await supabase.from('reports').insert(retryPayload).select().single();
      data = retryRes.data;
      error = retryRes.error;
    }
  } catch (err) {
    error = err;
  }

  if (error || !data) {
    window.__lastReportCloudSync = 'local';
    window.__lastReportCloudErr = error?.message || (!session ? 'No cloud login session (Phone Demo / Guest)' : 'Cloud RLS blocked cross-device write');
    const localSaved = saveLocalReportRecord({
      id: reportRef,
      report_ref: reportRef,
      category: category || 'Pothole',
      description: cleanDescription || `${category || 'Road Issue'} reported`,
      photo_url: photoUrl || safeInlinePhoto || null,
      latitude: latitude || null,
      longitude: longitude || null,
      address: cleanAddress || finalCity || '',
      city_name: finalCity,
      routed_authority: resolvedRoute.authorityName,
      routed_city_key: resolvedRoute.cityKey,
      severity: severity || 'medium',
      status: 'submitted',
      submitted_by: reporterName,
      submitted_email: reporterEmail,
      submitted_phone: reporterPhone,
      submitted_ward: activeProf?.ward || '',
      submitted_user_id: activeProf?.id || activeProf?.email || activeProf?.phone || '',
      problems_list: Array.isArray(problemsList) ? problemsList : [],
      site_triage: cleanTriage,
      voice_note: voiceNoteRecord,
      cloud_synced: false,
      sync_error: window.__lastReportCloudErr
    });
    const packet = buildReportAdminShareLink(localSaved);
    try {
      const localMatches = findRelatedRoadReports(localSaved, readLocalReports());
      if (localMatches.length > 0) autoNotifyRelatedMatchForAdminAndAuthority(localSaved, localMatches);
    } catch {}
    return {
      success: true,
      syncMode: 'local',
      cloudError: window.__lastReportCloudErr,
      shareUrl: packet.url,
      shareCode: packet.code,
      report: localSaved
    };
  }

  window.__lastReportCloudSync = 'cloud';
  window.__lastReportCloudErr = '';

  try {
    await saveAIAnalysis(data.id, {
      detected_damage: category || 'Road Issue',
      severity_assessment: severity || 'medium',
      analysis_summary: cleanDescription || 'Submitted via CivicSafe Citizen Portal',
      raw_metadata: {
        report_ref: data.report_ref || reportRef,
        city_name: finalCity,
        routed_authority: resolvedRoute.authorityName,
        routed_city_key: resolvedRoute.cityKey,
        photo_url: photoUrl || safeInlinePhoto || '',
        submitted_by: reporterName,
        submitted_email: reporterEmail,
        submitted_phone: reporterPhone,
        problems_list: Array.isArray(problemsList) ? problemsList : [],
        site_triage: cleanTriage,
        voice_note: voiceNoteRecord
      }
    });
  } catch {}

  const cloudSavedLocal = saveLocalReportRecord({
    ...data,
    city_name: finalCity,
    routed_authority: resolvedRoute.authorityName,
    routed_city_key: resolvedRoute.cityKey,
    submitted_by: reporterName,
    submitted_email: reporterEmail,
    submitted_phone: reporterPhone,
    submitted_ward: activeProf?.ward || '',
    submitted_user_id: activeProf?.id || session?.user?.id || '',
    problems_list: Array.isArray(problemsList) ? problemsList : [],
    site_triage: cleanTriage,
    voice_note: voiceNoteRecord,
    cloud_synced: true,
    sync_error: ''
  });

  const packet = buildReportAdminShareLink(cloudSavedLocal || data);
  try {
    const remotePool = await getAllReports();
    const matches = findRelatedRoadReports(cloudSavedLocal || data, [...(remotePool || []), ...readLocalReports()]);
    if (matches.length > 0) autoNotifyRelatedMatchForAdminAndAuthority(cloudSavedLocal || data, matches);
  } catch {}
  return {
    success: true,
    syncMode: 'cloud',
    shareUrl: packet.url,
    shareCode: packet.code,
    report: data
  };
}

function encodeSyncPayload(obj) {
  const jsonStr = JSON.stringify(obj);
  try {
    const bytes = new TextEncoder().encode(jsonStr);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  } catch {
    return btoa(unescape(encodeURIComponent(jsonStr))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
}

function decodeSyncPayload(token) {
  let b64 = String(token || '').trim();
  if (!b64) return null;
  if (b64.includes('import_report=')) {
    try {
      const u = new URL(b64, window.location.origin);
      b64 = u.searchParams.get('import_report') || b64;
    } catch {
      const m = b64.match(/import_report=([^&\s]+)/);
      if (m) b64 = decodeURIComponent(m[1]);
    }
  }
  b64 = b64.replace(/^CIVIC-SYNC:/i, '').trim();
  b64 = b64.replace(/-/g, '+').replace(/_/g, '/');
  while (b64.length % 4) b64 += '=';
  try {
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const jsonStr = new TextDecoder().decode(bytes);
    return JSON.parse(jsonStr);
  } catch {
    try {
      return JSON.parse(decodeURIComponent(escape(atob(b64))));
    } catch {
      return null;
    }
  }
}

/**
 * CivicSafe Cloud & Sync Bridge: Build a compact cross-device Sync Link & Code for Admin import
 */
function buildReportAdminShareLink(report) {
  const r = report || {};
  const resolved = resolveAuthorityByCityOrPlace({ cityText: r.city_name || '', addressText: r.address || '' });
  const compact = {
    v: 1,
    id: r.id || r.report_ref || ('RPT-' + Date.now().toString().slice(-6)),
    report_ref: r.report_ref || r.id || ('RPT-' + Date.now().toString().slice(-6)),
    category: r.category || 'Road Issue',
    description: String(r.description || '').slice(0, 320),
    address: r.address || r.city_name || '',
    city_name: r.city_name || resolved.cityName || '',
    routed_authority: r.routed_authority || resolved.authorityName || '',
    routed_city_key: r.routed_city_key || resolved.cityKey || '',
    severity: r.severity || 'medium',
    latitude: r.latitude || null,
    longitude: r.longitude || null,
    photo_url: (r.photo_url && !String(r.photo_url).startsWith('data:')) ? r.photo_url : '',
    submitted_by: r.submitted_by || r.profiles?.full_name || 'Citizen Reporter',
    submitted_email: r.submitted_email || r.profiles?.email || '',
    submitted_phone: r.submitted_phone || r.profiles?.phone || '',
    status: r.status || 'submitted',
    created_at: r.created_at || new Date().toISOString()
  };
  const encoded = encodeSyncPayload(compact);
  const code = `CIVIC-SYNC:${encoded}`;
  let url = `admin.html?import_report=${encodeURIComponent(encoded)}`;
  try {
    url = new URL(`admin.html?import_report=${encodeURIComponent(encoded)}`, window.location.href).href;
  } catch {}
  return { code, url, compact };
}

/**
 * Import a citizen report packet (?import_report=... or CIVIC-SYNC:...) into the Admin queue
 */
async function importReportSyncPacket(rawInput) {
  const parsed = typeof rawInput === 'object' && rawInput !== null
    ? rawInput
    : decodeSyncPayload(rawInput);

  if (!parsed || (!parsed.report_ref && !parsed.id && !parsed.category)) {
    return { success: false, message: 'Invalid CivicSafe report sync link or code.' };
  }

  const ref = String(parsed.report_ref || parsed.id || ('RPT-' + Date.now().toString().slice(-6)));
  const existing = readLocalReports();
  const alreadyExists = existing.some(item =>
    String(item.report_ref || item.id).toUpperCase() === ref.toUpperCase()
  );

  const saved = saveLocalReportRecord({
    id: parsed.id || ref,
    report_ref: ref,
    category: parsed.category || 'Road Issue',
    description: parsed.description || 'Imported via Citizen Sync Link',
    address: parsed.address || parsed.city_name || 'Reported Location',
    city_name: parsed.city_name || '',
    routed_authority: parsed.routed_authority || '',
    routed_city_key: parsed.routed_city_key || '',
    severity: parsed.severity || 'medium',
    latitude: parsed.latitude || null,
    longitude: parsed.longitude || null,
    photo_url: parsed.photo_url || null,
    submitted_by: parsed.submitted_by || 'Citizen Reporter',
    submitted_email: parsed.submitted_email || '',
    submitted_phone: parsed.submitted_phone || '',
    status: parsed.status || 'submitted',
    created_at: parsed.created_at || new Date().toISOString(),
    synced_via_packet: true
  });

  try {
    const session = typeof getSession === 'function' ? await getSession() : null;
    if (session?.user?.id && typeof supabase !== 'undefined') {
      const { data: existRemote } = await supabase
        .from('reports')
        .select('id, report_ref')
        .eq('report_ref', ref)
        .limit(1);
      if (!existRemote || existRemote.length === 0) {
        const { data: inserted } = await supabase.from('reports').insert({
          user_id: session.user.id,
          report_ref: ref,
          category: saved.category,
          description: `${saved.description} [Citizen: ${saved.submitted_by}${saved.submitted_email ? ' / ' + saved.submitted_email : ''}${saved.submitted_phone ? ' / ' + saved.submitted_phone : ''}]`,
          address: saved.address,
          latitude: saved.latitude,
          longitude: saved.longitude,
          severity: saved.severity,
          status: saved.status === 'rejected' ? 'rejected' : (saved.status === 'assigned' ? 'assigned' : 'submitted')
        }).select().single();
        if (inserted && inserted.id) {
          await saveAIAnalysis(inserted.id, {
            detected_damage: saved.category,
            severity_assessment: saved.severity,
            analysis_summary: saved.description,
            raw_metadata: {
              report_ref: ref,
              city_name: saved.city_name,
              routed_authority: saved.routed_authority,
              routed_city_key: saved.routed_city_key,
              submitted_by: saved.submitted_by,
              submitted_email: saved.submitted_email,
              submitted_phone: saved.submitted_phone
            }
          });
        }
      }
    }
  } catch {}

  return { success: true, report: saved, duplicate: alreadyExists };
}

/**
 * Poll Supabase cloud for the latest Admin decision on a single citizen report
 */
async function syncSingleReportReviewFromCloud(reportRefOrId) {
  const key = String(reportRefOrId || '').trim();
  if (!key || typeof supabase === 'undefined') {
    return { found: false, review: getReportReviewState(key) };
  }
  try {
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(key);
    let q = supabase.from('reports').select('*, ai_analysis(*)');
    q = isUuid ? q.eq('id', key) : q.eq('report_ref', key);
    const { data, error } = await q.limit(1);
    if (error || !data || data.length === 0) {
      return { found: false, review: getReportReviewState(key) };
    }
    const row = data[0];
    const extras = typeof extractRemoteReportExtras === 'function' ? extractRemoteReportExtras(row) : {};
    const remoteStatus = String(row.status || '').toLowerCase();
    const revMap = readReviewsMap();
    const remoteAdminRev = extras.adminReview && typeof extras.adminReview === 'object' ? extras.adminReview : null;

    if (remoteAdminRev || ['assigned', 'rejected', 'repaired', 'reinspected', 'closed'].includes(remoteStatus)) {
      const mergedStatus = remoteAdminRev?.adminStatus || (remoteStatus === 'rejected' ? 'rejected' : 'approved');
      const isPendingInfo = mergedStatus === 'needs_info';
      const isRej = mergedStatus === 'rejected';
      const mergedRev = {
        reportId: row.id || key,
        reportRef: row.report_ref || key,
        adminStatus: mergedStatus,
        adminThought: remoteAdminRev?.adminThought || (isRej ? 'Rejected by Admin (Fake).' : (isPendingInfo ? 'Admin requested additional information.' : 'Approved by Admin & forwarded to Authorities.')),
        adminInfoRequest: remoteAdminRev?.adminInfoRequest || '',
        adminInfoRequestedAt: remoteAdminRev?.adminInfoRequestedAt || null,
        adminInfoRequestedBy: remoteAdminRev?.adminInfoRequestedBy || '',
        userAdditionalInfo: remoteAdminRev?.userAdditionalInfo || '',
        userAdditionalProblems: remoteAdminRev?.userAdditionalProblems || '',
        userInfoSubmittedAt: remoteAdminRev?.userInfoSubmittedAt || null,
        userInfoSubmittedBy: remoteAdminRev?.userInfoSubmittedBy || '',
        userRepliedForReview: Boolean(remoteAdminRev?.userRepliedForReview),
        infoThread: Array.isArray(remoteAdminRev?.infoThread) ? remoteAdminRev.infoThread : [],
        assignedAuthority: isPendingInfo
          ? 'Pending Admin Re-Verification (Info Requested)'
          : (remoteAdminRev?.assignedAuthority || extras.routed_authority || 'City Road Authority'),
        routedCity: remoteAdminRev?.routedCity || extras.city_name || '',
        routedCityKey: remoteAdminRev?.routedCityKey || extras.routed_city_key || '',
        authorityStatus: remoteAdminRev?.authorityStatus || (isRej ? 'blocked_fake' : (isPendingInfo ? 'awaiting_user_info' : remoteStatus)),
        authorityVerified: Boolean(!isPendingInfo && (remoteAdminRev?.authorityVerified || ['repaired', 'reinspected', 'closed'].includes(remoteStatus))),
        problemSolved: Boolean(!isPendingInfo && (remoteAdminRev?.problemSolved || ['repaired', 'reinspected', 'closed'].includes(remoteStatus))),
        authorityNote: remoteAdminRev?.authorityNote || '',
        reviewedBy: remoteAdminRev?.reviewedBy || 'Admin',
        reviewedAt: remoteAdminRev?.reviewedAt || new Date().toISOString()
      };
      if (mergedRev.reportId) revMap[String(mergedRev.reportId)] = mergedRev;
      if (mergedRev.reportRef) {
        revMap[String(mergedRev.reportRef)] = mergedRev;
        revMap[String(mergedRev.reportRef).toUpperCase()] = mergedRev;
      }
      writeReviewsMap(revMap);

      const locals = readLocalReports();
      let changed = false;
      locals.forEach(lr => {
        if (String(lr.report_ref || lr.id).toUpperCase() === String(mergedRev.reportRef).toUpperCase() || String(lr.id) === String(row.id)) {
          lr.status = row.status;
          lr.cloud_synced = true;
          changed = true;
        }
      });
      if (changed) writeLocalReports(locals);
      return { found: true, review: mergedRev, status: row.status };
    }
    return { found: true, review: getReportReviewState(key, row.status, row), status: row.status };
  } catch {
    return { found: false, review: getReportReviewState(key) };
  }
}

/**
 * Retry cloud upload for a locally-stored report
 */
async function retryReportCloudSync(reportRefOrId) {
  const key = String(reportRefOrId || '').trim().toUpperCase();
  const localItem = readLocalReports().find(r =>
    String(r.report_ref || '').toUpperCase() === key || String(r.id || '').toUpperCase() === key
  );
  if (!localItem) return { success: false, message: 'Local report not found.' };
  return await submitReport({
    reportRef: localItem.report_ref || localItem.id,
    category: localItem.category,
    description: localItem.description,
    latitude: localItem.latitude,
    longitude: localItem.longitude,
    address: localItem.address,
    cityName: localItem.city_name,
    severity: localItem.severity,
    problemsList: localItem.problems_list
  });
}

/**
 * Strict User Ownership Check: Ensures a citizen only ever sees their own reports
 * (matched strictly by email first, or exact Supabase user_id / phone when email absent).
 */
function doesReportBelongToUser(report, activeProfile, session) {
  if (!report) return false;
  const userEmail = String(session?.user?.email || activeProfile?.email || '').trim().toLowerCase();
  const userId = String(session?.user?.id || activeProfile?.id || '').trim().toLowerCase();
  const userPhoneRaw = String(session?.user?.phone || activeProfile?.phone || '').replace(/\D+/g, '');
  const userPhone10 = userPhoneRaw.length >= 10 ? userPhoneRaw.slice(-10) : userPhoneRaw;

  if (!userEmail && !userId && !userPhone10) return false;

  const extras = typeof extractRemoteReportExtras === 'function' ? extractRemoteReportExtras(report) : {};
  const repEmail = String(report.submitted_email || report.profiles?.email || extras.submitted_email || '').trim().toLowerCase();
  const repUserId = String(report.user_id || report.submitted_user_id || extras.submitted_user_id || '').trim().toLowerCase();
  const repPhoneRaw = String(report.submitted_phone || report.profiles?.phone || extras.submitted_phone || '').replace(/\D+/g, '');
  const repPhone10 = repPhoneRaw.length >= 10 ? repPhoneRaw.slice(-10) : repPhoneRaw;

  // Enforce strict per-email isolation when user logged in via email / Google
  if (userEmail) {
    if (repEmail) return repEmail === userEmail;
    // Fallback only if remote DB row omits submitted_email metadata but matches authenticated Supabase UUID
    return Boolean(session?.user?.id && repUserId && repUserId === String(session.user.id).trim().toLowerCase());
  }

  // Phone-only OTP users: match strictly by phone number or exact user_id (never leak unknown reports)
  if (userPhone10) {
    if (repPhone10) return repPhone10 === userPhone10;
    return Boolean(userId && repUserId && repUserId === userId);
  }

  return Boolean(userId && repUserId && repUserId === userId);
}

/**
 * Load & merge ONLY the currently logged-in user's own reports (cloud + local)
 */
async function getUserScopedReports(activeProfile, session) {
  const activeProf = activeProfile || (typeof getUserProfile === 'function' ? await getUserProfile() : null);
  const activeSess = session !== undefined ? session : (typeof getSession === 'function' ? await getSession() : null);
  if (!activeProf && !activeSess) return [];

  const remoteMy = activeSess ? ((await getMyReports()) || []) : [];
  const localReps = readLocalReports();
  const seen = new Set();
  const scoped = [];

  [...remoteMy, ...localReps].forEach(item => {
    if (!item) return;
    if (!doesReportBelongToUser(item, activeProf, activeSess)) return;
    const k = String(item.report_ref || item.id || '');
    if (!k || seen.has(k)) return;
    seen.add(k);
    scoped.push(item);
  });

  return scoped;
}

/**
 * Get all reports for the current user (strictly scoped by active user identity)
 */
async function getMyReports() {
  const session = await getSession();
  if (!session) return [];
  const activeProf = typeof getUserProfile === 'function' ? await getUserProfile() : null;

  const { data, error } = await supabase
    .from('reports')
    .select('*, ai_analysis(*)')
    .eq('user_id', session.user.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching reports:', error.message);
    return [];
  }
  return (data || []).filter(r => doesReportBelongToUser(r, activeProf, session)).map(r => normalizeReportForActiveLanguage(r));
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
        return data.map(r => normalizeReportForActiveLanguage(r));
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
    infoRequest,
    assignedAuthority,
    routedCity,
    routedCityKey,
    reviewerName
  } = opts || {};

  const normalizedDecision = decision === 'rejected'
    ? 'rejected'
    : (decision === 'needs_info' ? 'needs_info' : 'approved');
  const existingPrev = getReportReviewState(reportRef || reportId, 'submitted');
  const prevThread = Array.isArray(existingPrev.infoThread) ? existingPrev.infoThread.slice() : [];
  const nowIso = new Date().toISOString();

  const rawRequestMsg = String(infoRequest || adminThought || '').trim();
  const cleanThought = normalizedDecision === 'needs_info'
    ? (rawRequestMsg || 'Admin requested additional details or related road problems before accepting or rejecting.')
    : ((adminThought || '').trim() || (
      normalizedDecision === 'rejected'
        ? 'Rejected by Admin: Flagged as fake or invalid report. Not forwarded to authorities.'
        : 'Approved by Admin: Verified report forwarded to city authority for field verification.'
    ));

  const resolvedDefault = resolveAuthorityByCityOrPlace({ cityText: routedCity || '' });
  const authorityName = normalizedDecision === 'approved'
    ? (assignedAuthority || resolvedDefault.authorityName || 'Coimbatore Traffic Police & Road Authority')
    : (normalizedDecision === 'needs_info'
      ? 'Pending Admin Re-Verification (Info Requested)'
      : 'Blocked — Not sent to authorities');

  const nextThread = normalizedDecision === 'needs_info'
    ? [...prevThread, { sender: 'admin', senderName: reviewerName || 'Admin', text: cleanThought, at: nowIso }]
    : prevThread;

  const reviewRecord = {
    reportId: reportId || reportRef || '',
    reportRef: reportRef || reportId || '',
    adminStatus: normalizedDecision,
    adminThought: cleanThought,
    adminInfoRequest: normalizedDecision === 'needs_info' ? cleanThought : (existingPrev.adminInfoRequest || ''),
    adminInfoRequestedAt: normalizedDecision === 'needs_info' ? nowIso : (existingPrev.adminInfoRequestedAt || null),
    adminInfoRequestedBy: normalizedDecision === 'needs_info' ? (reviewerName || 'Admin') : (existingPrev.adminInfoRequestedBy || ''),
    userAdditionalInfo: existingPrev.userAdditionalInfo || '',
    userAdditionalProblems: existingPrev.userAdditionalProblems || '',
    userInfoSubmittedAt: existingPrev.userInfoSubmittedAt || null,
    userInfoSubmittedBy: existingPrev.userInfoSubmittedBy || '',
    userRepliedForReview: normalizedDecision === 'needs_info' ? false : Boolean(existingPrev.userRepliedForReview),
    infoThread: nextThread,
    assignedAuthority: authorityName,
    routedCity: routedCity || resolvedDefault.cityName || '',
    routedCityKey: routedCityKey || resolvedDefault.cityKey || '',
    authorityStatus: normalizedDecision === 'approved'
      ? 'awaiting_verification'
      : (normalizedDecision === 'needs_info' ? 'awaiting_user_info' : 'blocked_fake'),
    authorityVerified: false,
    problemSolved: false,
    reviewedBy: reviewerName || 'Admin',
    reviewedAt: nowIso
  };

  const map = readReviewsMap();
  if (reviewRecord.reportId) map[String(reviewRecord.reportId)] = reviewRecord;
  if (reviewRecord.reportRef) {
    map[String(reviewRecord.reportRef)] = reviewRecord;
    map[String(reviewRecord.reportRef).toUpperCase()] = reviewRecord;
  }
  writeReviewsMap(map);

  const localList = readLocalReports();
  const nextDbStatus = normalizedDecision === 'approved'
    ? 'assigned'
    : (normalizedDecision === 'rejected' ? 'rejected' : 'submitted');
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
      await withShortTimeout(updateReportStatus(reportId, nextDbStatus), 2500, null);
    } catch {}
    try {
      const existingAi = await withShortTimeout(getAIAnalysis(reportId), 2500, null);
      const prevMeta = (existingAi && existingAi.raw_metadata && typeof existingAi.raw_metadata === 'object') ? existingAi.raw_metadata : {};
      await withShortTimeout(saveAIAnalysis(reportId, {
        ...(existingAi || {}),
        raw_metadata: {
          ...prevMeta,
          city_name: reviewRecord.routedCity || prevMeta.city_name || '',
          routed_city_key: reviewRecord.routedCityKey || prevMeta.routed_city_key || '',
          routed_authority: reviewRecord.assignedAuthority || prevMeta.routed_authority || '',
          adminReview: reviewRecord
        }
      }), 2500, null);
    } catch {}
  }

  // Automatically notify Authority Officials ONLY when Admin approves & forwards a report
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
 * Citizen owner submits requested additional details & related problems back to Admin for re-verification.
 * Keeps report held in Admin queue (NOT forwarded to Authority or scored until Admin accepts).
 */
async function submitUserAdditionalInfo(opts = {}) {
  const {
    reportId,
    reportRef,
    additionalInfo,
    relatedProblems,
    userName,
    userEmail
  } = opts || {};

  const targetKey = String(reportRef || reportId || '').trim();
  const cleanInfo = String(additionalInfo || '').trim();
  const cleanProblems = Array.isArray(relatedProblems)
    ? relatedProblems.map(s => String(s || '').trim()).filter(Boolean).join(', ')
    : String(relatedProblems || '').trim();

  if (!targetKey) return { success: false, message: 'Missing report reference.' };
  if (!cleanInfo && !cleanProblems) {
    return { success: false, message: 'Please enter the requested additional information or select related problem details.' };
  }

  const prev = getReportReviewState(targetKey, 'submitted');
  const prevThread = Array.isArray(prev.infoThread) ? prev.infoThread.slice() : [];
  const nowIso = new Date().toISOString();
  const senderLabel = [userName, userEmail].filter(Boolean).join(' ') || 'Report Owner (User)';
  const combinedReply = cleanProblems && cleanInfo
    ? `${cleanInfo} (Related Problems: ${cleanProblems})`
    : (cleanInfo || `Related Problems: ${cleanProblems}`);

  const updatedRecord = {
    ...prev,
    reportId: prev.reportId || reportId || targetKey,
    reportRef: prev.reportRef || reportRef || targetKey,
    adminStatus: 'needs_info',
    userAdditionalInfo: cleanInfo || combinedReply,
    userAdditionalProblems: cleanProblems,
    userInfoSubmittedAt: nowIso,
    userInfoSubmittedBy: senderLabel,
    userRepliedForReview: true,
    infoThread: [
      ...prevThread,
      {
        sender: 'user',
        senderName: senderLabel,
        text: cleanInfo || 'Provided related problem details',
        relatedProblems: cleanProblems,
        at: nowIso
      }
    ],
    assignedAuthority: 'Pending Admin Re-Verification',
    authorityStatus: 'awaiting_admin_reverify',
    authorityVerified: false,
    problemSolved: false,
    reviewedAt: nowIso
  };

  const map = readReviewsMap();
  if (updatedRecord.reportId) map[String(updatedRecord.reportId)] = updatedRecord;
  if (updatedRecord.reportRef) {
    map[String(updatedRecord.reportRef)] = updatedRecord;
    map[String(updatedRecord.reportRef).toUpperCase()] = updatedRecord;
  }
  writeReviewsMap(map);

  const localList = readLocalReports();
  let updatedLocal = false;
  localList.forEach(item => {
    if (
      (updatedRecord.reportId && String(item.id) === String(updatedRecord.reportId)) ||
      (updatedRecord.reportRef && String(item.report_ref) === String(updatedRecord.reportRef))
    ) {
      item.status = 'submitted';
      item.user_additional_info = updatedRecord.userAdditionalInfo;
      item.user_additional_problems = updatedRecord.userAdditionalProblems;
      item.updated_at = nowIso;
      updatedLocal = true;
    }
  });
  if (updatedLocal) writeLocalReports(localList);

  const uuidCandidate = [reportId, prev.reportId].find(v => /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(v || '')));
  if (uuidCandidate && typeof supabase !== 'undefined') {
    try {
      const existingAi = await withShortTimeout(getAIAnalysis(uuidCandidate), 2500, null);
      const prevMeta = (existingAi && existingAi.raw_metadata && typeof existingAi.raw_metadata === 'object') ? existingAi.raw_metadata : {};
      await withShortTimeout(saveAIAnalysis(uuidCandidate, {
        ...(existingAi || {}),
        raw_metadata: {
          ...prevMeta,
          user_additional_info: updatedRecord.userAdditionalInfo,
          user_additional_problems: updatedRecord.userAdditionalProblems,
          adminReview: updatedRecord
        }
      }), 2500, null);
    } catch {}
  }

  document.dispatchEvent(new CustomEvent('civic:my-reports-updated', { detail: updatedRecord }));
  return { success: true, review: updatedRecord };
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
    actorName,
    authorityPdrLabel,
    authorityPdrHours,
    authorityPdrTargetAt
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
    authorityPdrLabel: (authorityPdrLabel || '').trim() || prev.authorityPdrLabel || '',
    authorityPdrHours: (authorityPdrHours !== undefined && authorityPdrHours !== null && authorityPdrHours !== '') ? Number(authorityPdrHours) : (prev.authorityPdrHours || null),
    authorityPdrTargetAt: authorityPdrTargetAt || prev.authorityPdrTargetAt || null,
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
  const meta = extractRemoteReportExtras(report);
  const routing = resolveAuthorityByCityOrPlace({
    cityText: report.city_name || meta.city_name || rev.routedCity || '',
    addressText: report.address || '',
    descriptionText: report.description || '',
    category: report.category || ''
  });
  const cityName = report.city_name || meta.city_name || rev.routedCity || routing.cityName || 'Verified Area';
  const placeLabel = report.address || cityName;
  const rawAssigned = rev.assignedAuthority && !String(rev.assignedAuthority).includes('Pending') && !String(rev.assignedAuthority).startsWith('Blocked')
    ? rev.assignedAuthority
    : (report.routed_authority || meta.routed_authority || routing.authorityName);
  const authorityName = rawAssigned || `${cityName} Traffic Police`;
  const departmentName = report.government_management || meta.government_management || routing.governmentManagement || `${cityName} Municipal Corp & Highways Dept`;

  const isRejectedByAdmin = rev.adminStatus === 'rejected' || String(report.status || '').toLowerCase() === 'rejected';
  const isNeedsInfo = !isRejectedByAdmin && rev.adminStatus === 'needs_info';
  const sentToAuthority = !isRejectedByAdmin && !isNeedsInfo && rev.sentToAuthority;
  const authorityVerified = !isRejectedByAdmin && !isNeedsInfo && rev.authorityVerified;
  const problemSolved = !isRejectedByAdmin && !isNeedsInfo && rev.problemSolved;
  const aStatus = String(rev.authorityStatus || '').toLowerCase();

  let authorityLabel = `Under Administrative Verification — Pending Transfer to ${authorityName}`;
  let authorityTone = 'amber';
  if (isRejectedByAdmin) {
    authorityLabel = 'Not Sent to Authority (Rejected by Admin)';
    authorityTone = 'red';
  } else if (isNeedsInfo) {
    authorityLabel = rev.userRepliedForReview
      ? 'Additional Info Sent — Pending Admin Re-Verification (Not Sent to Authority)'
      : 'Admin Requested Additional Info — Not Sent to Authority Yet';
    authorityTone = 'amber';
  } else if (sentToAuthority && problemSolved) {
    authorityLabel = 'Not Sent to Authority (Rejected by Admin)';
    authorityTone = 'red';
  } else if (sentToAuthority && problemSolved) {
    authorityLabel = `Forwarded & Completed by ${authorityName}`;
    authorityTone = 'emerald';
  } else if (sentToAuthority && aStatus === 'not_completed') {
    authorityLabel = `Communicated to ${authorityName} — Not Completed (Reason Shared)`;
    authorityTone = 'amber';
  } else if (sentToAuthority && authorityVerified) {
    authorityLabel = `Forwarded & Verified by ${authorityName}`;
    authorityTone = 'emerald';
  } else if (sentToAuthority && (aStatus === 'authority_accepted' || aStatus === 'authority_received')) {
    authorityLabel = `Communicated & ${aStatus === 'authority_accepted' ? 'Accepted' : 'Received'} by ${authorityName}`;
    authorityTone = 'blue';
  } else if (sentToAuthority) {
    authorityLabel = `Forwarded to ${authorityName} — Awaiting Response`;
    authorityTone = 'blue';
  }

  let solvedLabel = problemSolved
    ? 'Problem Solved (Confirmed Completed & Closed)'
    : (isRejectedByAdmin
      ? 'Not Applicable (Rejected)'
      : (isNeedsInfo
        ? 'Waiting for Admin Acceptance (More Info Requested)'
        : (!sentToAuthority
          ? 'Pending Administrative Approval & Authority Transfer'
          : (aStatus === 'not_completed' ? 'Not Completed Yet (Reason Logged)' : 'Not Solved Yet (Pending / Under Repair)'))));
  let solvedTone = problemSolved ? 'emerald' : (isRejectedByAdmin ? 'red' : 'amber');

  return {
    cityName,
    placeLabel,
    authorityName,
    departmentName,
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
  const localByRef = new Map();
  localReports.forEach(lr => {
    if (!lr) return;
    const kRef = String(lr.report_ref || '').trim().toUpperCase();
    const kId = String(lr.id || '').trim();
    if (kRef && !localByRef.has(kRef)) localByRef.set(kRef, lr);
    if (kId && !localByRef.has(kId)) localByRef.set(kId, lr);
  });

  const seen = new Set();
  const merged = [];

  [...remoteReports, ...localReports, ...seedReports].forEach(rawR => {
    if (!rawR) return;
    const r = normalizeReportForActiveLanguage(rawR);
    const key = String(r.report_ref || r.id || '');
    if (!key || seen.has(key)) return;
    seen.add(key);
    const localMatch = localByRef.get(String(r.report_ref || '').trim().toUpperCase()) || localByRef.get(String(r.id || '').trim()) || null;
    const meta = extractRemoteReportExtras(r);
    const mergedForExtract = {
      ...localMatch,
      ...r,
      photo_url: r.photo_url || r.image_url || r.photoUrl || meta.photo_url || meta.image_url || meta.photoUrl || localMatch?.photo_url || localMatch?.image_url || '',
      voice_note: r.voice_note || meta.voice_note || localMatch?.voice_note || null,
      site_triage: (r.site_triage && Object.values(r.site_triage).some(Boolean)) ? r.site_triage : (meta.site_triage || localMatch?.site_triage || {})
    };
    const resolvedTriage = extractSiteTriage(mergedForExtract);
    const resolvedVoice = extractVoiceNote(mergedForExtract);
    const resolvedProblems = (Array.isArray(r.problems_list) && r.problems_list.length > 0)
      ? r.problems_list
      : ((Array.isArray(meta.problems_list) && meta.problems_list.length > 0)
          ? meta.problems_list
          : (Array.isArray(localMatch?.problems_list) ? localMatch.problems_list : []));
    const review = getReportReviewState(r.report_ref || r.id, r.status, mergedForExtract);
    const routing = resolveAuthorityByCityOrPlace({
      cityText: r.city_name || meta.city_name || localMatch?.city_name || review.routedCity || '',
      addressText: r.address || localMatch?.address || '',
      descriptionText: r.description || localMatch?.description || '',
      category: r.category || localMatch?.category || ''
    });
    merged.push({
      ...mergedForExtract,
      description: r.description || localMatch?.description || meta.analysis_summary || '',
      address: r.address || localMatch?.address || meta.address || routing.cityName,
      latitude: r.latitude ?? localMatch?.latitude ?? meta.latitude ?? null,
      longitude: r.longitude ?? localMatch?.longitude ?? meta.longitude ?? null,
      problems_list: resolvedProblems,
      site_triage: resolvedTriage,
      voice_note: resolvedVoice,
      submitted_by: r.profiles?.full_name || r.submitted_by || meta.submitted_by || localMatch?.submitted_by || 'Citizen Reporter',
      submitted_email: r.profiles?.email || r.submitted_email || meta.submitted_email || localMatch?.submitted_email || '',
      submitted_phone: r.profiles?.phone || r.submitted_phone || meta.submitted_phone || localMatch?.submitted_phone || '',
      submitted_ward: r.profiles?.ward || r.submitted_ward || meta.submitted_ward || localMatch?.submitted_ward || routing.cityName,
      city_name: r.city_name || meta.city_name || localMatch?.city_name || routing.cityName,
      routed_authority: r.routed_authority || meta.routed_authority || localMatch?.routed_authority || routing.authorityName,
      government_management: r.government_management || meta.government_management || localMatch?.government_management || routing.governmentManagement || `${routing.cityName} Municipal Corp & Highways Dept`,
      routed_city_key: r.routed_city_key || meta.routed_city_key || localMatch?.routed_city_key || routing.cityKey,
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
 * Block or unblock a user (admin) — persists locally + Supabase profiles/ai_analysis
 */
function normalizeBlockEmail(v) {
  const s = String(v || '').trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) ? s : '';
}

function normalizeBlockPhone(v) {
  const digits = String(v || '').replace(/\D/g, '');
  if (digits.length < 7) return '';
  return digits.slice(-10);
}

function readBlockedUsersList() {
  try {
    const raw = JSON.parse(localStorage.getItem(CIVIC_BLOCKED_USERS_KEY) || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function writeBlockedUsersList(list) {
  try {
    const clean = (Array.isArray(list) ? list : []).slice(0, 200);
    localStorage.setItem(CIVIC_BLOCKED_USERS_KEY, JSON.stringify(clean));
    return clean;
  } catch {
    return [];
  }
}

function isProtectedAdminAccount(email, userId) {
  const em = normalizeBlockEmail(email);
  if (em === 'gowthambit18@gmail.com') return true;
  const uid = String(userId || '').trim().toUpperCase();
  return uid === 'ADM-2026-01' || uid === 'GOWTHAM-ADMIN';
}

function isAccountBlockedLocal(identity = {}) {
  const email = normalizeBlockEmail(identity.email || (String(identity.identifier || '').includes('@') ? identity.identifier : ''));
  const phone = normalizeBlockPhone(identity.phone || (!String(identity.identifier || '').includes('@') ? identity.identifier : ''));
  const userId = String(identity.userId || identity.id || '').trim();
  if (isProtectedAdminAccount(email, userId)) return null;

  const list = readBlockedUsersList();
  for (const rec of list) {
    if (!rec || rec.active === false) continue;
    if (email && normalizeBlockEmail(rec.email) === email) return rec;
    if (phone && normalizeBlockPhone(rec.phone) === phone) return rec;
    if (userId && userId.length >= 4 && !userId.startsWith('REP-') && String(rec.userId || '').trim() === userId) return rec;
  }
  return null;
}

function withShortTimeout(promise, ms = 3000, fallbackVal = null) {
  return Promise.race([
    Promise.resolve(promise),
    new Promise(resolve => setTimeout(() => resolve(fallbackVal), ms))
  ]);
}

async function syncBlockedUsersFromCloud() {
  if (typeof supabase === 'undefined') return readBlockedUsersList();
  try {
    const res = await withShortTimeout(
      supabase
        .from('ai_analysis')
        .select('raw_metadata, updated_at, created_at')
        .order('created_at', { ascending: false })
        .limit(50),
      3000,
      { data: null, error: true }
    );
    const { data, error } = res || {};
    if (error || !Array.isArray(data)) return readBlockedUsersList();

    const mergedByKey = {};
    readBlockedUsersList().forEach(r => {
      if (r && r.key) mergedByKey[r.key] = { ...r };
    });

    data.forEach(row => {
      const reg = row?.raw_metadata?.blockedUsersRegistry;
      if (!reg || typeof reg !== 'object') return;
      Object.entries(reg).forEach(([k, val]) => {
        if (!val || typeof val !== 'object') return;
        const prev = mergedByKey[k];
        const prevTs = prev ? Date.parse(prev.updatedAt || prev.blockedAt || 0) || 0 : 0;
        const nextTs = Date.parse(val.updatedAt || val.blockedAt || 0) || 0;
        if (!prev || nextTs >= prevTs) {
          mergedByKey[k] = { ...val, key: k };
        }
      });
    });

    const activeList = Object.values(mergedByKey).filter(r => r && r.active !== false);
    writeBlockedUsersList(activeList);
    return activeList;
  } catch {
    return readBlockedUsersList();
  }
}

async function checkIfUserBlocked(identity = {}) {
  const email = normalizeBlockEmail(identity.email || (String(identity.identifier || '').includes('@') ? identity.identifier : ''));
  const phone = normalizeBlockPhone(identity.phone || (!String(identity.identifier || '').includes('@') ? identity.identifier : ''));
  const userId = String(identity.userId || identity.id || '').trim();
  if (isProtectedAdminAccount(email, userId)) return { blocked: false };

  let match = isAccountBlockedLocal({ email, phone, userId });
  if (!match) {
    await syncBlockedUsersFromCloud();
    match = isAccountBlockedLocal({ email, phone, userId });
  }
  if (!match && userId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(userId) && typeof supabase !== 'undefined') {
    try {
      const { data } = await supabase.from('profiles').select('is_blocked').eq('id', userId).maybeSingle();
      if (data && data.is_blocked) {
        match = { email, phone, userId, reason: 'Account blocked by Admin for fake reports.' };
      }
    } catch {}
  }
  return match
    ? { blocked: true, record: match, reason: match.reason || 'Blocked by Admin for repeated fake reports.' }
    : { blocked: false };
}

async function persistBlockedRegistryToCloud(key, entry) {
  if (typeof supabase === 'undefined') return;
  try {
    let targetReportId = null;
    if (entry && entry.reportId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(entry.reportId))) {
      targetReportId = String(entry.reportId);
    }
    if (!targetReportId) {
      const { data: repRows } = await supabase.from('reports').select('id').order('created_at', { ascending: false }).limit(1);
      if (repRows && repRows[0] && repRows[0].id) targetReportId = repRows[0].id;
    }
    if (!targetReportId) return;
    const existingAi = await getAIAnalysis(targetReportId);
    const prevMeta = (existingAi && existingAi.raw_metadata && typeof existingAi.raw_metadata === 'object') ? existingAi.raw_metadata : {};
    const prevReg = (prevMeta.blockedUsersRegistry && typeof prevMeta.blockedUsersRegistry === 'object') ? prevMeta.blockedUsersRegistry : {};
    await saveAIAnalysis(targetReportId, {
      ...(existingAi || {}),
      raw_metadata: {
        ...prevMeta,
        blockedUsersRegistry: {
          ...prevReg,
          [key]: entry
        }
      }
    });
  } catch {}
}

async function blockUserAccount(opts = {}) {
  const email = normalizeBlockEmail(opts.email || (String(opts.identifier || '').includes('@') ? opts.identifier : ''));
  const phone = normalizeBlockPhone(opts.phone || (!String(opts.identifier || '').includes('@') ? opts.identifier : ''));
  const userId = String(opts.userId || opts.id || '').trim();
  const safeUserId = (userId && !userId.startsWith('REP-') && !/^not provided$/i.test(userId)) ? userId : '';
  if (isProtectedAdminAccount(email, safeUserId)) {
    return { success: false, message: 'Cannot block the system Admin account.' };
  }
  const key = email || (phone ? 'phone:' + phone : (safeUserId ? 'uid:' + safeUserId : ''));
  if (!key) {
    return { success: false, message: 'Please enter a valid user Email ID or Phone number.' };
  }

  const nowIso = new Date().toISOString();
  const entry = {
    key,
    email: email || '',
    phone: phone || '',
    userId: safeUserId || '',
    name: String(opts.name || (email ? email.split('@')[0] : 'Citizen User')).trim(),
    reason: String(opts.reason || 'Blocked by Admin for submitting fake reports').trim(),
    fakeCount: Number(opts.fakeCount) || 0,
    reportId: opts.reportId || '',
    blockedBy: String(opts.blockedBy || 'Admin').trim(),
    blockedAt: nowIso,
    updatedAt: nowIso,
    active: true
  };

  const list = readBlockedUsersList().filter(r => r && r.key !== key && (!email || normalizeBlockEmail(r.email) !== email));
  list.unshift(entry);
  writeBlockedUsersList(list);

  if (safeUserId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(safeUserId)) {
    try { await withShortTimeout(setUserBlocked(safeUserId, true), 2500); } catch {}
  } else if (email && typeof supabase !== 'undefined') {
    try { await withShortTimeout(supabase.from('profiles').update({ is_blocked: true }).eq('email', email), 2500); } catch {}
  }

  await withShortTimeout(persistBlockedRegistryToCloud(key, entry), 2500);
  return { success: true, record: entry, list };
}

async function unblockUserAccount(keyOrIdentity) {
  const rawKey = typeof keyOrIdentity === 'string' ? keyOrIdentity.trim() : '';
  const email = normalizeBlockEmail(typeof keyOrIdentity === 'object' ? keyOrIdentity?.email : (rawKey.includes('@') ? rawKey : ''));
  const phone = normalizeBlockPhone(typeof keyOrIdentity === 'object' ? keyOrIdentity?.phone : (!rawKey.includes('@') ? rawKey.replace(/^phone:/, '') : ''));
  const userId = String(typeof keyOrIdentity === 'object' ? (keyOrIdentity?.userId || '') : (rawKey.startsWith('uid:') ? rawKey.slice(4) : '')).trim();
  const key = (typeof keyOrIdentity === 'object' ? keyOrIdentity?.key : rawKey) || email || (phone ? 'phone:' + phone : '');

  const list = readBlockedUsersList();
  const existing = list.find(r => r && (r.key === key || (email && normalizeBlockEmail(r.email) === email)));
  const updatedList = list.filter(r => r && r.key !== key && (!email || normalizeBlockEmail(r.email) !== email));
  writeBlockedUsersList(updatedList);

  const uid = userId || existing?.userId || '';
  const em = email || existing?.email || '';
  if (uid && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(uid)) {
    try { await withShortTimeout(setUserBlocked(uid, false), 2500); } catch {}
  } else if (em && typeof supabase !== 'undefined') {
    try { await withShortTimeout(supabase.from('profiles').update({ is_blocked: false }).eq('email', em), 2500); } catch {}
  }

  if (key) {
    await withShortTimeout(persistBlockedRegistryToCloud(key, {
      ...(existing || {}),
      key,
      email: em,
      active: false,
      updatedAt: new Date().toISOString()
    }), 2500);
  }
  return { success: true, list: updatedList };
}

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
  const defectDetails = [];
  problems.forEach(p => {
    const key = p.toLowerCase();
    const pts = (defectPenaltyMap[key] !== undefined ? defectPenaltyMap[key] : 16);
    penalty += pts;
    defectDetails.push(`${p} (-${pts})`);
  });
  let defectPenaltyTotal = penalty;

  if (problems.length > 1) {
    const multiPts = (problems.length - 1) * 5;
    penalty += multiPts;
    defectPenaltyTotal += multiPts;
    defectDetails.push(`Multi-hazard compound overlap (-${multiPts})`);
  }

  // AI description & structured site triage urgency signal adjustment
  const descLower = String(report.description || '').toLowerCase();
  const triageData = extractSiteTriage(report);
  const severityReasons = [];
  let severityPenaltyTotal = 0;
  const urgentMatchedWords = descLower.match(/\b(deep|severe|huge|accident|flood|collapse|critical|urgent|broken|dangerous|blocked|sinkhole)\b/g) || [];
  const urgentCueMatches = urgentMatchedWords.length;
  if (urgentCueMatches > 0) {
    const cuePts = Math.min(10, urgentCueMatches * 3);
    penalty += cuePts;
    severityPenaltyTotal += cuePts;
    const uniqueWords = Array.from(new Set(urgentMatchedWords.map(w => w.toLowerCase()))).slice(0, 4).join(', ');
    severityReasons.push(`Urgent cues (${uniqueWords}: -${cuePts})`);
  }
  if (/blocking lane|accident risk/i.test(triageData.trafficImpact)) {
    penalty += 8; severityPenaltyTotal += 8;
    severityReasons.push('Traffic impact: lane obstruction / accident risk (-8)');
  } else if (/near school|hospital|night visibility/i.test(triageData.trafficImpact)) {
    penalty += 6; severityPenaltyTotal += 6;
    severityReasons.push('Sensitive zone / night visibility risk (-6)');
  } else if (/two-wheeler|pedestrian|skid risk|water splash/i.test(triageData.trafficImpact)) {
    penalty += 4; severityPenaltyTotal += 4;
    severityReasons.push('Two-wheeler / skid hazard reported (-4)');
  }
  if (/over 1 month|more than 1 week|recurring|chronic/i.test(triageData.issueDuration)) {
    penalty += 5; severityPenaltyTotal += 5;
    severityReasons.push('Long-standing / recurring defect duration (-5)');
  }
  if (/highway|school|hospital/i.test(triageData.roadType)) {
    penalty += 3; severityPenaltyTotal += 3;
    severityReasons.push(`Priority corridor type: ${triageData.roadType} (-3)`);
  }
  if (/rainwater|flooding/i.test(triageData.surfaceCondition)) {
    penalty += 3; severityPenaltyTotal += 3;
    severityReasons.push('Standing rainwater / surface flooding (-3)');
  }

  // Repeat-incident pressure on same city/corridor
  const cityKey = String(report.city_name || report.routed_city_key || '').toLowerCase();
  const sameCityCount = cityKey
    ? (allReports || []).filter(r => r && String(r.city_name || r.routed_city_key || '').toLowerCase() === cityKey).length
    : 1;
  let corridorPenalty = 0;
  if (sameCityCount > 1) {
    corridorPenalty = Math.min(12, (sameCityCount - 1) * 3);
    penalty += corridorPenalty;
  }

  // Deterministic report-specific micro-variance from ref + coords + description (0..5)
  const sig = `${refStr}|${report.city_name || ''}|${report.category || ''}|${Number(report.latitude || 0).toFixed(3)}|${Number(report.longitude || 0).toFixed(3)}|${(report.description || '').length}`;
  let hash = 0;
  for (let i = 0; i < sig.length; i++) {
    hash = ((hash * 31) + sig.charCodeAt(i)) % 9973;
  }
  const scoreOffset = hash % 6; // 0..5

  const rawPreClamp = 96 - penalty - scoreOffset;
  let aiBaselineScore = Math.max(18, Math.min(96, Math.round(rawPreClamp)));

  // Preserve AI Analysis-set baseline score cleanly across AI Analysis & Road DNA pages
  const metaExtras = extractRemoteReportExtras(report);
  let storedAiMap = {};
  try { storedAiMap = JSON.parse(localStorage.getItem('civic_ai_analysis_scores') || '{}') || {}; } catch {}
  const existingAiScore = Number(metaExtras.aiRoadScore || storedAiMap[refStr]?.aiRoadScore || 0);
  const usedStoredBaseline = (existingAiScore >= 18 && existingAiScore <= 96);
  if (usedStoredBaseline) {
    aiBaselineScore = existingAiScore;
  } else if (refStr && rev.adminStatus === 'approved') {
    storedAiMap[refStr] = { aiRoadScore: aiBaselineScore, updatedAt: new Date().toISOString() };
    try { localStorage.setItem('civic_ai_analysis_scores', JSON.stringify(storedAiMap)); } catch {}
  }

  let rawScore = aiBaselineScore;
  let statusDelta = 0;
  let statusReason = 'No Authority adjustment applied yet (+0 pts)';
  if (sum.problemSolved) {
    rawScore = Math.min(96, Math.max(81, aiBaselineScore + 34));
    statusDelta = Math.round(rawScore) - aiBaselineScore;
    statusReason = `Repair verified & resolved by Authority (+${statusDelta} pts recovery)`;
  } else if (sum.authorityVerified) {
    rawScore = Math.min(89, aiBaselineScore + 6);
    statusDelta = Math.round(rawScore) - aiBaselineScore;
    statusReason = `Field inspection verified by Authority (+${statusDelta} pts)`;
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

  // AI Predicted Resolution Duration (PDR) & Authority Predicted Duration (PDR)
  let aiPdrHours = 48;
  let aiPdrLabel = '36 – 48 Hours (AI Estimate)';
  if (problems.length >= 3 || (/damaged road/i.test(report.category || '') && scoreVal < 40)) {
    aiPdrHours = 96;
    aiPdrLabel = '3 – 4 Days (Major Repair • AI Estimate)';
  } else if (scoreVal < 40 || /waterlogging|traffic/i.test(report.category || '')) {
    aiPdrHours = 24;
    aiPdrLabel = '18 – 24 Hours (Priority Dispatch • AI Estimate)';
  } else if (scoreVal < 60) {
    aiPdrHours = 48;
    aiPdrLabel = '36 – 48 Hours (Standard Repair • AI Estimate)';
  } else if (scoreVal < 78) {
    aiPdrHours = 60;
    aiPdrLabel = '2 – 3 Days (Scheduled Work • AI Estimate)';
  } else {
    aiPdrHours = 24;
    aiPdrLabel = '12 – 24 Hours (Quick Fix • AI Estimate)';
  }

  const hasAuthorityPdr = Boolean(rev && rev.authorityPdrLabel);
  const pdrHours = hasAuthorityPdr && rev.authorityPdrHours ? Number(rev.authorityPdrHours) : aiPdrHours;
  const pdrLabel = sum.problemSolved
    ? 'Resolved & Completed'
    : (hasAuthorityPdr ? rev.authorityPdrLabel : aiPdrLabel);
  const pdrSource = sum.problemSolved
    ? 'Confirmed Completed'
    : (hasAuthorityPdr ? 'Authority Predicted PDR' : 'AI Analysis Predicted PDR');
  const baseTimeMs = new Date(rev?.authorityUpdatedAt || report.created_at || Date.now()).getTime();
  const targetMs = rev?.authorityPdrTargetAt
    ? new Date(rev.authorityPdrTargetAt).getTime()
    : (baseTimeMs + pdrHours * 3600 * 1000);
  const pdrTargetText = sum.problemSolved
    ? 'Issue confirmed solved — citizen verification complete.'
    : `Target completion by ${new Date(targetMs).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}`;

  // Realistic evidence-weighted Detection / Assessment Confidence (never static)
  const descLen = String(report.description || '').trim().length;
  let conf = 58;
  const confReasons = ['Base model 58%'];
  if (report.photo_url) { conf += 14; confReasons.push('Photo proof (+14%)'); }
  if (descLen >= 60) { conf += 11; confReasons.push('Detailed description (+11%)'); }
  else if (descLen >= 25) { conf += 7; confReasons.push('Moderate description (+7%)'); }
  else if (descLen >= 5) { conf += 3; confReasons.push('Short description (+3%)'); }
  if (report.latitude && report.longitude) { conf += 6; confReasons.push('GPS coordinates (+6%)'); }
  if (report.city_name || report.routed_authority) { conf += 4; confReasons.push('Authority routing (+4%)'); }
  const catConfPts = Math.min(6, problems.length * 2);
  conf += catConfPts;
  if (catConfPts > 0) confReasons.push(`Hazard tags (+${catConfPts}%)`);
  if (sum.authorityVerified || sum.problemSolved) { conf += 5; confReasons.push('Official inspection (+5%)'); }
  conf += (hash % 4); // deterministic 0..3 variation across unique reports

  const confidencePct = Math.max(60, Math.min(97, Math.round(conf)));
  const priorityScore = Math.max(25, Math.min(99, 100 - scoreVal + (problems.length * 4)));

  return {
    scoreVal,
    aiRoadScore: aiBaselineScore,
    confidencePct,
    conditionLabel,
    trafficRisk,
    bandId,
    bandHighlightClass,
    badgeClass,
    riskBadgeClass,
    problemCount: problems.length || 1,
    problems,
    priorityScore,
    aiPdrHours,
    aiPdrLabel,
    pdrHours,
    pdrLabel,
    pdrSource,
    pdrTargetText,
    hasAuthorityPdr,
    scoreBasis: {
      baseScore: 96,
      defectPenaltyTotal,
      defectDetails,
      severityPenaltyTotal,
      severityReasons,
      corridorPenalty,
      sameCityCount,
      cityName: report.city_name || 'Reported Area',
      scoreOffset,
      rawPreClamp,
      clampedToMin18: rawPreClamp < 18,
      usedStoredBaseline,
      aiBaselineScore,
      statusDelta,
      statusReason,
      confReasons
    }
  };
}

function extractCitizenReportViewData(reportObj = {}, opts = {}) {
  const report = (reportObj && typeof reportObj === 'object') ? reportObj : {};
  const extras = extractRemoteReportExtras(report);
  const triage = extractSiteTriage(report);
  const voice = extractVoiceNote(report);
  const isDraft = Boolean(opts.isDraft || report.isDraft);

  const rawRef = String(report.report_ref || report.id || opts.ref || '').trim();
  const refDisplay = rawRef || 'DRAFT-PERSONAL';

  const dateObj = report.created_at ? new Date(report.created_at) : new Date();
  const dateDisplay = isNaN(dateObj.getTime())
    ? new Date().toLocaleString()
    : dateObj.toLocaleString([], { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });

  const probsList = Array.isArray(report.problems_list) && report.problems_list.length
    ? report.problems_list
    : (Array.isArray(extras.problems_list) && extras.problems_list.length ? extras.problems_list : []);
  const problemTitle = probsList.length
    ? probsList.join(', ')
    : (String(report.category || '').trim() || 'Road / Traffic Problem');

  const rawDesc = String(report.description || '').trim();
  const cleanDesc = rawDesc
    .replace(/\[Triage:[^\]]*\]/gi, '')
    .replace(/\[VoiceNote:[^\]]*\]/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim() || 'No detailed description entered.';

  const cityName = String(report.city_name || extras.city_name || opts.cityName || '').trim() || 'Not specified';
  const addressText = String(report.address || opts.address || '').trim() || 'Not specified';
  const landmarkText = triage.landmark || String(report.landmark || '').trim() || 'Not mentioned';

  const latNum = Number(report.latitude);
  const lngNum = Number(report.longitude);
  const hasGps = Number.isFinite(latNum) && Number.isFinite(lngNum) && (latNum !== 0 || lngNum !== 0);
  const gpsText = hasGps ? `${latNum.toFixed(5)}, ${lngNum.toFixed(5)}` : 'Not pinned';
  const mapsLink = hasGps ? `https://www.google.com/maps?q=${latNum.toFixed(6)},${lngNum.toFixed(6)}` : '';

  const severityRaw = String(opts.priorityLabel || report.severity || 'medium').trim().toUpperCase();
  const photoUrl = String(opts.photoDataUrl || report.photo_url || extras.photo_url || '').trim();
  const hasPhoto = Boolean(opts.hasPhoto || photoUrl);
  const photoNote = hasPhoto
    ? 'Yes — Photo evidence is attached to this report.'
    : 'No photo attached.';

  const voiceNoteText = voice
    ? `Yes — Voice note recorded (${voice.duration || 'Recorded'})${voice.transcript ? ` | Spoken words: "${voice.transcript}"` : ''}`
    : 'No voice note recorded.';

  const reporterName = String(
    opts.reporterName ||
    report.submitted_by ||
    report.profiles?.full_name ||
    extras.submitted_by ||
    'Citizen Reporter'
  ).trim();
  const reporterEmail = String(
    opts.reporterEmail ||
    report.submitted_email ||
    report.profiles?.email ||
    extras.submitted_email ||
    ''
  ).trim();
  const reporterPhone = String(
    opts.reporterPhone ||
    report.submitted_phone ||
    report.profiles?.phone ||
    extras.submitted_phone ||
    ''
  ).trim();
  const contactParts = [reporterEmail, reporterPhone].filter(Boolean);
  const reporterLine = contactParts.length ? `${reporterName} (${contactParts.join(' | ')})` : reporterName;

  const statusSummary = getUserReportStatusSummary(report);
  const metrics = typeof computeRealisticReportMetrics === 'function'
    ? computeRealisticReportMetrics(report)
    : null;

  const statusText = isDraft
    ? 'Personal / Private Summary (Not submitted to Authority)'
    : (statusSummary.problemSolved
      ? 'Problem Marked as Solved / Repaired'
      : (statusSummary.authorityVerified
        ? 'Verified by Road Authority — Repair Action in Progress'
        : (statusSummary.sentToAuthority
          ? 'Approved by Admin & Sent to Authority'
          : (statusSummary.review?.adminStatus === 'rejected'
            ? 'Not Accepted by Admin Review'
            : (statusSummary.review?.adminStatus === 'needs_info'
              ? 'More Information Requested'
              : 'Submitted (Waiting for Admin Verification)')))));

  return {
    report,
    isDraft,
    refDisplay,
    dateDisplay,
    probsList: probsList.length ? probsList : [problemTitle],
    problemTitle,
    cleanDesc,
    cityName,
    addressText,
    landmarkText,
    hasGps,
    gpsText,
    mapsLink,
    severityRaw,
    photoUrl,
    hasPhoto,
    photoNote,
    voice,
    voiceNoteText,
    reporterName,
    reporterLine,
    triage,
    statusSummary,
    statusText,
    metrics
  };
}

function buildCitizenShareableReportText(reportObj = {}, opts = {}) {
  const d = extractCitizenReportViewData(reportObj, opts);
  const lines = [
    '============================================================',
    '           CIVICSAFE ROAD & TRAFFIC REPORT SUMMARY          ',
    '============================================================',
    'Note: You can share this report directly with private',
    'companies, schools, colleges, gated communities, institutions,',
    'or local contacts to help resolve road or traffic problems.',
    '',
    '1. REPORT OVERVIEW',
    '------------------------------------------------------------',
    `Report Reference : ${d.refDisplay}`,
    `Date & Time      : ${d.dateDisplay}`,
    `Current Status   : ${d.statusText}`,
    `Priority / Risk  : ${d.severityRaw}`,
    ...(d.metrics ? [
      `Road Condition   : ${d.metrics.conditionLabel} (Score: ${d.metrics.scoreVal}/100)`,
      `Traffic Safety   : ${d.metrics.trafficRisk} Risk`,
      `Est. Fix Time    : ${d.metrics.pdrLabel}`
    ] : []),
    '',
    '2. WHAT IS THE PROBLEM',
    '------------------------------------------------------------',
    `Problem Type(s)  : ${d.problemTitle}`,
    `Simple Details   : ${d.cleanDesc}`,
    '',
    '3. EXACT PLACE & LOCATION',
    '------------------------------------------------------------',
    `City / Town      : ${d.cityName}`,
    `Area / Address   : ${d.addressText}`,
    `Nearest Landmark : ${d.landmarkText}`,
    `GPS Coordinates  : ${d.gpsText}`,
    `Google Maps Link : ${d.mapsLink || 'Not available'}`,
    '',
    '4. SITE & TRAFFIC CONDITIONS',
    '------------------------------------------------------------',
    `How Long Active  : ${d.triage.issueDuration || 'Not specified'}`,
    `Traffic Impact   : ${d.triage.trafficImpact || 'Not specified'}`,
    `Road / Place Type: ${d.triage.roadType || 'Not specified'}`,
    '',
    '5. PHOTO & VOICE EVIDENCE',
    '------------------------------------------------------------',
    `Photo Attached   : ${d.photoNote}`,
    `Voice Note       : ${d.voiceNoteText}`,
    '',
    '6. REPORTER & OFFICE REFERENCE',
    '------------------------------------------------------------',
    `Reported By      : ${d.reporterLine}`,
    `Local Office Ref : ${d.statusSummary.authorityName || 'General Road Safety Team'} (${d.statusSummary.departmentName || 'Road Maintenance'})`,
    ...(d.statusSummary.review?.authorityNote ? [`Authority Note   : ${d.statusSummary.review.authorityNote}`] : []),
    ...(d.statusSummary.review?.adminThought && !d.isDraft ? [`Verification Note: ${d.statusSummary.review.adminThought}`] : []),
    '',
    '============================================================',
    'Generated by CivicSafe (Road Safety & Citizen Report Portal)',
    '============================================================'
  ];
  return lines.join('\n');
}

function triggerBrowserBlobDownload(blob, filename) {
  const blobUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = blobUrl;
  a.download = filename;
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    try { document.body.removeChild(a); } catch {}
    try { URL.revokeObjectURL(blobUrl); } catch {}
  }, 1800);
}

async function loadImageSafelyForCanvas(src) {
  const cleanSrc = String(src || '').trim();
  if (!cleanSrc) return null;
  let dataUri = '';
  if (cleanSrc.startsWith('data:image/')) {
    dataUri = cleanSrc;
  } else if (/^https?:\/\//i.test(cleanSrc)) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 3000);
      const resp = await fetch(cleanSrc, { mode: 'cors', signal: ctrl.signal });
      clearTimeout(timer);
      if (resp.ok) {
        const blob = await resp.blob();
        dataUri = await new Promise((res) => {
          const fr = new FileReader();
          fr.onload = () => res(typeof fr.result === 'string' ? fr.result : '');
          fr.onerror = () => res('');
          fr.readAsDataURL(blob);
        });
      }
    } catch {}
  }
  if (!dataUri) return null;
  return await new Promise((resolve) => {
    const img = new Image();
    const t = setTimeout(() => resolve(null), 2000);
    img.onload = () => { clearTimeout(t); resolve(img); };
    img.onerror = () => { clearTimeout(t); resolve(null); };
    img.src = dataUri;
  });
}

function canvasRoundRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function wrapCanvasTextLines(ctx, text, maxWidth, maxLines = 6) {
  const raw = String(text || '').trim();
  if (!raw) return ['—'];
  const words = raw.split(/\s+/);
  const lines = [];
  let current = '';
  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const next = current ? `${current} ${word}` : word;
    if (ctx.measureText(next).width <= maxWidth) {
      current = next;
    } else {
      if (current) lines.push(current);
      if (ctx.measureText(word).width > maxWidth) {
        let chunk = '';
        for (const ch of word) {
          if (ctx.measureText(chunk + ch).width > maxWidth && chunk) {
            lines.push(chunk);
            chunk = ch;
          } else {
            chunk += ch;
          }
        }
        current = chunk;
      } else {
        current = word;
      }
      if (lines.length >= maxLines) break;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  if (lines.length === maxLines && words.length > 1) {
    const last = lines[maxLines - 1];
    if (last.length > 3 && raw.length > lines.join(' ').length) {
      lines[maxLines - 1] = last.slice(0, Math.max(1, last.length - 3)) + '...';
    }
  }
  return lines.length ? lines : ['—'];
}

function buildPdfBlobFromA4Canvas(canvas, mapsLinkRect = null) {
  const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
  const base64 = dataUrl.split(',')[1] || '';
  const binStr = atob(base64);
  const jpegBytes = new Uint8Array(binStr.length);
  for (let i = 0; i < binStr.length; i++) jpegBytes[i] = binStr.charCodeAt(i);

  const enc = new TextEncoder();
  const parts = [];
  let offset = 0;
  const pushU8 = (u8) => { parts.push(u8); offset += u8.length; };
  const pushStr = (s) => pushU8(enc.encode(s));

  pushU8(new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2D, 0x31, 0x2E, 0x34, 0x0A, 0x25, 0xE2, 0xE3, 0xCF, 0xD3, 0x0A]));
  const offsets = [];

  const safeUrl = mapsLinkRect && mapsLinkRect.url
    ? String(mapsLinkRect.url).replace(/[()\\\r\n]/g, '')
    : '';
  const hasAnnot = Boolean(safeUrl);

  offsets.push(offset);
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  offsets.push(offset);
  pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

  offsets.push(offset);
  pushStr(`3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R${hasAnnot ? ' /Annots [6 0 R]' : ''} >>\nendobj\n`);

  offsets.push(offset);
  pushStr(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`);
  pushU8(jpegBytes);
  pushStr('\nendstream\nendobj\n');

  const contentStream = 'q 595 0 0 842 0 0 cm /Im0 Do Q';
  offsets.push(offset);
  pushStr(`5 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}\nendstream\nendobj\n`);

  if (hasAnnot) {
    const scaleX = 595 / canvas.width;
    const scaleY = 842 / canvas.height;
    const x1 = (mapsLinkRect.x * scaleX).toFixed(2);
    const y2 = (842 - mapsLinkRect.y * scaleY).toFixed(2);
    const x2 = ((mapsLinkRect.x + mapsLinkRect.w) * scaleX).toFixed(2);
    const y1 = (842 - (mapsLinkRect.y + mapsLinkRect.h) * scaleY).toFixed(2);
    offsets.push(offset);
    pushStr(`6 0 obj\n<< /Type /Annot /Subtype /Link /Rect [${x1} ${y1} ${x2} ${y2}] /Border [0 0 0] /A << /Type /Action /S /URI /URI (${safeUrl}) >> >>\nendobj\n`);
  }

  const xrefOffset = offset;
  const totalCount = offsets.length + 1;
  pushStr(`xref\n0 ${totalCount}\n0000000000 65535 f \n`);
  offsets.forEach((off) => {
    pushStr(String(off).padStart(10, '0') + ' 00000 n \n');
  });
  pushStr(`trailer\n<< /Size ${totalCount} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);

  const merged = new Uint8Array(offset);
  let cursor = 0;
  parts.forEach((u8) => {
    merged.set(u8, cursor);
    cursor += u8.length;
  });
  return new Blob([merged], { type: 'application/pdf' });
}

async function downloadCitizenReportPdf(reportObj = {}, opts = {}) {
  const d = extractCitizenReportViewData(reportObj, opts);
  const W = 1240;
  const H = 1754;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const fontStack = 'system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif';

  // Page background
  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 0, W, H);

  // Header Banner Gradient
  const hdrGrad = ctx.createLinearGradient(0, 0, W, 170);
  hdrGrad.addColorStop(0, '#0F172A');
  hdrGrad.addColorStop(0.55, '#1E3A8A');
  hdrGrad.addColorStop(1, '#065F46');
  ctx.fillStyle = hdrGrad;
  ctx.fillRect(0, 0, W, 170);

  // Brand badge + Header Title
  canvasRoundRectPath(ctx, 56, 36, 48, 48, 12);
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.fill();
  ctx.fillStyle = '#34D399';
  ctx.font = `bold 24px ${fontStack}`;
  ctx.fillText('CS', 64, 69);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = `bold 32px ${fontStack}`;
  ctx.fillText('CIVICSAFE REPORT SUMMARY', 120, 68);
  ctx.fillStyle = '#CBD5E1';
  ctx.font = `500 18px ${fontStack}`;
  ctx.fillText('Clear Road & Traffic Summary  •  Ready for Private or Public Sharing', 120, 102);

  ctx.fillStyle = '#A7F3D0';
  ctx.font = `600 16px ${fontStack}`;
  ctx.fillText(`Status: ${d.statusText}`, 56, 144);

  // Right Ticket Badge
  canvasRoundRectPath(ctx, W - 360, 34, 304, 102, 16);
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.28)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#93C5FD';
  ctx.font = `bold 13px ${fontStack}`;
  ctx.fillText('REPORT REFERENCE', W - 338, 60);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `bold 22px ${fontStack}`;
  const refLines = wrapCanvasTextLines(ctx, d.refDisplay, 260, 1);
  ctx.fillText(refLines[0], W - 338, 92);
  ctx.fillStyle = '#E2E8F0';
  ctx.font = `500 14px ${fontStack}`;
  ctx.fillText(d.dateDisplay, W - 338, 120);

  // Sharing Info Banner
  canvasRoundRectPath(ctx, 56, 192, W - 112, 54, 14);
  ctx.fillStyle = '#ECFDF5';
  ctx.fill();
  ctx.strokeStyle = '#A7F3D0';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#065F46';
  ctx.font = `600 17px ${fontStack}`;
  ctx.fillText('Shareable with private companies, schools, apartments, campuses, institutions, or municipal contacts.', 80, 225);

  // 4 KPI Cards
  const kpiGap = 18;
  const kpiW = (W - 112 - kpiGap * 3) / 4;
  const kpiY = 268;
  const kpiH = 104;
  const sevColor = d.severityRaw === 'CRITICAL' || d.severityRaw === 'HIGH' ? '#DC2626' : (d.severityRaw === 'LOW' ? '#059669' : '#D97706');
  const kpis = [
    { label: 'PRIORITY LEVEL', val: d.severityRaw, sub: 'Urgency Rating', accent: sevColor },
    { label: 'ROAD CONDITION', val: d.metrics ? `${d.metrics.scoreVal} / 100` : 'Assessed', sub: d.metrics ? d.metrics.conditionLabel : 'Road Quality', accent: '#2563EB' },
    { label: 'TRAFFIC RISK', val: d.metrics ? `${d.metrics.trafficRisk} Risk` : 'Moderate', sub: 'Public Safety', accent: '#7C3AED' },
    { label: 'EST. FIX WINDOW', val: d.metrics ? d.metrics.pdrLabel : '24 - 48 hrs', sub: 'Suggested Action', accent: '#059669' }
  ];
  kpis.forEach((k, idx) => {
    const x = 56 + idx * (kpiW + kpiGap);
    canvasRoundRectPath(ctx, x, kpiY, kpiW, kpiH, 16);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#64748B';
    ctx.font = `bold 13px ${fontStack}`;
    ctx.fillText(k.label, x + 20, kpiY + 30);
    ctx.fillStyle = k.accent;
    ctx.font = `bold 24px ${fontStack}`;
    ctx.fillText(wrapCanvasTextLines(ctx, k.val, kpiW - 40, 1)[0], x + 20, kpiY + 64);
    ctx.fillStyle = '#475569';
    ctx.font = `500 14px ${fontStack}`;
    ctx.fillText(wrapCanvasTextLines(ctx, k.sub, kpiW - 40, 1)[0], x + 20, kpiY + 89);
  });

  // Helper to draw styled card
  const drawCard = (x, y, w, h, title, accentHex) => {
    canvasRoundRectPath(ctx, x, y, w, h, 18);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = accentHex;
    canvasRoundRectPath(ctx, x, y + 18, 6, Math.min(36, h - 36), 3);
    ctx.fill();
    ctx.fillStyle = '#0F172A';
    ctx.font = `bold 20px ${fontStack}`;
    ctx.fillText(title, x + 24, y + 42);
    ctx.strokeStyle = '#F1F5F9';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x + 24, y + 58);
    ctx.lineTo(x + w - 24, y + 58);
    ctx.stroke();
  };

  // Section 1: Problem & Details
  drawCard(56, 396, W - 112, 232, '1. What Is The Problem', '#2563EB');
  ctx.fillStyle = '#475569';
  ctx.font = `bold 15px ${fontStack}`;
  ctx.fillText('PROBLEM TYPE(S):', 82, 488);
  ctx.fillStyle = '#1E40AF';
  ctx.font = `bold 19px ${fontStack}`;
  const probLines = wrapCanvasTextLines(ctx, d.problemTitle, W - 320, 2);
  probLines.forEach((ln, i) => ctx.fillText(ln, 250, 488 + i * 26));

  ctx.fillStyle = '#475569';
  ctx.font = `bold 15px ${fontStack}`;
  ctx.fillText('DETAILED SUMMARY:', 82, 542);
  ctx.fillStyle = '#1E293B';
  ctx.font = `400 18px ${fontStack}`;
  const descLines = wrapCanvasTextLines(ctx, d.cleanDesc, W - 164, 3);
  descLines.forEach((ln, i) => ctx.fillText(ln, 82, 572 + i * 25));

  // Section 2: Location & GPS Map Card
  drawCard(56, 650, W - 112, 240, '2. Exact Place & Location', '#059669');
  const locRows = [
    ['CITY / TOWN', d.cityName],
    ['AREA / ADDRESS', d.addressText],
    ['LANDMARK', d.landmarkText],
    ['GPS SPOT', d.gpsText]
  ];
  locRows.forEach(([lbl, val], i) => {
    const ry = 740 + i * 32;
    ctx.fillStyle = '#64748B';
    ctx.font = `bold 14px ${fontStack}`;
    ctx.fillText(lbl, 82, ry);
    ctx.fillStyle = '#0F172A';
    ctx.font = `600 17px ${fontStack}`;
    ctx.fillText(wrapCanvasTextLines(ctx, val, W - 320, 1)[0], 250, ry);
  });

  let mapsLinkRect = null;
  if (d.mapsLink) {
    mapsLinkRect = { x: 82, y: 848, w: W - 164, h: 30, url: d.mapsLink };
    canvasRoundRectPath(ctx, mapsLinkRect.x, mapsLinkRect.y, mapsLinkRect.w, mapsLinkRect.h, 8);
    ctx.fillStyle = '#EFF6FF';
    ctx.fill();
    ctx.fillStyle = '#1D4ED8';
    ctx.font = `bold 15px ${fontStack}`;
    ctx.fillText(`Open Exact Location on Google Maps:  ${d.mapsLink}`, 96, 869);
  }

  // Section 3: Site & Traffic Conditions (3 sub-boxes)
  drawCard(56, 912, W - 112, 164, '3. Site & Traffic Conditions', '#D97706');
  const condW = (W - 160 - 32) / 3;
  const conds = [
    ['HOW LONG ACTIVE', d.triage.issueDuration || 'Not specified'],
    ['TRAFFIC IMPACT', d.triage.trafficImpact || 'Not specified'],
    ['ROAD / PLACE TYPE', d.triage.roadType || 'Not specified']
  ];
  conds.forEach(([lbl, val], i) => {
    const cx = 80 + i * (condW + 16);
    canvasRoundRectPath(ctx, cx, 984, condW, 74, 12);
    ctx.fillStyle = '#F8FAFC';
    ctx.fill();
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.fillStyle = '#64748B';
    ctx.font = `bold 13px ${fontStack}`;
    ctx.fillText(lbl, cx + 14, 1008);
    ctx.fillStyle = '#0F172A';
    ctx.font = `bold 16px ${fontStack}`;
    wrapCanvasTextLines(ctx, val, condW - 28, 2).forEach((ln, li) => {
      ctx.fillText(ln, cx + 14, 1034 + li * 20);
    });
  });

  // Section 4: Photo & Voice Evidence (with real embedded photo when available)
  drawCard(56, 1098, W - 112, 290, '4. Photo & Voice Evidence', '#7C3AED');
  const loadedPhoto = await loadImageSafelyForCanvas(d.photoUrl);
  const textRightLimit = loadedPhoto ? (W - 440) : (W - 164);

  ctx.fillStyle = '#64748B';
  ctx.font = `bold 14px ${fontStack}`;
  ctx.fillText('PHOTO EVIDENCE:', 82, 1188);
  ctx.fillStyle = d.hasPhoto ? '#047857' : '#475569';
  ctx.font = `600 17px ${fontStack}`;
  wrapCanvasTextLines(ctx, d.photoNote, textRightLimit - 24, 2).forEach((ln, i) => {
    ctx.fillText(ln, 82, 1214 + i * 24);
  });

  ctx.fillStyle = '#64748B';
  ctx.font = `bold 14px ${fontStack}`;
  ctx.fillText('VOICE NOTE / SPOKEN DETAILS:', 82, 1278);
  ctx.fillStyle = '#0F172A';
  ctx.font = `500 16px ${fontStack}`;
  wrapCanvasTextLines(ctx, d.voiceNoteText, textRightLimit - 24, 3).forEach((ln, i) => {
    ctx.fillText(ln, 82, 1304 + i * 23);
  });

  if (loadedPhoto) {
    const boxX = W - 368;
    const boxY = 1170;
    const boxW = 286;
    const boxH = 196;
    canvasRoundRectPath(ctx, boxX, boxY, boxW, boxH, 14);
    ctx.save();
    ctx.clip();
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(boxX, boxY, boxW, boxH);
    const ratio = Math.min(boxW / Math.max(1, loadedPhoto.width), boxH / Math.max(1, loadedPhoto.height));
    const dw = loadedPhoto.width * ratio;
    const dh = loadedPhoto.height * ratio;
    ctx.drawImage(loadedPhoto, boxX + (boxW - dw) / 2, boxY + (boxH - dh) / 2, dw, dh);
    ctx.restore();
    canvasRoundRectPath(ctx, boxX, boxY, boxW, boxH, 14);
    ctx.strokeStyle = '#CBD5E1';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Section 5: Reporter & Reference
  drawCard(56, 1410, W - 112, 248, '5. Reporter & Reference Details', '#0F172A');
  const repRows = [
    ['REPORTED BY', d.reporterLine],
    ['PUBLIC OFFICE REF', `${d.statusSummary.authorityName || 'General Road Safety Team'} (${d.statusSummary.departmentName || 'Road Maintenance'})`],
    ['NOTE / UPDATE', d.statusSummary.review?.authorityNote || (!d.isDraft ? d.statusSummary.review?.adminThought : '') || 'Ready to share with private companies, organizations, or contacts.']
  ];
  repRows.forEach(([lbl, val], i) => {
    const ry = 1500 + i * 44;
    ctx.fillStyle = '#64748B';
    ctx.font = `bold 14px ${fontStack}`;
    ctx.fillText(lbl, 82, ry);
    ctx.fillStyle = '#0F172A';
    ctx.font = `600 16px ${fontStack}`;
    wrapCanvasTextLines(ctx, val, W - 340, 2).forEach((ln, li) => {
      ctx.fillText(ln, 260, ry + li * 21);
    });
  });

  // Footer Bar
  ctx.fillStyle = '#E2E8F0';
  ctx.fillRect(56, 1682, W - 112, 1.5);
  ctx.fillStyle = '#475569';
  ctx.font = `600 15px ${fontStack}`;
  ctx.fillText('CivicSafe Road DNA  •  Attractive Citizen Summary Report', 56, 1716);
  ctx.fillStyle = '#64748B';
  ctx.font = `500 14px ${fontStack}`;
  ctx.fillText(`Generated on ${new Date().toLocaleString()}`, W - 360, 1716);

  const pdfBlob = buildPdfBlobFromA4Canvas(canvas, mapsLinkRect);
  const safeRef = d.refDisplay.replace(/[^a-zA-Z0-9_-]+/g, '_').replace(/^_+|_+$/g, '') || 'Report';
  const dateStamp = new Date().toISOString().slice(0, 10);
  const filename = `CivicSafe_Report_${safeRef}_${dateStamp}.pdf`;
  triggerBrowserBlobDownload(pdfBlob, filename);
  return { success: true, filename };
}

function buildCitizenShareableReportHtml(reportObj = {}, opts = {}) {
  const d = extractCitizenReportViewData(reportObj, opts);
  const esc = (v) => String(v || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const sevBadgeBg = (d.severityRaw === 'CRITICAL' || d.severityRaw === 'HIGH')
    ? 'background:#fee2e2;color:#b91c1c;border:1px solid #fecaca;'
    : (d.severityRaw === 'LOW'
      ? 'background:#d1fae5;color:#047857;border:1px solid #a7f3d0;'
      : 'background:#fef3c7;color:#b45309;border:1px solid #fde68a;');
  const photoSection = d.photoUrl
    ? `<img src="${esc(d.photoUrl)}" alt="Road Problem Photo" style="width:100%;max-height:280px;object-fit:cover;border-radius:12px;border:1px solid #e2e8f0;margin-top:8px;" />`
    : `<p style="color:#64748b;font-size:13px;margin:6px 0 0;">${esc(d.photoNote)}</p>`;
  const mapBtn = d.mapsLink
    ? `<a href="${esc(d.mapsLink)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:10px;background:#2563eb;color:#fff;text-decoration:none;padding:9px 14px;border-radius:10px;font-size:13px;font-weight:700;">Open Exact Pin on Google Maps</a>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>CivicSafe Report - ${esc(d.refDisplay)}</title>
<style>
  body { font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif; background:#f1f5f9; color:#0f172a; margin:0; padding:24px 14px; }
  .sheet { max-width:860px; margin:0 auto; background:#fff; border-radius:20px; overflow:hidden; box-shadow:0 14px 38px rgba(15,23,42,.12); border:1px solid #e2e8f0; }
  .hero { background:linear-gradient(120deg,#0f172a 0%,#1e3a8a 55%,#065f46 100%); color:#fff; padding:26px 28px; display:flex; flex-wrap:wrap; justify-content:space-between; align-items:center; gap:16px; }
  .pill { display:inline-block; padding:5px 12px; border-radius:999px; font-size:12px; font-weight:700; }
  .content { padding:24px 28px; display:grid; gap:16px; }
  .grid4 { display:grid; grid-template-columns:repeat(auto-fit,minmax(160px,1fr)); gap:12px; }
  .kpi { background:#f8fafc; border:1px solid #e2e8f0; border-radius:14px; padding:12px 14px; }
  .kpi small { display:block; font-size:11px; font-weight:700; color:#64748b; text-transform:uppercase; letter-spacing:.04em; }
  .kpi strong { display:block; font-size:18px; margin-top:4px; color:#0f172a; }
  .card { background:#fff; border:1px solid #e2e8f0; border-radius:16px; padding:16px 18px; }
  .card h2 { margin:0 0 10px; font-size:15px; color:#1e3a8a; border-bottom:1px solid #f1f5f9; padding-bottom:8px; }
  .row { margin:6px 0; font-size:14px; line-height:1.5; }
  .lbl { font-weight:700; color:#475569; margin-right:6px; }
  .actions { padding:16px 28px; background:#f8fafc; border-top:1px solid #e2e8f0; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; }
  .btn { background:#059669; color:#fff; border:0; padding:9px 16px; border-radius:10px; font-weight:700; font-size:13px; cursor:pointer; }
  @media print { body { background:#fff; padding:0; } .sheet { box-shadow:none; border:0; } .no-print { display:none; } }
</style>
</head>
<body>
  <div class="sheet">
    <div class="hero">
      <div>
        <div style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#a7f3d0;font-weight:700;">CivicSafe Road &amp; Traffic Summary</div>
        <h1 style="margin:4px 0 6px;font-size:24px;">${esc(d.problemTitle)}</h1>
        <div style="font-size:13px;color:#e2e8f0;">Status: <strong>${esc(d.statusText)}</strong></div>
      </div>
      <div style="background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.25);padding:12px 16px;border-radius:14px;text-align:right;">
        <div style="font-size:11px;color:#bfdbfe;font-weight:700;">REFERENCE ID</div>
        <div style="font-size:18px;font-weight:800;font-family:monospace;">${esc(d.refDisplay)}</div>
        <div style="font-size:12px;color:#e2e8f0;margin-top:2px;">${esc(d.dateDisplay)}</div>
      </div>
    </div>
    <div class="content">
      <div style="background:#ecfdf5;border:1px solid #a7f3d0;color:#065f46;padding:10px 14px;border-radius:12px;font-size:13px;font-weight:600;">
        Prepared for sharing with private companies, schools, institutions, gated communities, or local contacts.
      </div>
      <div class="grid4">
        <div class="kpi"><small>Priority Level</small><span class="pill" style="margin-top:6px;${sevBadgeBg}">${esc(d.severityRaw)}</span></div>
        <div class="kpi"><small>Road Condition</small><strong>${d.metrics ? esc(`${d.metrics.scoreVal}/100 (${d.metrics.conditionLabel})`) : 'Assessed'}</strong></div>
        <div class="kpi"><small>Traffic Safety</small><strong>${d.metrics ? esc(`${d.metrics.trafficRisk} Risk`) : 'Moderate'}</strong></div>
        <div class="kpi"><small>Est. Fix Window</small><strong>${d.metrics ? esc(d.metrics.pdrLabel) : '24 - 48 hrs'}</strong></div>
      </div>
      <div class="card">
        <h2>1. Problem Description</h2>
        <div class="row"><span class="lbl">Problem Type(s):</span> ${esc(d.problemTitle)}</div>
        <div class="row"><span class="lbl">Simple Details:</span> ${esc(d.cleanDesc)}</div>
      </div>
      <div class="card">
        <h2>2. Exact Place &amp; Map Location</h2>
        <div class="row"><span class="lbl">City / Town:</span> ${esc(d.cityName)}</div>
        <div class="row"><span class="lbl">Area / Address:</span> ${esc(d.addressText)}</div>
        <div class="row"><span class="lbl">Nearest Landmark:</span> ${esc(d.landmarkText)}</div>
        <div class="row"><span class="lbl">GPS Coordinates:</span> ${esc(d.gpsText)}</div>
        ${mapBtn}
      </div>
      <div class="card">
        <h2>3. Site &amp; Traffic Conditions</h2>
        <div class="row"><span class="lbl">How Long Active:</span> ${esc(d.triage.issueDuration || 'Not specified')}</div>
        <div class="row"><span class="lbl">Traffic Impact:</span> ${esc(d.triage.trafficImpact || 'Not specified')}</div>
        <div class="row"><span class="lbl">Road / Place Type:</span> ${esc(d.triage.roadType || 'Not specified')}</div>
      </div>
      <div class="card">
        <h2>4. Photo &amp; Voice Evidence</h2>
        <div class="row"><span class="lbl">Voice Note:</span> ${esc(d.voiceNoteText)}</div>
        ${photoSection}
      </div>
      <div class="card">
        <h2>5. Reporter &amp; Reference Details</h2>
        <div class="row"><span class="lbl">Reported By:</span> ${esc(d.reporterLine)}</div>
        <div class="row"><span class="lbl">Local Office Ref:</span> ${esc(d.statusSummary.authorityName || 'General Road Safety Team')} (${esc(d.statusSummary.departmentName || 'Road Maintenance')})</div>
        ${d.statusSummary.review?.authorityNote ? `<div class="row"><span class="lbl">Authority Update:</span> ${esc(d.statusSummary.review.authorityNote)}</div>` : ''}
      </div>
    </div>
    <div class="actions">
      <span style="font-size:12px;color:#64748b;">Generated by CivicSafe Road DNA Portal</span>
      <button class="btn no-print" onclick="window.print()">Print / Save as PDF</button>
    </div>
  </div>
</body>
</html>`;
}

function downloadCitizenReportHtml(reportObj = {}, opts = {}) {
  const d = extractCitizenReportViewData(reportObj, opts);
  const html = buildCitizenShareableReportHtml(reportObj, opts);
  const safeRef = d.refDisplay.replace(/[^a-zA-Z0-9_-]+/g, '_').replace(/^_+|_+$/g, '') || 'Report';
  const dateStamp = new Date().toISOString().slice(0, 10);
  const filename = `CivicSafe_Report_${safeRef}_${dateStamp}.html`;
  triggerBrowserBlobDownload(new Blob([html], { type: 'text/html;charset=utf-8' }), filename);
  return { success: true, filename };
}

async function downloadCitizenReportSummary(reportObj = {}, opts = {}) {
  return await downloadCitizenReportPdf(reportObj, opts);
}

function openCitizenReportSummaryModal(reportObj = {}, opts = {}) {
  const d = extractCitizenReportViewData(reportObj, opts);
  const esc = (v) => String(v || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  window.__civicModalActivePayload = { report: reportObj, opts };

  const prev = document.getElementById('civic-report-summary-modal');
  if (prev) prev.remove();

  const sevCls = (d.severityRaw === 'CRITICAL' || d.severityRaw === 'HIGH')
    ? 'bg-rose-100 text-rose-800 border-rose-200'
    : (d.severityRaw === 'LOW'
      ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
      : 'bg-amber-100 text-amber-800 border-amber-200');

  const modal = document.createElement('div');
  modal.id = 'civic-report-summary-modal';
  modal.className = 'fixed inset-0 z-[9999] bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5';
  modal.innerHTML = `
    <div class="bg-white w-full max-w-3xl max-h-[90vh] rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
      <div class="bg-gradient-to-r from-slate-900 via-blue-950 to-emerald-900 text-white px-5 py-4 flex items-start justify-between gap-3 shrink-0">
        <div class="min-w-0">
          <p class="text-[11px] font-bold uppercase tracking-wider text-emerald-300">Report Summary Preview</p>
          <h2 class="text-lg font-bold text-white leading-snug mt-0.5">${esc(d.problemTitle)}</h2>
          <p class="text-xs text-slate-200 mt-0.5">Ref: <span class="font-mono font-bold">${esc(d.refDisplay)}</span> &bull; ${esc(d.dateDisplay)}</p>
        </div>
        <button type="button" id="civic-modal-close-x" class="shrink-0 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer" aria-label="Close">
          <span class="material-symbols-outlined text-[18px]">close</span>
        </button>
      </div>
      <div class="p-5 overflow-y-auto space-y-4 bg-slate-50/80 flex-1">
        <div class="bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-emerald-900 flex items-center gap-2">
          <span class="material-symbols-outlined text-[18px] text-emerald-600 shrink-0">verified_user</span>
          <span>Review all details below, then download as an attractive PDF or HTML card to share with private companies, institutions, or contacts.</span>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div class="bg-white border border-slate-200 rounded-xl p-3">
            <p class="text-[10px] font-bold uppercase tracking-wider text-slate-500">Priority Level</p>
            <span class="inline-block mt-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${sevCls}">${esc(d.severityRaw)}</span>
          </div>
          <div class="bg-white border border-slate-200 rounded-xl p-3">
            <p class="text-[10px] font-bold uppercase tracking-wider text-slate-500">Road Condition</p>
            <p class="text-sm font-bold text-slate-900 mt-1">${d.metrics ? esc(`${d.metrics.scoreVal}/100 (${d.metrics.conditionLabel})`) : 'Assessed'}</p>
          </div>
          <div class="bg-white border border-slate-200 rounded-xl p-3">
            <p class="text-[10px] font-bold uppercase tracking-wider text-slate-500">Traffic Risk</p>
            <p class="text-sm font-bold text-slate-900 mt-1">${d.metrics ? esc(`${d.metrics.trafficRisk} Risk`) : 'Moderate'}</p>
          </div>
          <div class="bg-white border border-slate-200 rounded-xl p-3">
            <p class="text-[10px] font-bold uppercase tracking-wider text-slate-500">Est. Fix Time</p>
            <p class="text-sm font-bold text-emerald-700 mt-1">${d.metrics ? esc(d.metrics.pdrLabel) : '24 - 48 hrs'}</p>
          </div>
        </div>

        <div class="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5">
          <p class="text-xs font-bold uppercase tracking-wider text-blue-700">1. Problem &amp; Simple Description</p>
          <p class="text-sm text-slate-800 leading-relaxed">${esc(d.cleanDesc)}</p>
        </div>

        <div class="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
          <p class="text-xs font-bold uppercase tracking-wider text-emerald-700">2. Exact Place &amp; Location</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700">
            <p><strong class="text-slate-900">City / Town:</strong> ${esc(d.cityName)}</p>
            <p><strong class="text-slate-900">Nearest Landmark:</strong> ${esc(d.landmarkText)}</p>
            <p class="sm:col-span-2"><strong class="text-slate-900">Area / Address:</strong> ${esc(d.addressText)}</p>
            <p><strong class="text-slate-900">GPS Coordinates:</strong> <span class="font-mono">${esc(d.gpsText)}</span></p>
          </div>
          ${d.mapsLink ? `<a href="${esc(d.mapsLink)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 text-xs font-bold transition-colors"><span class="material-symbols-outlined text-[15px]">map</span><span>Open Exact Pin on Google Maps</span></a>` : ''}
        </div>

        <div class="bg-white border border-slate-200 rounded-xl p-4 space-y-2">
          <p class="text-xs font-bold uppercase tracking-wider text-amber-700">3. Site &amp; Traffic Conditions</p>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <div class="bg-slate-50 border border-slate-200 rounded-lg p-2.5"><p class="text-[10px] font-bold text-slate-500 uppercase">How Long Active</p><p class="font-semibold text-slate-900 mt-0.5">${esc(d.triage.issueDuration || 'Not specified')}</p></div>
            <div class="bg-slate-50 border border-slate-200 rounded-lg p-2.5"><p class="text-[10px] font-bold text-slate-500 uppercase">Traffic Impact</p><p class="font-semibold text-slate-900 mt-0.5">${esc(d.triage.trafficImpact || 'Not specified')}</p></div>
            <div class="bg-slate-50 border border-slate-200 rounded-lg p-2.5"><p class="text-[10px] font-bold text-slate-500 uppercase">Road / Place Type</p><p class="font-semibold text-slate-900 mt-0.5">${esc(d.triage.roadType || 'Not specified')}</p></div>
          </div>
        </div>

        <div class="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5">
          <p class="text-xs font-bold uppercase tracking-wider text-violet-700">4. Photo &amp; Voice Evidence</p>
          <p class="text-xs text-slate-700"><strong class="text-slate-900">Voice Note:</strong> ${esc(d.voiceNoteText)}</p>
          ${d.photoUrl
            ? `<img src="${esc(d.photoUrl)}" alt="Attached evidence photo" class="w-full max-h-56 object-cover rounded-xl border border-slate-200" />`
            : `<p class="text-xs text-slate-500">${esc(d.photoNote)}</p>`}
        </div>

        <div class="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5 text-xs text-slate-700">
          <p class="text-xs font-bold uppercase tracking-wider text-slate-700">5. Reporter &amp; Reference Status</p>
          <p><strong class="text-slate-900">Reported By:</strong> ${esc(d.reporterLine)}</p>
          <p><strong class="text-slate-900">Current Status:</strong> ${esc(d.statusText)}</p>
          <p><strong class="text-slate-900">Local Office Reference:</strong> ${esc(d.statusSummary.authorityName || 'General Road Safety Team')} (${esc(d.statusSummary.departmentName || 'Road Maintenance')})</p>
        </div>
      </div>
      <div class="px-5 py-3.5 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
        <button type="button" id="civic-modal-copy-btn" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer transition-colors">
          <span class="material-symbols-outlined text-[15px]">content_copy</span>
          <span>Copy Text</span>
        </button>
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" id="civic-modal-html-btn" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-800 text-xs font-bold cursor-pointer transition-colors">
            <span class="material-symbols-outlined text-[15px]">web</span>
            <span>Download Web Card (.html)</span>
          </button>
          <button type="button" id="civic-modal-pdf-btn" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs cursor-pointer transition-colors">
            <span class="material-symbols-outlined text-[15px]">picture_as_pdf</span>
            <span>Download PDF</span>
          </button>
          <button type="button" id="civic-modal-close-btn" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer">
            <span>Close</span>
          </button>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  const closeFn = () => modal.remove();
  modal.addEventListener('click', (e) => { if (e.target === modal) closeFn(); });
  modal.querySelector('#civic-modal-close-x')?.addEventListener('click', closeFn);
  modal.querySelector('#civic-modal-close-btn')?.addEventListener('click', closeFn);
  modal.querySelector('#civic-modal-pdf-btn')?.addEventListener('click', async function() {
    const orig = this.innerHTML;
    this.disabled = true;
    this.innerHTML = '<span class="material-symbols-outlined text-[15px]">hourglass_top</span><span>Creating PDF...</span>';
    await downloadCitizenReportPdf(reportObj, opts);
    this.disabled = false;
    this.innerHTML = '<span class="material-symbols-outlined text-[15px]">check_circle</span><span>PDF Downloaded!</span>';
    setTimeout(() => { this.innerHTML = orig; }, 2200);
  });
  modal.querySelector('#civic-modal-html-btn')?.addEventListener('click', function() {
    const orig = this.innerHTML;
    downloadCitizenReportHtml(reportObj, opts);
    this.innerHTML = '<span class="material-symbols-outlined text-[15px]">check_circle</span><span>HTML Downloaded!</span>';
    setTimeout(() => { this.innerHTML = orig; }, 2200);
  });
  modal.querySelector('#civic-modal-copy-btn')?.addEventListener('click', async function() {
    const orig = this.innerHTML;
    await copyCitizenReportSummary(reportObj, opts);
    this.innerHTML = '<span class="material-symbols-outlined text-[15px]">check</span><span>Copied!</span>';
    setTimeout(() => { this.innerHTML = orig; }, 2200);
  });
}

async function copyCitizenReportSummary(reportObj = {}, opts = {}) {
  const text = buildCitizenShareableReportText(reportObj, opts);
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return { success: true, text };
    }
  } catch {}
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    return { success: true, text };
  } catch {
    return { success: false, text };
  }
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
  submitUserAdditionalInfo,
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
  setUserBlocked,
  readBlockedUsersList,
  isAccountBlockedLocal,
  syncBlockedUsersFromCloud,
  checkIfUserBlocked,
  blockUserAccount,
  unblockUserAccount,
  buildReportAdminShareLink,
  importReportSyncPacket,
  syncSingleReportReviewFromCloud,
  retryReportCloudSync,
  doesReportBelongToUser,
  getUserScopedReports,
  extractSiteTriage,
  extractVoiceNote,
  normalizeReportForActiveLanguage,
  sanitizeStringSingleLanguage,
  getInvolvedAuthoritiesDirectory,
  saveCustomAuthorityEntry,
  getAuthorityPeerNotes,
  sendAuthorityPeerNote,
  buildCitizenShareableReportText,
  buildCitizenShareableReportHtml,
  downloadCitizenReportPdf,
  downloadCitizenReportHtml,
  downloadCitizenReportSummary,
  copyCitizenReportSummary,
  openCitizenReportSummaryModal,
  findRelatedRoadReports,
  recordCitizenProblemCorroboration,
  renderCivicQrToCanvas
};

async function resolveCitizenReportByRef(refToken) {
  const key = String(refToken || '').trim();
  const map = window.__civicCitizenReportMap || {};
  let rec = map[key] || null;
  if (!rec && typeof readLocalReports === 'function') {
    rec = readLocalReports().find(r =>
      String(r.report_ref || r.id || '').toUpperCase() === key.toUpperCase()
    ) || null;
  }
  if (!rec && key && typeof getReportById === 'function') {
    try { rec = await getReportById(key); } catch {}
  }
  return rec || { report_ref: key || 'REPORT', id: key || 'REPORT' };
}

window.civicViewUserReportSummary = async (refToken) => {
  try {
    const prof = typeof getUserProfile === 'function' ? await getUserProfile() : null;
    if (prof && prof.role && prof.role !== 'citizen') return;
    const rec = await resolveCitizenReportByRef(refToken);
    openCitizenReportSummaryModal(rec);
  } catch (err) {
    console.warn('View summary failed:', err);
  }
};

window.civicDownloadUserReportSummary = async (refToken, btnEl) => {
  try {
    const prof = typeof getUserProfile === 'function' ? await getUserProfile() : null;
    if (prof && prof.role && prof.role !== 'citizen') return;
    const orig = btnEl ? btnEl.innerHTML : '';
    if (btnEl) {
      btnEl.disabled = true;
      btnEl.innerHTML = '<span class="material-symbols-outlined text-[14px]">hourglass_top</span><span>Creating PDF...</span>';
    }
    const rec = await resolveCitizenReportByRef(refToken);
    await downloadCitizenReportPdf(rec);
    if (btnEl) {
      btnEl.disabled = false;
      btnEl.innerHTML = '<span class="material-symbols-outlined text-[14px]">check_circle</span><span>PDF Downloaded!</span>';
      setTimeout(() => { btnEl.innerHTML = orig; }, 2200);
    }
  } catch (err) {
    console.warn('Download summary failed:', err);
    if (btnEl) btnEl.disabled = false;
  }
};

window.civicCopyUserReportSummary = async (refToken, btnEl) => {
  try {
    const prof = typeof getUserProfile === 'function' ? await getUserProfile() : null;
    if (prof && prof.role && prof.role !== 'citizen') return;
    const rec = await resolveCitizenReportByRef(refToken);
    await copyCitizenReportSummary(rec);
    if (btnEl) {
      const orig = btnEl.innerHTML;
      btnEl.innerHTML = '<span class="material-symbols-outlined text-[14px]">check</span><span>Copied!</span>';
      setTimeout(() => { btnEl.innerHTML = orig; }, 2200);
    }
  } catch (err) {
    console.warn('Copy summary failed:', err);
  }
};

let __civicQrLibPromise = null;
function ensureCivicQrLibLoaded() {
  if (typeof window.qrcode === 'function') return Promise.resolve(true);
  if (__civicQrLibPromise) return __civicQrLibPromise;
  __civicQrLibPromise = new Promise((resolve) => {
    try {
      const s = document.createElement('script');
      s.src = 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.min.js';
      s.async = true;
      s.onload = () => resolve(typeof window.qrcode === 'function');
      s.onerror = () => resolve(false);
      document.head.appendChild(s);
    } catch {
      resolve(false);
    }
  });
  return __civicQrLibPromise;
}

async function renderCivicQrToCanvas(canvasEl, payloadText, sizePx = 180) {
  if (!canvasEl) return false;
  const text = String(payloadText || 'https://gowtham18-2007.github.io/CivicSafe-ROAD-DNA/').trim();
  const ok = await ensureCivicQrLibLoaded();
  const px = Math.max(40, Number(sizePx) || 180);
  canvasEl.width = px;
  canvasEl.height = px;
  const ctx = canvasEl.getContext('2d');
  if (!ctx) return false;
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, px, px);

  if (ok && typeof window.qrcode === 'function') {
    try {
      const qr = window.qrcode(0, 'M');
      qr.addData(text);
      qr.make();
      const count = qr.getModuleCount();
      const quiet = 2;
      const total = count + quiet * 2;
      const cell = px / total;
      ctx.fillStyle = '#0F172A';
      for (let r = 0; r < count; r++) {
        for (let c = 0; c < count; c++) {
          if (qr.isDark(r, c)) {
            const x = Math.floor((c + quiet) * cell);
            const y = Math.floor((r + quiet) * cell);
            const w = Math.ceil((c + quiet + 1) * cell) - x;
            const h = Math.ceil((r + quiet + 1) * cell) - y;
            ctx.fillRect(x, y, w, h);
          }
        }
      }
      return true;
    } catch {}
  }
  return false;
}

function getCleanPersonDisplayName(profile) {
  if (!profile || typeof profile !== 'object') return 'Civic Member';
  if (typeof window.formatCivicDisplayName === 'function') {
    return window.formatCivicDisplayName(profile.full_name, profile.email, profile.phone);
  }
  const raw = String(profile.full_name || '').trim();
  return (raw && !raw.includes('@')) ? raw : 'Civic Member';
}

function computeCitizenCodeFromProfile(profile) {
  const rawId = String((profile && (profile.id || profile.email || profile.phone)) || '00000');
  let hash = 0;
  for (let i = 0; i < rawId.length; i++) hash = ((hash << 5) - hash + rawId.charCodeAt(i)) | 0;
  return 'CIV-' + String(Math.abs(hash) % 90000 + 10000);
}

function buildProfileQrPayload(profile) {
  const cleanName = getCleanPersonDisplayName(profile);
  const code = computeCitizenCodeFromProfile(profile);
  const ward = String((profile && profile.ward) || 'Ward 24, East Zone').trim();
  const base = (window.location.protocol && window.location.protocol.startsWith('http'))
    ? new URL('profile.html', window.location.href).href.split('?')[0]
    : 'https://gowtham18-2007.github.io/CivicSafe-ROAD-DNA/profile.html';
  const url = `${base}?citizen=${encodeURIComponent(code)}&name=${encodeURIComponent(cleanName)}&ward=${encodeURIComponent(ward)}`;
  return { cleanName, code, ward, url };
}

function openCivicQrModal(opts = {}) {
  const esc = (v) => String(v || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const prev = document.getElementById('civic-qr-viewer-modal');
  if (prev) prev.remove();

  const rowsHtml = (Array.isArray(opts.rows) ? opts.rows : []).map(([k, v]) => `
    <div class="flex items-center justify-between gap-3 py-1.5 text-xs border-b border-slate-100 last:border-b-0">
      <span class="text-slate-500 font-semibold">${esc(k)}</span>
      <span class="text-slate-900 font-bold text-right truncate max-w-[65%]">${esc(v)}</span>
    </div>
  `).join('');

  const modal = document.createElement('div');
  modal.id = 'civic-qr-viewer-modal';
  modal.className = 'fixed inset-0 z-[9999] bg-slate-900/65 backdrop-blur-xs flex items-center justify-center p-4';
  modal.innerHTML = `
    <div class="bg-white w-full max-w-sm rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col">
      <div class="bg-gradient-to-r from-slate-900 via-blue-950 to-emerald-900 text-white px-5 py-4 flex items-center justify-between gap-3">
        <div class="min-w-0">
          <p class="text-[10px] font-bold uppercase tracking-wider text-emerald-300">${esc(opts.badgeText || 'Scannable QR Code')}</p>
          <h3 class="text-base font-bold text-white truncate mt-0.5">${esc(opts.title || 'CivicSafe QR')}</h3>
          ${opts.subtitle ? `<p class="text-[11px] text-slate-200 truncate">${esc(opts.subtitle)}</p>` : ''}
        </div>
        <button type="button" id="civic-qr-close-x" class="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer shrink-0">
          <span class="material-symbols-outlined text-[18px]">close</span>
        </button>
      </div>
      <div class="p-5 flex flex-col items-center gap-4 bg-slate-50/70">
        <div class="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm">
          <canvas id="civic-qr-modal-canvas" width="220" height="220" class="w-52 h-52 rounded-lg"></canvas>
        </div>
        <div class="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5">
          ${rowsHtml}
        </div>
      </div>
      <div class="px-5 py-3.5 bg-white border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <button type="button" id="civic-qr-copy-btn" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer">
          <span class="material-symbols-outlined text-[15px]">content_copy</span>
          <span>Copy Link</span>
        </button>
        <div class="flex items-center gap-2">
          <button type="button" id="civic-qr-download-btn" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-xs cursor-pointer">
            <span class="material-symbols-outlined text-[15px]">download</span>
            <span>Download QR</span>
          </button>
          <button type="button" id="civic-qr-close-btn" class="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold cursor-pointer">Close</button>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  const canvas = modal.querySelector('#civic-qr-modal-canvas');
  renderCivicQrToCanvas(canvas, opts.payloadUrl, 220);

  const closeFn = () => modal.remove();
  modal.addEventListener('click', (e) => { if (e.target === modal) closeFn(); });
  modal.querySelector('#civic-qr-close-x')?.addEventListener('click', closeFn);
  modal.querySelector('#civic-qr-close-btn')?.addEventListener('click', closeFn);
  modal.querySelector('#civic-qr-copy-btn')?.addEventListener('click', async function() {
    try { await navigator.clipboard.writeText(opts.payloadUrl || ''); } catch {}
    const orig = this.innerHTML;
    this.innerHTML = '<span class="material-symbols-outlined text-[15px]">check</span><span>Copied!</span>';
    setTimeout(() => { this.innerHTML = orig; }, 2000);
  });
  modal.querySelector('#civic-qr-download-btn')?.addEventListener('click', () => {
    if (!canvas) return;
    const pngUrl = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = pngUrl;
    a.download = opts.downloadFilename || 'CivicSafe_QR.png';
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { try { document.body.removeChild(a); } catch {} }, 800);
  });
}

window.civicOpenProfileQrModal = async () => {
  const prof = typeof getUserProfile === 'function' ? await getUserProfile() : null;
  const info = buildProfileQrPayload(prof || {});
  openCivicQrModal({
    badgeText: 'Citizen Verification Pass',
    title: info.cleanName,
    subtitle: `Citizen ID #${info.code}`,
    payloadUrl: info.url,
    rows: [
      ['Name', info.cleanName],
      ['Citizen ID', `#${info.code}`],
      ['Neighbourhood', info.ward],
      ['Status', 'Verified Resident']
    ],
    downloadFilename: `CivicSafe_Profile_${info.code}.png`
  });
};

window.civicOpenRoadDnaQrModal = () => {
  const info = window.__activeRoadDnaQrPayload || {};
  const repRef = info.repRef || window.__activeRoadDnaReportRef || 'ROAD-DNA';
  const base = (window.location.protocol && window.location.protocol.startsWith('http'))
    ? new URL('road-dna.html', window.location.href).href.split('?')[0]
    : 'https://gowtham18-2007.github.io/CivicSafe-ROAD-DNA/road-dna.html';
  const url = info.url || `${base}?ref=${encodeURIComponent(repRef)}`;
  openCivicQrModal({
    badgeText: 'Road DNA Verification QR',
    title: `Report #${repRef}`,
    subtitle: info.location || 'Verified Road Record',
    payloadUrl: url,
    rows: [
      ['Report Reference', repRef],
      ['DNA Hash', info.hash || '—'],
      ['Location', info.location || '—'],
      ['Road Health Score', info.score !== undefined ? `${info.score} / 100` : '—']
    ],
    downloadFilename: `CivicSafe_RoadDNA_${repRef.replace(/[^a-zA-Z0-9_-]/g, '_')}.png`
  });
};

// Auto-hydrate pages from live Supabase data & active logged-in user on load
window.addEventListener('DOMContentLoaded', async () => {
  const path = (window.location.pathname || '').toLowerCase();

  try {
    // 0. Hydrate logged-in user name & persona across all pages (clean Name only, never email ID)
    const activeProfile = typeof getUserProfile === 'function' ? await getUserProfile() : null;
    if (activeProfile) {
      const displayName = getCleanPersonDisplayName(activeProfile);
      const firstName = displayName.split(/\s+/)[0] || displayName;
      const roleLabel = activeProfile.role === 'authority'
        ? 'Authority'
        : (activeProfile.role === 'admin' ? 'Admin' : 'Citizen');

      // Update sidebar Active Persona badge
      document.querySelectorAll('#civic-nav-panel span.text-blue-600.font-bold').forEach(el => {
        if (el.textContent && (el.textContent.includes('Citizen (') || el.textContent.includes('Authority ('))) {
          el.textContent = `${roleLabel} (${firstName})`;
        }
      });

      // Update Home page greeting & live Profile QR
      if (path.endsWith('home.html')) {
        const h1 = document.getElementById('home-welcome-heading') || document.querySelector('main h1');
        if (h1 && (h1.id === 'home-welcome-heading' || h1.textContent.includes('Welcome back'))) {
          h1.textContent = `Welcome back, ${displayName}!`;
        }
        const homeQrCanvas = document.getElementById('home-profile-qr-canvas');
        if (homeQrCanvas) {
          const qrInfo = buildProfileQrPayload(activeProfile);
          renderCivicQrToCanvas(homeQrCanvas, qrInfo.url, 44);
        }
      }
    }

    // 0b. Citizen Topbar Notification Option (Pending / Active Reports -> My Reports -> Road DNA / AI Analysis if verified)
    const isCitizenModulePage = !path.endsWith('login.html') && !path.endsWith('index.html') && !path.endsWith('admin.html') && !path.endsWith('authority.html') && !path.endsWith('maintenance.html');
    const isCitizenBellUser = !activeProfile || activeProfile.role === 'citizen';
    if (isCitizenModulePage && isCitizenBellUser) {
      const renderUserNotifBell = async (preloadedList) => {
        const topbar = document.getElementById('civic-topbar');
        if (!topbar) return;
        const profBtn = topbar.querySelector('button[onclick*="profile.html"]');
        if (!profBtn || !profBtn.parentElement) return;

        let wrapper = document.getElementById('user-notif-bell-wrapper');
        if (!wrapper) {
          wrapper = document.createElement('div');
          wrapper.id = 'user-notif-bell-wrapper';
          wrapper.className = 'relative shrink-0';
          wrapper.innerHTML = `
            <button type="button" id="user-header-notif-bell" title="My Pending Reports — Check Status & Re-Analyze Verified Reports"
                    class="relative w-9 h-9 rounded-full bg-slate-100 hover:bg-blue-50 border border-slate-200 flex items-center justify-center text-slate-700 hover:text-blue-700 cursor-pointer transition-colors">
              <span class="material-symbols-outlined text-[20px]">notifications</span>
              <span id="user-bell-count-badge" class="hidden absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-blue-600 text-white text-[10px] font-extrabold flex items-center justify-center shadow-sm">0</span>
            </button>
            <div id="user-notif-dropdown" class="hidden absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden z-[9999]">
              <div class="bg-slate-900 text-white px-4 py-3 flex items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  <span class="material-symbols-outlined text-blue-400 text-[18px]">notifications_active</span>
                  <span class="text-xs font-bold">My Active Reports</span>
                </div>
                <a href="my-reports.html" class="text-[11px] font-semibold text-blue-300 hover:text-white">Open My Reports</a>
              </div>
              <div class="px-3.5 py-2 bg-slate-50 border-b border-slate-100 text-[10px] text-slate-500">
                Select a pending report to view in My Reports. Verified reports can be re-checked in Road DNA &amp; AI Analysis.
              </div>
              <div id="user-notif-dropdown-list" class="max-h-80 overflow-y-auto divide-y divide-slate-100">
                <div class="p-4 text-xs text-slate-400 text-center">Loading reports...</div>
              </div>
            </div>
          `;
          profBtn.parentElement.insertBefore(wrapper, profBtn);

          const bellBtn = document.getElementById('user-header-notif-bell');
          const dropdown = document.getElementById('user-notif-dropdown');
          if (bellBtn && dropdown) {
            bellBtn.addEventListener('click', (e) => {
              e.stopPropagation();
              const willOpen = dropdown.classList.contains('hidden');
              dropdown.classList.toggle('hidden');
              if (willOpen) renderUserNotifBell();
            });
            document.addEventListener('click', (e) => {
              if (!wrapper.contains(e.target)) {
                dropdown.classList.add('hidden');
              }
            });
          }
        }

        const listEl = document.getElementById('user-notif-dropdown-list');
        const badgeEl = document.getElementById('user-bell-count-badge');
        if (!listEl) return;

        let scoped = Array.isArray(preloadedList) ? preloadedList : null;
        if (!scoped) {
          const sess = typeof getSession === 'function' ? await getSession() : null;
          scoped = await getUserScopedReports(activeProfile, sess);
        }

        // Exclude rejected reports AND completed/solved reports (verified & resolved by admin + authority)
        const eligible = (scoped || []).filter(r => {
          const rev = getReportReviewState(r.report_ref || r.id, r.status, r);
          const st = String(r.status || '').toLowerCase();
          const authSt = String(rev.authorityStatus || '').toLowerCase();
          const isRejected = rev.adminStatus === 'rejected' || st === 'rejected';
          const isCompleted = Boolean(rev.problemSolved) ||
            ['repaired', 'reinspected', 'closed'].includes(st) ||
            ['repaired', 'reinspected', 'closed'].includes(authSt);
          return !isRejected && !isCompleted;
        });

        if (badgeEl) {
          if (eligible.length > 0) {
            badgeEl.textContent = String(eligible.length);
            badgeEl.classList.remove('hidden');
          } else {
            badgeEl.classList.add('hidden');
          }
        }

        if (eligible.length === 0) {
          listEl.innerHTML = `<div class="p-4 text-xs text-slate-500 text-center leading-relaxed">No pending reports available. Completed and rejected reports are not shown here.</div>`;
          return;
        }

        const esc = (v) => String(v || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        listEl.innerHTML = eligible.map(r => {
          const refToken = r.report_ref || r.id || '';
          const rev = getReportReviewState(refToken, r.status, r);
          const isVerified = rev.adminStatus === 'approved';
          const isNeedsInfo = rev.adminStatus === 'needs_info';
          const statusChip = isVerified
            ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">Verified &bull; Re-Check Ready</span>`
            : (isNeedsInfo
              ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-violet-100 text-violet-800 border border-violet-200">Info Requested</span>`
              : `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200">Pending Verification</span>`);
          const targetUrl = `my-reports.html?ref=${encodeURIComponent(refToken)}`;
          return `
            <a href="${targetUrl}" class="block px-4 py-3 hover:bg-blue-50/70 transition-colors cursor-pointer">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-bold text-slate-900 truncate">${esc(r.category || 'Road Issue')}</span>
                ${statusChip}
              </div>
              <p class="text-[11px] text-slate-600 truncate mt-0.5">${esc(r.address || r.city_name || 'Location attached')}</p>
              <div class="flex items-center justify-between gap-2 mt-1 text-[10px] text-slate-400">
                <span class="font-mono font-semibold text-slate-500">${esc(refToken)}</span>
                <span>${new Date(r.created_at || Date.now()).toLocaleDateString()}</span>
              </div>
            </a>
          `;
        }).join('');
      };

      renderUserNotifBell();
      document.addEventListener('civic:my-reports-updated', () => renderUserNotifBell());
    }

    // 1. Road DNA page: hydrate dynamically from ONLY the logged-in user's reports (staff see queue)
    if (path.endsWith('road-dna.html')) {
      const session = typeof getSession === 'function' ? await getSession() : null;
      const isCitizenUser = !activeProfile || activeProfile.role === 'citizen';
      const allReal = isCitizenUser
        ? await getUserScopedReports(activeProfile, session)
        : await getModerationQueueReports();

      const emptyBanner = document.getElementById('road-dna-empty-banner');
      const pendingBanner = document.getElementById('road-dna-pending-admin-banner');
      const recordSections = document.getElementById('road-dna-record-sections');
      const selectorWrap = document.getElementById('road-dna-report-selector-wrap');
      const selectorEl = document.getElementById('road-dna-report-selector');

      const renderRoadDnaRecord = (targetRep) => {
        if (!targetRep) return;
        const repRef = targetRep.report_ref || targetRep.id;
        window.__activeRoadDnaReportRef = repRef;
        const cityLabel = targetRep.city_name || 'Verified City';
        const rev = getReportReviewState(repRef, targetRep.status, targetRep);
        const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };

        if (isCitizenUser && rev.adminStatus !== 'approved') {
          const isRejected = rev.adminStatus === 'rejected';
          const isNeedsInfo = !isRejected && rev.adminStatus === 'needs_info';
          if (recordSections) recordSections.classList.add('hidden');
          if (pendingBanner) pendingBanner.classList.remove('hidden');
          setTxt('road-dna-ref', repRef);
          setTxt('road-dna-header-time', new Date(targetRep.created_at || Date.now()).toLocaleString());
          setTxt('road-dna-status-text', isRejected ? 'Rejected by Admin' : (isNeedsInfo ? (rev.userRepliedForReview ? 'Additional Info Sent — Re-Verifying' : 'More Info Requested by Admin') : 'Pending Admin Review'));
          const statusPill = document.getElementById('road-dna-status-pill');
          if (statusPill) {
            statusPill.className = isRejected
              ? 'flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label-sm text-label-sm bg-rose-100 text-rose-800'
              : (isNeedsInfo
                ? 'flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label-sm text-label-sm bg-violet-100 text-violet-800'
                : 'flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label-sm text-label-sm bg-amber-100 text-amber-800');
          }
          setTxt('road-dna-pending-title', isRejected
            ? `Report #${repRef} Rejected by Admin — Scores Not Generated`
            : (isNeedsInfo
              ? `Report #${repRef} Held by Admin — Additional Info ${rev.userRepliedForReview ? 'Submitted for Re-Verification' : 'Requested'}`
              : `Report #${repRef} — Under Administrative Verification`));
          setTxt('road-dna-pending-desc', isRejected
            ? `Admin rejected this submission ("${rev.adminThought || 'Flagged invalid'}"), so Road Health Score, Road DNA, and AI predictions were not generated.`
            : (isNeedsInfo
              ? `Admin asked for more details ("${rev.adminInfoRequest || rev.adminThought || 'Please share more info'}"). Open My Reports to respond so Admin can re-verify and accept. Road Score, AI Diagnosis, and Authority dispatch remain locked until Admin accepts.`
              : `Your submission (${targetRep.category || 'Road Issue'} at ${targetRep.address || cityLabel}) is currently being verified by an administrator. Once approved, it will be formally transferred to the designated municipal road authority, and your Road Health Score, AI Diagnosis, and Predicted Resolution Time (PDR) will be generated automatically.`));
          return;
        }

        if (pendingBanner) pendingBanner.classList.add('hidden');
        if (recordSections) recordSections.classList.remove('hidden');

        const sum = getUserReportStatusSummary(targetRep);
        const metrics = computeRealisticReportMetrics(targetRep, allReal);
        const scoreVal = metrics.scoreVal;
        const dnaHash = `DNA-${String(repRef).toUpperCase()}-${String(cityLabel).toUpperCase().replace(/[^A-Z0-9]/g, '')}`;
        const statusShort = sum.problemSolved ? 'Problem Solved' : (sum.authorityVerified ? 'Authority Verified' : (sum.sentToAuthority ? 'Sent to Authority' : 'Pending Admin'));

        setTxt('road-dna-status-text', statusShort);
        const statusPill = document.getElementById('road-dna-status-pill');
        if (statusPill) {
          const pillTone = sum.problemSolved ? 'bg-emerald-100 text-emerald-800' : (sum.authorityVerified ? 'bg-blue-100 text-blue-800' : (sum.sentToAuthority ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-700'));
          statusPill.className = `flex items-center gap-1.5 px-2.5 py-1 rounded-full font-label-sm text-label-sm ${pillTone}`;
        }
        setTxt('road-dna-ref', repRef);
        const createdDt = new Date(targetRep.created_at || Date.now());
        const dateOnlyStr = isNaN(createdDt.getTime()) ? '—' : createdDt.toLocaleDateString([], { day: '2-digit', month: 'short', year: 'numeric' });
        const timeOnlyStr = isNaN(createdDt.getTime()) ? '—' : createdDt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        setTxt('road-dna-header-time', `${dateOnlyStr} • ${timeOnlyStr}`);
        setTxt('road-dna-id', repRef);
        setTxt('road-dna-location', targetRep.address || cityLabel);
        setTxt('road-dna-date', dateOnlyStr);
        setTxt('road-dna-time', timeOnlyStr);
        setTxt('road-dna-current-status', statusShort);
        setTxt('road-dna-routed-auth', targetRep.routed_authority || rev.assignedAuthority || `${cityLabel} Traffic Police`);
        setTxt('road-dna-jurisdiction', `City: ${cityLabel}`);
        setTxt('road-dna-hash', dnaHash);
        const qrBase = (window.location.protocol && window.location.protocol.startsWith('http'))
          ? new URL('road-dna.html', window.location.href).href.split('?')[0]
          : 'https://gowtham18-2007.github.io/CivicSafe-ROAD-DNA/road-dna.html';
        const qrUrl = `${qrBase}?ref=${encodeURIComponent(repRef)}`;
        window.__activeRoadDnaQrPayload = {
          repRef,
          hash: dnaHash,
          location: targetRep.address || cityLabel,
          score: scoreVal,
          url: qrUrl
        };
        const rdQrCanvas = document.getElementById('road-dna-qr-canvas');
        if (rdQrCanvas) renderCivicQrToCanvas(rdQrCanvas, qrUrl, 44);
        setTxt('road-dna-ref-loc', repRef);
        setTxt('road-dna-city-only', cityLabel);
        const probEl = document.getElementById('road-dna-problem');
        if (probEl) {
          const escP = (v) => String(v || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
          const items = (metrics.problems && metrics.problems.length)
            ? metrics.problems
            : String(targetRep.category || 'Road Issue').split(',').map(s => s.trim()).filter(Boolean);
          probEl.innerHTML = items.map(p =>
            `<div class="flex items-center gap-2 bg-slate-50 border border-slate-200/80 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-900"><span class="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0"></span><span>${escP(p)}</span></div>`
          ).join('');
        }
        setTxt('road-dna-conf', `${metrics.confidencePct}% (${metrics.problemCount} issue${metrics.problemCount > 1 ? 's' : ''})`);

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
        setTxt('road-dna-auth-desc', `${sum.authorityName} (${sum.departmentName}) — ${sum.authorityLabel}`);

        setTxt('road-dna-dispatch-ref', `Ticket #${repRef} • ${targetRep.category || 'Road Issue'}`);
        setTxt('road-dna-dispatch-place', sum.placeLabel || cityLabel);
        setTxt('road-dna-dispatch-dept', sum.departmentName);
        setTxt('road-dna-dispatch-auth', sum.authorityName);
        setTxt('road-dna-dispatch-status', sum.authorityLabel);
        const dispatchNote = sum.review?.authorityNote
          ? `Latest Authority Message: "${sum.review.authorityNote}"`
          : (sum.sentToAuthority
              ? `Your report for ${sum.placeLabel} has been communicated to ${sum.authorityName} (${sum.departmentName}).`
              : `Mapped to ${sum.authorityName} (${sum.departmentName}) based on ${sum.placeLabel} — pending Admin approval to forward.`);
        setTxt('road-dna-dispatch-note', dispatchNote);
        const dispatchBadge = document.getElementById('road-dna-dispatch-badge');
        if (dispatchBadge) {
          dispatchBadge.textContent = sum.problemSolved ? 'Completed & Closed' : (sum.sentToAuthority ? 'Communicated to Authority' : 'Mapped (Awaiting Admin)');
          dispatchBadge.className = sum.problemSolved
            ? 'text-[11px] font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200'
            : (sum.sentToAuthority
                ? 'text-[11px] font-bold px-3 py-1 rounded-full bg-blue-100 text-blue-800 border border-blue-200'
                : 'text-[11px] font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-200');
        }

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

        setTxt('road-dna-pdr-value', metrics.pdrLabel || '36 – 48 Hours');
        setTxt('road-dna-pdr-target', metrics.pdrTargetText || 'Estimated duration set by AI & Authority');
        const pdrSrcEl = document.getElementById('road-dna-pdr-source');
        if (pdrSrcEl) {
          pdrSrcEl.textContent = metrics.pdrSource || 'AI Analysis Predicted PDR';
          pdrSrcEl.className = metrics.hasAuthorityPdr
            ? 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800 border border-indigo-200'
            : (sum.problemSolved
                ? 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200'
                : 'text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 border border-purple-200');
        }
        const pdrHintEl = document.getElementById('road-dna-pdr-hint');
        if (pdrHintEl) {
          pdrHintEl.textContent = sum.problemSolved
            ? 'Confirmed completed & resolved by Authority.'
            : (metrics.hasAuthorityPdr
                ? 'Authority provided this PDR window — you can check & confirm resolution after this duration without indefinite waiting.'
                : 'AI Analysis predicted this PDR from Road DNA score & severity. Authority can refine this timeline once acknowledged.');
        }

        // Formal AI Score Assessment Basis & Contributing Factors
        const basisSummaryPill = document.getElementById('road-dna-basis-summary-pill');
        const basisListEl = document.getElementById('road-dna-score-basis-list');
        const basisCalibEl = document.getElementById('road-dna-basis-calib');
        const sb = metrics.scoreBasis || {};
        if (basisSummaryPill) {
          basisSummaryPill.textContent = `Baseline ${sb.baseScore || 96} → Final Score ${scoreVal} / 100`;
        }
        if (basisCalibEl) {
          basisCalibEl.textContent = sb.clampedToMin18
            ? `Weighted sum (${Math.round(sb.rawPreClamp)}) bounded at minimum floor threshold (18 / 100)`
            : `Report signature calibration variance: -${sb.scoreOffset || 0} pts`;
        }
        if (basisListEl) {
          const escB = (v) => String(v || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
          const defectText = (sb.defectDetails && sb.defectDetails.length)
            ? sb.defectDetails.join(' • ')
            : `${targetRep.category || 'Road Issue'} (-${sb.defectPenaltyTotal || 0})`;
          const sevText = (sb.severityReasons && sb.severityReasons.length)
            ? sb.severityReasons.join(' • ')
            : 'No additional urgency keywords or severe site triage risk flags detected';
          const corrText = sb.sameCityCount > 1
            ? `${sb.sameCityCount} reported incidents recorded in ${sb.cityName} indicating recurring corridor stress`
            : `Single isolated incident currently recorded for ${sb.cityName}`;
          const confText = (sb.confReasons && sb.confReasons.length)
            ? sb.confReasons.join(' • ')
            : `Standard evidence telemetry (${metrics.confidencePct}%)`;

          const factorRow = (num, title, desc, badgeText, badgeToneClass) => `
            <div class="bg-white border border-slate-200 rounded-lg px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div class="space-y-0.5 min-w-0">
                <p class="text-xs font-bold text-slate-900">${escB(num)}. ${escB(title)}</p>
                <p class="text-xs text-slate-600 leading-relaxed">${escB(desc)}</p>
              </div>
              <span class="self-start sm:self-center shrink-0 text-[11px] font-bold px-3 py-1 rounded-md border ${badgeToneClass}">${escB(badgeText)}</span>
            </div>
          `;

          basisListEl.innerHTML = [
            factorRow(1, 'Pavement Defect Classification Impact', defectText, `-${sb.defectPenaltyTotal || 0} pts`, 'bg-rose-50 text-rose-800 border-rose-200'),
            factorRow(2, 'Urgency & Site Triage Severity Signals', sevText, sb.severityPenaltyTotal > 0 ? `-${sb.severityPenaltyTotal} pts` : '0 pts', sb.severityPenaltyTotal > 0 ? 'bg-amber-50 text-amber-800 border-amber-200' : 'bg-slate-50 text-slate-700 border-slate-200'),
            factorRow(3, 'Corridor & Regional Incident Frequency', corrText, sb.corridorPenalty > 0 ? `-${sb.corridorPenalty} pts` : '0 pts', sb.corridorPenalty > 0 ? 'bg-amber-50 text-amber-800 border-amber-200' : 'bg-slate-50 text-slate-700 border-slate-200'),
            factorRow(4, 'Authority Verification & Resolution Adjustment', sb.statusReason || 'Awaiting formal authority verification', sb.statusDelta > 0 ? `+${sb.statusDelta} pts` : '0 pts', sb.statusDelta > 0 ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-slate-50 text-slate-700 border-slate-200'),
            factorRow(5, 'AI Detection Confidence Telemetry Basis', confText, `${metrics.confidencePct}% Confidence`, 'bg-blue-50 text-blue-800 border-blue-200')
          ].join('');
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
        if (typeof syncRoadDnaSiteCheckBadge === 'function') {
          syncRoadDnaSiteCheckBadge();
        }

        // Related Location / Same-Problem Reports + Community Corroboration + Auto-Notify Admin & Authority
        (async () => {
          try {
            const escR = (v) => String(v || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            let remotePool = [];
            try { remotePool = session ? ((await getAllReports()) || []) : []; } catch {}
            const combinedPool = [...remotePool, ...allReal, ...readLocalReports()];
            const matches = findRelatedRoadReports(targetRep, combinedPool);
            if (matches.length > 0) {
              autoNotifyRelatedMatchForAdminAndAuthority(targetRep, matches);
            }

            const corMap = readCorroborationsMap();
            const corList = Array.isArray(corMap[repRef]) ? corMap[repRef] : [];
            const curActorKey = String(activeProfile?.email || activeProfile?.phone || activeProfile?.id || activeProfile?.full_name || 'citizen-user').trim().toLowerCase();
            const alreadyVerified = corList.some(x => String(x.actorKey || '').toLowerCase() === curActorKey);

            const relBadge = document.getElementById('road-dna-related-badge');
            const relNotifyNote = document.getElementById('road-dna-related-notify-note');
            const relListEl = document.getElementById('road-dna-related-list');
            const corCountBadge = document.getElementById('road-dna-corroboration-badge');
            const corBtn = document.getElementById('road-dna-corroborate-btn');

            const totalSignals = matches.length + corList.length;
            if (relBadge) {
              if (totalSignals >= 2) {
                relBadge.textContent = `High Reliability (${matches.length} Related • ${corList.length} Confirmed)`;
                relBadge.className = 'text-[11px] font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200';
              } else if (totalSignals === 1) {
                relBadge.textContent = `Corroborated (${matches.length} Related • ${corList.length} Confirmed)`;
                relBadge.className = 'text-[11px] font-bold px-3 py-1 rounded-full bg-blue-100 text-blue-800 border border-blue-200';
              } else {
                relBadge.textContent = 'First Logged Report Here';
                relBadge.className = 'text-[11px] font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200';
              }
            }

            if (relNotifyNote) {
              relNotifyNote.textContent = matches.length > 0
                ? `Auto-synced to Admin & Authority: ${matches.length} matching report(s) found for this location or problem (${matches.slice(0, 3).map(m => m.ref).join(', ')}).`
                : 'When related reports appear at this location or problem type, Admin & Authority are automatically notified for fast verification.';
            }

            if (corCountBadge) {
              corCountBadge.textContent = `${corList.length} Citizen Confirmation${corList.length === 1 ? '' : 's'}`;
            }

            if (corBtn) {
              corBtn.innerHTML = alreadyVerified
                ? '<span class="material-symbols-outlined text-[16px]">verified</span><span>Verified Same Problem Exists</span>'
                : '<span class="material-symbols-outlined text-[16px]">how_to_reg</span><span>Verify Same Problem Exists</span>';
              corBtn.onclick = () => {
                const noteIn = document.getElementById('road-dna-corroborate-note');
                const noteVal = noteIn ? noteIn.value.trim() : '';
                const res = recordCitizenProblemCorroboration(targetRep, {
                  id: activeProfile?.id || '',
                  email: activeProfile?.email || '',
                  phone: activeProfile?.phone || '',
                  name: activeProfile?.full_name || activeProfile?.email || 'Citizen User',
                  note: noteVal
                });
                if (noteIn) noteIn.value = '';
                if (corCountBadge) {
                  corCountBadge.textContent = `${res.count} Citizen Confirmation${res.count === 1 ? '' : 's'}`;
                }
                if (relBadge) {
                  const newSignals = matches.length + res.count;
                  relBadge.textContent = `${newSignals >= 2 ? 'High Reliability' : 'Corroborated'} (${matches.length} Related • ${res.count} Confirmed)`;
                  relBadge.className = 'text-[11px] font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200';
                }
                corBtn.innerHTML = '<span class="material-symbols-outlined text-[16px]">verified</span><span>Verified Same Problem Exists</span>';
                if (relNotifyNote) {
                  relNotifyNote.textContent = `Verification saved & automatically sent to Admin and Authority (${res.count} total confirmation${res.count === 1 ? '' : 's'}).`;
                }
              };
            }

            if (relListEl) {
              if (matches.length === 0) {
                relListEl.innerHTML = `<div class="col-span-full bg-slate-50 border border-dashed border-slate-200 rounded-xl p-5 text-center text-xs text-slate-600">No earlier reports matched this exact location or problem yet. Use <strong>Verify Same Problem Exists</strong> below if you also observed this road issue.</div>`;
              } else {
                relListEl.innerHTML = matches.map(m => {
                  const badgeCls = m.matchType === 'location_and_problem'
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                    : (m.matchType === 'location' ? 'bg-blue-100 text-blue-800 border-blue-200' : 'bg-amber-100 text-amber-800 border-amber-200');
                  return `
                    <div class="bg-slate-50/80 border border-slate-200 rounded-xl p-4 flex flex-col gap-2.5 hover:border-blue-300 transition-colors">
                      <div class="flex items-center justify-between gap-2">
                        <span class="font-mono text-xs font-bold text-slate-900">${escR(m.ref)}</span>
                        <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${badgeCls}">${escR(m.matchLabel)}</span>
                      </div>
                      <div class="divide-y divide-slate-200/70 text-xs">
                        <div class="py-1.5 flex flex-col gap-0.5">
                          <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500">Problem Type</span>
                          <span class="font-semibold text-slate-900">${escR(m.category)}</span>
                        </div>
                        <div class="py-1.5 flex flex-col gap-0.5">
                          <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500">Location</span>
                          <span class="font-medium text-slate-800">${escR(m.locationLabel)}</span>
                        </div>
                        <div class="py-1.5 flex items-center justify-between gap-2">
                          <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500">Date</span>
                          <span class="font-medium text-slate-800">${escR(m.dateLabel)}</span>
                        </div>
                        <div class="py-1.5 flex items-center justify-between gap-2">
                          <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500">Time</span>
                          <span class="font-medium text-slate-800">${escR(m.timeLabel)}</span>
                        </div>
                        <div class="py-1.5 flex items-center justify-between gap-2">
                          <span class="text-[10px] font-bold uppercase tracking-wider text-slate-500">Status</span>
                          <span class="font-bold text-blue-700">${escR(m.statusLabel)}</span>
                        </div>
                      </div>
                      <a href="road-dna.html?ref=${encodeURIComponent(m.ref)}" class="mt-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-blue-50 border border-slate-200 text-blue-700 text-[11px] font-bold transition-colors">
                        <span class="material-symbols-outlined text-[14px]">open_in_new</span>
                        <span>Open Related Record</span>
                      </a>
                    </div>
                  `;
                }).join('');
              }
            }
          } catch (relErr) {
            console.warn('Related Road DNA lookup skipped:', relErr);
          }
        })();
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
        let initialIdx = requestedRef
          ? allReal.findIndex(r =>
              String(r.report_ref || '').toUpperCase() === requestedRef.toUpperCase() ||
              String(r.id || '') === requestedRef
            )
          : 0;
        if (initialIdx < 0) initialIdx = 0;

        if (selectorEl) {
          selectorEl.innerHTML = '';
          allReal.forEach((r, idx) => {
            const opt = document.createElement('option');
            opt.value = String(idx);
            const rRef = r.report_ref || r.id;
            const optRev = getReportReviewState(rRef, r.status, r);
            if (isCitizenUser && optRev.adminStatus !== 'approved') {
              const waitLbl = optRev.adminStatus === 'rejected'
                ? 'Rejected by Admin'
                : (optRev.adminStatus === 'needs_info' ? 'More Info Requested by Admin' : 'Pending Admin Acceptance');
              opt.textContent = `${rRef} — ${r.category || 'Road Issue'} (${r.city_name || 'Verified Area'}) • ${waitLbl}`;
            } else {
              const m = computeRealisticReportMetrics(r, allReal);
              opt.textContent = `${rRef} — ${r.category || 'Road Issue'} (${r.city_name || 'Verified Area'}) • Score ${m.scoreVal}/100`;
            }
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

    // 2. AI Analysis page: strictly scoped to logged-in user's own reports
    if (path.endsWith('ai-analysis.html')) {
      const session = typeof getSession === 'function' ? await getSession() : null;
      const isCitizenUser = !activeProfile || activeProfile.role === 'citizen';
      const params = new URLSearchParams(window.location.search);
      let reportId = params.get('id') || params.get('ref') || sessionStorage.getItem('latestReportId');
      const allRealAi = isCitizenUser
        ? await getUserScopedReports(activeProfile, session)
        : await getModerationQueueReports();
      let report = reportId && /^[0-9a-f-]{36}$/i.test(reportId) ? await getReportById(reportId) : null;
      if (report && isCitizenUser && !doesReportBelongToUser(report, activeProfile, session)) {
        report = null;
      }
      if (!report && reportId) {
        report = allRealAi.find(r =>
          String(r.id || '') === String(reportId) ||
          String(r.report_ref || '').toUpperCase() === String(reportId).toUpperCase()
        ) || null;
      }
      if (!report) {
        report = allRealAi[0] || null;
      }
      const aiSel = document.getElementById('ai-report-selector');
      if (aiSel && allRealAi.length > 0) {
        aiSel.classList.remove('hidden');
        aiSel.innerHTML = allRealAi.map(r => {
          const rRef = r.report_ref || r.id;
          return `<option value="${String(rRef).replace(/"/g, '&quot;')}">${rRef} — ${r.category || 'Road Issue'}</option>`;
        }).join('');
        if (report) aiSel.value = String(report.report_ref || report.id);
        aiSel.onchange = () => {
          window.location.href = `ai-analysis.html?ref=${encodeURIComponent(aiSel.value)}`;
        };
      }
      const resultsSections = document.getElementById('ai-analysis-results-sections');
      const pendingAiBanner = document.getElementById('ai-pending-admin-banner');
      if (!report) {
        if (resultsSections) resultsSections.classList.add('hidden');
        if (pendingAiBanner) pendingAiBanner.classList.add('hidden');
      } else {
        const repRef = report.report_ref || report.id;
        window.__activeAiReportRef = repRef;
        const rev = getReportReviewState(repRef, report.status, report);
        const isApprovedForCitizen = !isCitizenUser || rev.adminStatus === 'approved';
        const refBadge = document.getElementById('ai-ref-badge');
        const statusBadge = document.getElementById('ai-status-badge');
        const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };

        if (!isApprovedForCitizen) {
          const isRejected = rev.adminStatus === 'rejected';
          const isNeedsInfo = !isRejected && rev.adminStatus === 'needs_info';
          if (resultsSections) resultsSections.classList.add('hidden');
          if (pendingAiBanner) pendingAiBanner.classList.remove('hidden');
          if (refBadge) refBadge.textContent = 'REF #' + repRef;
          if (statusBadge) statusBadge.textContent = isRejected ? 'Rejected by Admin' : (isNeedsInfo ? 'More Info Requested' : 'Awaiting Admin Acceptance');
          setTxt('ai-pending-title', isRejected
            ? `Report #${repRef} Rejected by Admin — Diagnosis Blocked`
            : (isNeedsInfo
              ? `Report #${repRef} Held by Admin — Additional Info Needed Before Analysis`
              : `Report #${repRef} — Under Administrative Verification`));
          setTxt('ai-pending-desc', isRejected
            ? `Admin declined this submission ("${rev.adminThought || 'Flagged invalid'}"). No Road DNA score, AI diagnosis, or resolution time was generated.`
            : (isNeedsInfo
              ? `Admin asked for more information ("${rev.adminInfoRequest || rev.adminThought || 'Please share more details'}"). Reply on My Reports so Admin can re-verify and accept. AI diagnosis, Road DNA score, and Authority dispatch happen only after Admin acceptance.`
              : `An administrator is reviewing your report to verify its details prior to formal approval and transfer to the municipal road authority. Your Road Health Score, AI Diagnosis, confidence metrics, and Predicted Resolution Time (PDR) will be generated as soon as the submission is approved.`));
          setTxt('ai-problem-type', report.category || 'Road Hazard');
          setTxt('ai-problem-priority', isRejected ? 'Rejected' : (isNeedsInfo ? 'More Info Requested' : 'Pending Admin'));
          setTxt('ai-voice-transcript', report.description || 'Submitted hazard description recorded.');
          setTxt('ai-loc-address', report.address || report.city_name || 'Location attached');
          setTxt('ai-loc-gps', report.latitude ? `GPS: ${Number(report.latitude).toFixed(4)}° N, ${Number(report.longitude).toFixed(4)}° E` : 'GPS attached');
          setTxt('ai-submitted-time', new Date(report.created_at || Date.now()).toLocaleString());
        } else {
        if (pendingAiBanner) pendingAiBanner.classList.add('hidden');
        if (resultsSections) resultsSections.classList.remove('hidden');
        const metrics = computeRealisticReportMetrics(report, allRealAi);
        const confVal = metrics.confidencePct;
        const confQual = confVal >= 90 ? 'High Evidence Match' : (confVal >= 78 ? 'Verified Multi-Signal Match' : 'Baseline Intake Match');
        if (refBadge) refBadge.textContent = 'REF #' + repRef;
        if (statusBadge) statusBadge.textContent = `Score ${metrics.scoreVal}/100 • Approved Report`;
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
        const aiSummary = getUserReportStatusSummary(report);
        setTxt('ai-surface-type', report.category || 'Road Surface');
        setTxt('ai-affected-lane', aiSummary.cityName || 'Recorded Area');
        setTxt('ai-risk-level', `${metrics.trafficRisk} • Health ${metrics.scoreVal}/100`);
        setTxt('ai-dna-score-val', `${metrics.scoreVal} / 100 (${metrics.conditionLabel})`);
        setTxt('ai-pdr-value', metrics.pdrLabel || '36 – 48 Hours');
        setTxt('ai-pdr-source', metrics.pdrSource || 'AI Analysis Predicted PDR');
        setTxt('ai-pdr-target', metrics.pdrTargetText || 'Target completion calculated by AI Analysis');
        setTxt('ai-gps-match-desc', `Recorded at ${aiSummary.placeLabel} — routed to ${aiSummary.authorityName} (${aiSummary.departmentName}).`);
        setTxt('ai-dispatch-place', aiSummary.placeLabel);
        setTxt('ai-dispatch-dept', aiSummary.departmentName);
        setTxt('ai-dispatch-auth', aiSummary.authorityName);
        setTxt('ai-dispatch-status', aiSummary.authorityLabel);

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
        if (typeof syncAiSafetyNoteBadge === 'function') {
          syncAiSafetyNoteBadge();
        }
        }
      }
    }

    // 3. Home & My Reports pages: sync live dashboard stats, Admin review & User-only Status Space
    if (path.endsWith('home.html') || path.endsWith('my-reports.html')) {
      const session = typeof getSession === 'function' ? await getSession() : null;
      const isCitizenUser = !activeProfile || activeProfile.role === 'citizen';

      // Load ONLY logged-in user's own submitted reports (strict per-email isolation for citizens)
      const userReportsList = isCitizenUser
        ? await getUserScopedReports(activeProfile, session)
        : await getModerationQueueReports();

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
          const hasApprovedRep = userReportsList.some(r => getReportReviewState(r.report_ref || r.id, r.status, r).adminStatus === 'approved');
          summaryNums[3].textContent = hasApprovedRep ? '< 48h' : (liveTotal > 0 ? 'Awaiting Admin' : '—');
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
          const isNeedsInfoCard = sum.review?.adminStatus === 'needs_info';
          const infoPrompt = sum.review?.adminInfoRequest || sum.review?.adminThought || '';
          window.__civicCitizenReportMap = window.__civicCitizenReportMap || {};
          window.__civicCitizenReportMap[String(refLabel)] = rep;
          if (rep.id) window.__civicCitizenReportMap[String(rep.id)] = rep;
          return `
            <div class="bg-slate-50 border ${isNeedsInfoCard ? 'border-violet-300 bg-violet-50/35' : 'border-slate-200'} rounded-xl p-3.5 flex flex-col gap-2.5">
              <div class="flex items-center justify-between gap-2 flex-wrap">
                <div class="flex items-center gap-2 min-w-0">
                  <span class="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-800">${esc(refLabel)}</span>
                  <span class="text-xs font-bold text-slate-900 truncate">${esc(rep.category || 'Road Hazard')}</span>
                </div>
                <span class="text-[11px] text-slate-500 truncate">${esc(rep.city_name || rep.address || 'Location attached')}</span>
              </div>
              ${isNeedsInfoCard ? `
              <div class="border border-violet-200 bg-violet-50 text-violet-950 rounded-xl px-3 py-2">
                <p class="text-[10px] font-bold uppercase tracking-wider text-violet-700">${sum.review?.userRepliedForReview ? 'Additional Info Sent — Pending Admin Re-Verification' : 'Admin Requested Additional Info From You'}</p>
                <p class="text-xs font-semibold mt-0.5">"${esc(infoPrompt)}"</p>
                ${sum.review?.userRepliedForReview
                  ? `<p class="text-[11px] text-violet-800 mt-1"><strong>Your Reply:</strong> ${esc(sum.review.userAdditionalInfo || '')}</p>`
                  : `<a href="my-reports.html" class="inline-flex items-center gap-1 mt-1.5 text-[11px] font-bold text-violet-700 hover:underline">Reply with Additional Info in My Reports &rarr;</a>`}
              </div>` : (!sum.sentToAuthority && sum.review?.adminStatus !== 'rejected' ? `
              <div class="border border-amber-200 bg-amber-50/80 text-amber-950 rounded-xl px-3 py-2">
                <p class="text-[10px] font-bold uppercase tracking-wider text-amber-700">Administrative Verification in Progress</p>
                <p class="text-xs text-amber-900 mt-0.5 leading-relaxed">An administrator is currently verifying your report details prior to formal approval and transfer to <strong>${esc(sum.authorityName)}</strong>. You will be notified once the submission is approved or declined.</p>
              </div>` : '')}
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div class="border border-indigo-200 bg-indigo-50/70 text-indigo-900 rounded-xl px-3 py-2 sm:col-span-2">
                  <p class="text-[10px] font-bold uppercase tracking-wider text-indigo-600">${sum.sentToAuthority ? 'Communicated' : 'Matched'} Department &amp; Authority (${esc(sum.placeLabel)})</p>
                  <p class="text-xs font-bold mt-0.5">${esc(sum.authorityName)}</p>
                  <p class="text-[11px] text-indigo-800 mt-0.5">Department: <strong>${esc(sum.departmentName)}</strong></p>
                </div>
                <div class="border rounded-xl px-3 py-2 ${toneClasses[sum.authorityTone]}">
                  <p class="text-[10px] font-bold uppercase tracking-wider opacity-75">Sent to Authority &amp; Verified</p>
                  <p class="text-xs font-bold mt-0.5">${esc(sum.authorityLabel)}</p>
                  ${sum.review?.authorityNote ? `<p class="text-[11px] mt-1 opacity-90"><strong>Authority Update:</strong> ${esc(sum.review.authorityNote)}</p>` : ''}
                </div>
                <div class="border rounded-xl px-3 py-2 ${toneClasses[sum.solvedTone]}">
                  <p class="text-[10px] font-bold uppercase tracking-wider opacity-75">Problem Solved Status</p>
                  <p class="text-xs font-bold mt-0.5">${esc(sum.solvedLabel)}</p>
                </div>
              </div>
              <div class="pt-1 flex flex-wrap items-center justify-between gap-2">
                <span class="text-[11px] text-slate-500">Share with private companies or contacts:</span>
                <div class="flex flex-wrap items-center gap-1.5">
                  <button type="button" onclick="event.stopPropagation(); window.civicViewUserReportSummary('${esc(refLabel)}')" class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-[11px] font-bold cursor-pointer transition-colors">
                    <span class="material-symbols-outlined text-[14px]">visibility</span>
                    <span>View Summary</span>
                  </button>
                  <button type="button" onclick="event.stopPropagation(); window.civicDownloadUserReportSummary('${esc(refLabel)}', this)" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold cursor-pointer transition-colors shadow-xs">
                    <span class="material-symbols-outlined text-[14px]">picture_as_pdf</span>
                    <span>Download PDF</span>
                  </button>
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
                : (sum.authorityVerified
                  ? 'bg-blue-100 text-blue-700'
                  : (sum.review?.adminStatus === 'needs_info'
                    ? 'bg-violet-100 text-violet-800'
                    : 'bg-tertiary-fixed text-on-tertiary-fixed-variant'));
              const badgeText = sum.problemSolved
                ? 'Solved'
                : (sum.authorityVerified
                  ? 'Authority Verified'
                  : (sum.sentToAuthority
                    ? 'Sent to Authority'
                    : (sum.review?.adminStatus === 'needs_info'
                      ? (sum.review?.userRepliedForReview ? 'Info Sent • Re-Verifying' : 'More Info Requested')
                      : 'Pending Admin')));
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
            ? queue.filter(r => r.status !== 'rejected' && r.review?.adminStatus === 'approved')
            : queue;
        } else {
          reports = userReportsList;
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
            wrap.innerHTML = reports.map((r, rIdx) => {
              const rev = getReportReviewState(r.report_ref || r.id, r.status, r);
              const isDone = ['repaired', 'reinspected', 'closed'].includes(r.status);
              const isRejected = rev.adminStatus === 'rejected' || r.status === 'rejected';
              const isApproved = !isRejected && rev.adminStatus === 'approved';
              const isNeedsInfo = !isRejected && !isDone && !isApproved && rev.adminStatus === 'needs_info';
              const statusKey = isRejected ? 'rejected' : (isDone ? 'resolved' : (isApproved ? 'approved' : (isNeedsInfo ? 'needs_info' : 'pending')));
              const safeSlug = String(r.report_ref || r.id || rIdx).replace(/[^a-zA-Z0-9_-]/g, '_');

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
              } else if (isNeedsInfo) {
                const askedTxt = rev.adminInfoRequest || rev.adminThought || 'Admin asked for additional problem details.';
                const relatedPresetChips = ['Waterlogging nearby', 'Blocked drain', 'Traffic risk', 'Streetlight off', 'School / Hospital zone'];
                const userReplyFormHtml = !isStaffRole ? `
                  <div class="mt-2.5 pt-2.5 border-t border-violet-200/80 flex flex-col gap-2" id="user-extra-info-box-${safeSlug}">
                    <p class="text-[11px] font-bold text-violet-900">${rev.userRepliedForReview ? 'Update or add more details for Admin re-verification:' : 'Provide Requested Additional Info & Related Problems:'}</p>
                    <div class="flex flex-wrap gap-1.5" id="user-rel-chips-${safeSlug}">
                      ${relatedPresetChips.map(ch => `<label class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white border border-violet-200 text-[10px] font-semibold text-violet-800 cursor-pointer hover:bg-violet-100"><input type="checkbox" value="${esc(ch)}" class="accent-violet-600"/><span>${esc(ch)}</span></label>`).join('')}
                    </div>
                    <textarea id="user-extra-info-input-${safeSlug}" rows="2" placeholder="Write the additional information or related road problems requested by Admin..." class="w-full px-3 py-2 bg-white border border-violet-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-400 resize-none"></textarea>
                    <div class="flex items-center justify-between gap-2 flex-wrap">
                      <span class="text-[10px] text-violet-700">Held from Authorities &amp; Road Score until Admin accepts.</span>
                      <button type="button" onclick="window.civicSubmitUserAdditionalInfo('${esc(r.id || r.report_ref)}', '${esc(r.report_ref || r.id)}', '${safeSlug}', this)" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-[11px] font-bold shadow-xs cursor-pointer transition-colors">
                        <span class="material-symbols-outlined text-[14px]">send</span><span>Send Info to Admin</span>
                      </button>
                    </div>
                  </div>` : '';
                badgeHtml = rev.userRepliedForReview
                  ? `<span class="inline-flex items-center gap-1.5 text-xs font-bold text-violet-800 bg-violet-100 px-2.5 py-1.5 rounded-full"><span class="material-symbols-outlined text-[14px]">mark_email_read</span>Additional Info Sent &bull; Re-Verifying</span>`
                  : `<span class="inline-flex items-center gap-1.5 text-xs font-bold text-violet-800 bg-violet-100 px-2.5 py-1.5 rounded-full"><span class="material-symbols-outlined text-[14px]">help</span>More Info Requested by Admin</span>`;
                adminCardHtml = `
                  <div class="mt-3 bg-violet-50 border border-violet-200 rounded-xl p-3">
                    <div class="flex items-center justify-between gap-2 mb-1 flex-wrap">
                      <span class="text-[11px] font-bold text-violet-800 flex items-center gap-1"><span class="material-symbols-outlined text-[15px]">rate_review</span>Admin Message: Additional Information Needed</span>
                      <span class="text-[10px] font-semibold text-violet-700 bg-white px-2 py-0.5 rounded-full border border-violet-200">Held — Not Sent to Authority Yet</span>
                    </div>
                    <p class="text-xs text-violet-950"><strong>Admin Asked You:</strong> "${esc(askedTxt)}"</p>
                    ${rev.userAdditionalInfo ? `<div class="mt-2 bg-white border border-violet-200 rounded-lg px-2.5 py-1.5 text-[11px] text-slate-800"><strong class="text-violet-800">Your Additional Info Submitted:</strong> ${esc(rev.userAdditionalInfo)}${rev.userAdditionalProblems ? ` <span class="text-violet-700 font-semibold">[${esc(rev.userAdditionalProblems)}]</span>` : ''}</div>` : ''}
                    ${userReplyFormHtml}
                  </div>`;
              } else {
                badgeHtml = `<span class="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 bg-amber-100 px-2.5 py-1.5 rounded-full"><span class="material-symbols-outlined text-[14px]">hourglass_top</span>Under Admin Verification</span>`;
                adminCardHtml = `
                  <div class="mt-3 bg-amber-50 border border-amber-200 rounded-xl p-3">
                    <div class="flex items-center justify-between gap-2 mb-1.5 flex-wrap">
                      <span class="text-[11px] font-bold text-amber-900 flex items-center gap-1"><span class="material-symbols-outlined text-[15px]">policy</span>Administrative Verification in Progress</span>
                      <span class="text-[10px] font-semibold text-amber-700 bg-white px-2 py-0.5 rounded-full border border-amber-200">Read-Only User View</span>
                    </div>
                    <p class="text-xs text-amber-950 leading-relaxed">An administrator is carefully reviewing your submitted details and supporting evidence. Upon approval, this report will be formally transferred to the designated municipal road authority for inspection and repair; if the submission cannot be verified, an official decision notice will appear here.</p>
                    <p class="text-[11px] text-amber-800 mt-1.5"><strong>Current Status:</strong> ${esc(rev.adminThought)}</p>
                  </div>`;
              }

              if (!isStaffRole) {
                window.__civicCitizenReportMap = window.__civicCitizenReportMap || {};
                const summary = getUserReportStatusSummary(r);
                const refToken = r.report_ref || r.id || '';
                window.__civicCitizenReportMap[String(refToken)] = r;
                if (r.id) window.__civicCitizenReportMap[String(r.id)] = r;
                const syncBadge = r.cloud_synced === false
                  ? `<span class="text-[10px] font-bold text-rose-700 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-full">Local Save Only — Use Sync Link for Admin</span>`
                  : `<span class="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">Cloud Sync Active</span>`;
                const pendingBridgeHtml = (statusKey === 'pending' || statusKey === 'needs_info') ? `
                  <div class="mt-2.5 flex flex-wrap items-center gap-2">
                    ${syncBadge}
                    <button type="button" onclick="window.civicCopyReportSyncLink('${esc(refToken)}', this)" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold cursor-pointer">
                      <span class="material-symbols-outlined text-[13px]">share</span>Copy Admin Sync Link
                    </button>
                    ${r.cloud_synced === false ? `<button type="button" onclick="window.civicRetryCloudSync('${esc(refToken)}', this)" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-[11px] font-bold cursor-pointer"><span class="material-symbols-outlined text-[13px]">cloud_upload</span>Retry Cloud Sync</button>` : ''}
                  </div>` : '';
                const verifiedReCheckHtml = (isApproved && !isRejected) ? `
                  <div class="mt-2.5 flex flex-wrap items-center gap-2">
                    <a href="road-dna.html?ref=${encodeURIComponent(refToken)}" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold shadow-xs transition-colors">
                      <span class="material-symbols-outlined text-[14px]">fingerprint</span>
                      <span>Check Road DNA &amp; Score</span>
                    </a>
                    <a href="ai-analysis.html?ref=${encodeURIComponent(refToken)}&id=${encodeURIComponent(r.id || refToken)}" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold shadow-xs transition-colors">
                      <span class="material-symbols-outlined text-[14px]">psychology</span>
                      <span>Re-Check AI Road Analysis</span>
                    </a>
                  </div>` : '';
                adminCardHtml += `
                  <div class="mt-2.5 bg-indigo-50/70 border border-indigo-200 rounded-xl p-2.5 text-indigo-950">
                    <p class="text-[10px] font-bold uppercase tracking-wider text-indigo-700">${summary.sentToAuthority ? 'Forwarded' : 'Matched (Not Sent Yet — Pending Admin)'} Department &amp; Authority (Location: ${esc(summary.placeLabel)})</p>
                    <p class="text-xs font-bold mt-0.5">${esc(summary.authorityName)}</p>
                    <p class="text-[11px] text-indigo-800 mt-0.5">Department: <strong>${esc(summary.departmentName)}</strong></p>
                  </div>
                  <div class="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div class="rounded-xl p-2.5 border ${summary.authorityVerified ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : (summary.sentToAuthority ? 'bg-blue-50 border-blue-200 text-blue-800' : 'bg-amber-50 border-amber-200 text-amber-800')}">
                      <p class="text-[10px] font-bold uppercase tracking-wider opacity-75">Sent to Authority &amp; Verified</p>
                      <p class="text-xs font-bold mt-0.5">${esc(summary.authorityLabel)}</p>
                      ${summary.review?.authorityNote ? `<p class="text-[11px] mt-1"><strong>Authority Update:</strong> ${esc(summary.review.authorityNote)}</p>` : ''}
                    </div>
                    <div class="rounded-xl p-2.5 border ${summary.problemSolved ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-slate-50 border-slate-200 text-slate-700'}">
                      <p class="text-[10px] font-bold uppercase tracking-wider opacity-75">Problem Solved Status</p>
                      <p class="text-xs font-bold mt-0.5">${esc(summary.solvedLabel)}</p>
                    </div>
                  </div>
                  ${verifiedReCheckHtml}
                  ${pendingBridgeHtml}
                  <div class="mt-3 bg-emerald-50/70 border border-emerald-200 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                    <div>
                      <p class="text-[11px] font-bold text-emerald-950">Extract, View &amp; Download Report Summary</p>
                      <p class="text-[11px] text-emerald-800">Preview the styled summary card or download it as a formatted PDF / Web Card to share with private companies, institutions, or personal contacts.</p>
                    </div>
                    <div class="flex flex-wrap items-center gap-2 shrink-0">
                      <button type="button" onclick="window.civicViewUserReportSummary('${esc(refToken)}')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white hover:bg-slate-50 border border-emerald-300 text-emerald-900 text-[11px] font-bold cursor-pointer transition-colors">
                        <span class="material-symbols-outlined text-[14px]">visibility</span>
                        <span>View Summary</span>
                      </button>
                      <button type="button" onclick="window.civicDownloadUserReportSummary('${esc(refToken)}', this)" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold shadow-xs cursor-pointer transition-colors">
                        <span class="material-symbols-outlined text-[14px]">picture_as_pdf</span>
                        <span>Download PDF</span>
                      </button>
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
                <div id="report-card-${safeSlug}" class="bg-white border ${isRejected ? 'border-red-200' : (isApproved ? 'border-emerald-200' : 'border-blue-200')} rounded-2xl shadow-sm overflow-hidden report-card" data-status="${statusKey}" data-report-ref="${esc(r.report_ref || r.id)}" data-report-id="${esc(r.id || r.report_ref)}">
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
        const focusRefParam = new URLSearchParams(window.location.search).get('ref');
        if (focusRefParam) {
          const targetCard = Array.from(document.querySelectorAll('.report-card')).find(card =>
            String(card.dataset.reportRef || '').toUpperCase() === focusRefParam.toUpperCase() ||
            String(card.dataset.reportId || '').toUpperCase() === focusRefParam.toUpperCase()
          );
          if (targetCard) {
            targetCard.style.display = '';
            targetCard.classList.add('ring-2', 'ring-blue-500', 'shadow-lg');
            setTimeout(() => {
              targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 120);
            setTimeout(() => {
              targetCard.classList.remove('ring-2', 'ring-blue-500', 'shadow-lg');
            }, 4000);
          }
        }
        if (!window.__civicMyReportsBridgeBound) {
          window.__civicMyReportsBridgeBound = true;
          window.civicSubmitUserAdditionalInfo = async (repId, repRef, safeSlug, btnEl) => {
            const inputEl = document.getElementById('user-extra-info-input-' + safeSlug);
            const chipsWrap = document.getElementById('user-rel-chips-' + safeSlug);
            const infoText = inputEl ? inputEl.value.trim() : '';
            const pickedChips = chipsWrap
              ? Array.from(chipsWrap.querySelectorAll('input[type="checkbox"]:checked')).map(c => c.value)
              : [];
            if (!infoText && pickedChips.length === 0) {
              if (inputEl) {
                inputEl.focus();
                inputEl.classList.add('ring-2', 'ring-rose-400');
                setTimeout(() => inputEl.classList.remove('ring-2', 'ring-rose-400'), 1800);
              }
              return;
            }
            if (btnEl) {
              btnEl.disabled = true;
              btnEl.textContent = 'Sending to Admin...';
            }
            const prof = typeof getUserProfile === 'function' ? await getUserProfile() : null;
            const res = await submitUserAdditionalInfo({
              reportId: repId,
              reportRef: repRef,
              additionalInfo: infoText,
              relatedProblems: pickedChips,
              userName: prof?.full_name || '',
              userEmail: prof?.email || ''
            });
            if (res && res.success) {
              if (btnEl) btnEl.textContent = 'Sent to Admin ✓';
              setTimeout(() => { window.location.reload(); }, 450);
            } else if (btnEl) {
              btnEl.disabled = false;
              btnEl.textContent = 'Send Info to Admin';
            }
          };
          window.civicCopyReportSyncLink = async (refToken, btnEl) => {
            const localRec = readLocalReports().find(r =>
              String(r.report_ref || r.id).toUpperCase() === String(refToken || '').toUpperCase()
            ) || { report_ref: refToken, id: refToken };
            const packet = buildReportAdminShareLink(localRec);
            try { await navigator.clipboard.writeText(packet.url); } catch {
              try { window.prompt('Copy and send this Admin Sync Link to gowthambit18@gmail.com:', packet.url); } catch {}
            }
            if (btnEl) {
              const orig = btnEl.innerHTML;
              btnEl.innerHTML = '<span class="material-symbols-outlined text-[13px]">check</span>Copied Admin Link!';
              setTimeout(() => { btnEl.innerHTML = orig; }, 2200);
            }
          };
          window.civicRetryCloudSync = async (refToken, btnEl) => {
            if (btnEl) btnEl.disabled = true;
            const res = await retryReportCloudSync(refToken);
            if (btnEl) {
              btnEl.innerHTML = res.syncMode === 'cloud'
                ? '<span class="material-symbols-outlined text-[13px]">cloud_done</span>Synced to Cloud!'
                : '<span class="material-symbols-outlined text-[13px]">warning</span>Still Local (Use Sync Link)';
              setTimeout(() => { window.location.reload(); }, 1200);
            }
          };
          setInterval(async () => {
            const pendingRefs = (isStaffRole ? readLocalReports() : userReportsList)
              .filter(r => ['pending', 'needs_info'].includes(getReportReviewState(r.report_ref || r.id, r.status, r).adminStatus))
              .map(r => ({
                ref: r.report_ref || r.id,
                rev: getReportReviewState(r.report_ref || r.id, r.status, r)
              }))
              .slice(0, 5);
            for (const item of pendingRefs) {
              const res = await syncSingleReportReviewFromCloud(item.ref);
              if (res.found && res.review && (
                res.review.adminStatus !== item.rev.adminStatus ||
                (res.review.adminInfoRequest || '') !== (item.rev.adminInfoRequest || '')
              )) {
                window.location.reload();
                return;
              }
            }
          }, 8000);
        }
      }
    }
    // 4. Profile page: load active user profile (clean Name only, no visible mail ID, + scannable QR) and stats
    if (path.endsWith('profile.html')) {
      const urlP = new URLSearchParams(window.location.search || '');
      const scannedName = urlP.get('name');
      const scannedCode = urlP.get('citizen');
      const scannedWard = urlP.get('ward');
      const profile = activeProfile || (typeof getUserProfile === 'function' ? await getUserProfile() : null);
      if (profile) {
        const nameVal = getCleanPersonDisplayName(profile);
        const phoneVal = profile.phone || 'Not provided';
        const wardVal = profile.ward || 'Ward 24, East Zone, Coimbatore';
        const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
        const setVal = (id, val) => { const el = document.getElementById(id); if (el) el.value = val; };

        setTxt('displayCitizenName', nameVal);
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

        const civCode = computeCitizenCodeFromProfile(profile);
        const codeEl = document.getElementById('displayCitizenCode');
        if (codeEl) {
          codeEl.textContent = `Citizen ID #${civCode}`;
        }

        const profQrCanvas = document.getElementById('profile-qr-canvas');
        if (profQrCanvas) {
          const qrInfo = buildProfileQrPayload(profile);
          renderCivicQrToCanvas(profQrCanvas, qrInfo.url, 52);
        }

        if (scannedName && scannedCode) {
          openCivicQrModal({
            badgeText: 'Scanned Citizen Profile Pass',
            title: getCleanPersonDisplayName({ full_name: scannedName }),
            subtitle: `Citizen ID #${scannedCode}`,
            payloadUrl: window.location.href,
            rows: [
              ['Name', getCleanPersonDisplayName({ full_name: scannedName })],
              ['Citizen ID', `#${scannedCode}`],
              ['Neighbourhood', scannedWard || 'Verified Zone'],
              ['Status', 'Verified Resident']
            ],
            downloadFilename: `CivicSafe_Profile_${scannedCode}.png`
          });
        }

        const session = typeof getSession === 'function' ? await getSession() : null;
        const myAllReports = profile.role === 'citizen'
          ? await getUserScopedReports(profile, session)
          : await getModerationQueueReports();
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
          return r.status !== 'rejected' && rev.adminStatus === 'approved';
        });
        if (reports && reports.length > 0) {
          if (!window.__civicActiveReportId) {
            window.__civicActiveReportId = reports[0].report_ref || reports[0].id;
          }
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
      const maintList = [...remoteReps, ...localReps].filter(r => {
        if (!r || !(r.report_ref || r.id)) return false;
        const rev = getReportReviewState(r.report_ref || r.id, r.status, r);
        return rev.adminStatus === 'approved' && r.status !== 'rejected';
      });
      const matchedMaint = (activeProfile && activeProfile.role === 'authority')
        ? maintList.filter(r => doesAuthorityMatchReport(activeProfile, r))
        : maintList;
      const activeReport = matchedMaint[0] || maintList[0] || null;
      if (activeReport) {
        const repKey = activeReport.report_ref || activeReport.id;
        window.__civicActiveReportId = activeReport.id || repKey;
        const m = computeRealisticReportMetrics(activeReport, maintList);
        window.__civicMaintBaselineScore = m.scoreVal;
        const setMaintTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
        setMaintTxt('maint-record-title', `${activeReport.category || 'Road Issue'} — ${repKey}`);
        setMaintTxt('maint-ward-subtitle', `${activeReport.routed_authority || 'Authority Maintenance Queue'} • ${activeReport.city_name || 'Municipal Sector'}`);
        setMaintTxt('maint-logged-date', activeReport.created_at ? new Date(activeReport.created_at).toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' }) : 'Active');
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
        setMaintTxt('audit-tracking-sub', `Citizen report ${repKey} syncs directly to the user's tracking interface.`);
        const officerName = (activeProfile && activeProfile.full_name) ? activeProfile.full_name : 'Signed-in Authority Official';
        setMaintTxt('reinspection-officer-note', `Validated on-site by ${officerName}`);
        if (typeof window.syncMaintenanceAuditPreview === 'function') window.syncMaintenanceAuditPreview();
      }
      const maintBtn = document.getElementById('btn-mark-maintenance-completed');
      if (maintBtn) {
        maintBtn.addEventListener('click', async () => {
          const targetId = window.__civicActiveReportId || sessionStorage.getItem('latestReportId');
          if (!targetId) return;
          const notes = document.getElementById('work-log')?.value || '';
          const statusSel = document.getElementById('maint-status')?.value || 'Maintenance Completed';
          const mappedStatus = statusSel === 'In Progress' ? 'in_progress' : (statusSel === 'Scheduled' ? 'assigned' : 'repaired');
          if (session) {
            await createMaintenanceLog({
              reportId: targetId,
              assignedTo: session.user.id,
              crewName: (activeProfile && activeProfile.full_name) || 'City Field Team',
              repairType: statusSel,
              notes
            });
            await updateReportStatus(targetId, mappedStatus);
          }
          await updateReportAuthorityProgress({
            reportId: targetId,
            reportRef: targetId,
            authorityVerified: true,
            authorityStatus: mappedStatus,
            problemSolved: mappedStatus === 'repaired',
            authorityNote: notes || `${statusSel} logged by Authority crew.`,
            actorName: (activeProfile && activeProfile.full_name) || 'Authority Official'
          });
        });
      }
      const reinspBtn = document.getElementById('btn-complete-reinspection');
      if (reinspBtn) {
        reinspBtn.addEventListener('click', async () => {
          const targetId = window.__civicActiveReportId || sessionStorage.getItem('latestReportId');
          if (!targetId) return;
          const cond = document.getElementById('reinspection-condition')?.value || 'Improved';
          const scoreTxt = document.getElementById('health-score-input')?.value || '82 / 100';
          const remarks = document.getElementById('reinspection-remarks')?.value?.trim() || '';
          if (session) await updateReportStatus(targetId, 'reinspected');
          await updateReportAuthorityProgress({
            reportId: targetId,
            reportRef: targetId,
            authorityVerified: true,
            authorityStatus: 'reinspected',
            problemSolved: true,
            authorityNote: remarks || `Post-repair reinspection passed (${cond}, Health: ${scoreTxt}) — problem solved.`,
            actorName: (activeProfile && activeProfile.full_name) || 'Authority Official'
          });
        });
      }
    }

    // 7. Admin Console: auto-import ?import_report= & load queue immediately on db sync
    if (path.endsWith('admin.html')) {
      try {
        const params = new URLSearchParams(window.location.search);
        const imp = params.get('import_report');
        if (imp && !window.__civicAdminImportHandled) {
          window.__civicAdminImportHandled = true;
          if (typeof window.handleManualAdminImport === 'function') {
            await window.handleManualAdminImport(imp);
          } else {
            await importReportSyncPacket(imp);
          }
        }
      } catch {}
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
