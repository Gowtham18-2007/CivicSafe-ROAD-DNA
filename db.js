// ══════════════════════════════════════════════════════════
// CivicSafe ROAD DNA — Database API Helpers
// ══════════════════════════════════════════════════════════
// Requires: supabase-config.js loaded first
// ══════════════════════════════════════════════════════════

// ──────────────────────────
// REPORTS
// ──────────────────────────

/**
 * Submit a new road damage report
 */
async function submitReport(opts = {}) {
  const { category, description, photoFile, latitude, longitude, address, severity, roadId } = opts || {};
  const session = await getSession();
  if (!session) return { success: false, message: 'Not logged in' };

  let photoUrl = null;

  // Upload photo if provided
  if (photoFile) {
    const safeName = photoFile.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const fileName = `reports/${session.user.id}/${Date.now()}_${safeName}`;
    const { error: uploadError } = await supabase.storage
      .from('report-photos')
      .upload(fileName, photoFile, { upsert: true });

    if (uploadError) return { success: false, message: 'Photo upload failed: ' + uploadError.message };

    photoUrl = supabase.storage
      .from('report-photos')
      .getPublicUrl(fileName).data.publicUrl;
  }

  // Generate unique report reference
  const reportRef = 'REP-' + String(Date.now()).slice(-5) + Math.floor(10 + Math.random() * 89);

  const { data, error } = await supabase.from('reports').insert({
    user_id: session.user.id,
    road_id: roadId || null,
    report_ref: reportRef,
    category: category || 'Pothole',
    description: description || '',
    photo_url: photoUrl,
    latitude: latitude || null,
    longitude: longitude || null,
    address: address || '',
    severity: severity || 'medium',
    status: 'submitted'
  }).select().single();

  if (error) return { success: false, message: error.message };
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
  let query = supabase
    .from('reports')
    .select('*, profiles(full_name, email), ai_analysis(*)')
    .order('created_at', { ascending: false });

  if (filters.status) query = query.eq('status', filters.status);
  if (filters.severity) query = query.eq('severity', filters.severity);
  if (filters.category) query = query.eq('category', filters.category);
  if (filters.limit) query = query.limit(filters.limit);

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching all reports:', error.message);
    return [];
  }
  return data;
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

    // 1. Road DNA page: verify public road_dna connection and hydrate active record
    if (path.endsWith('road-dna.html')) {
      const params = new URLSearchParams(window.location.search);
      const roadId = params.get('road_id') || 'RD-001';
      const road = await getRoadDNAById(roadId);
      if (road) {
        localStorage.setItem('civic_last_road_dna', JSON.stringify(road));
        document.querySelectorAll('span').forEach(sp => {
          if (sp.textContent.trim() === 'DNA-RD001-COIMBATORE' && road.dna_hash) sp.textContent = road.dna_hash;
          if (sp.textContent.trim() === 'Sample Road, Coimbatore' && road.location) sp.textContent = road.location;
        });
      }
    }

    // 2. AI Analysis page: load latest submitted report from Supabase if ?id= or sessionStorage exists
    if (path.endsWith('ai-analysis.html')) {
      const params = new URLSearchParams(window.location.search);
      let reportId = params.get('id') || sessionStorage.getItem('latestReportId');
      let report = reportId ? await getReportById(reportId) : null;
      if (!report) {
        const myReports = await getMyReports();
        if (myReports && myReports.length > 0) report = myReports[0];
      }
      if (report) {
        const refBadge = Array.from(document.querySelectorAll('span')).find(s => s.textContent && s.textContent.includes('REF #'));
        if (refBadge) refBadge.textContent = 'REF #' + report.report_ref;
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

    // 3. Home & My Reports pages: sync live dashboard stats when authenticated
    if (path.endsWith('home.html') || path.endsWith('my-reports.html')) {
      const session = typeof getSession === 'function' ? await getSession() : null;
      if (session) {
        const stats = await getDashboardStats();
        if (stats && path.endsWith('home.html')) {
          const statValues = document.querySelectorAll('p.font-headline-sm.font-bold');
          if (statValues.length >= 2) {
            statValues[0].textContent = `${stats.totalReports} Report${stats.totalReports === 1 ? '' : 's'}`;
            statValues[1].textContent = `${stats.resolved} Resolved`;
          }
        }
        if (stats && path.endsWith('my-reports.html')) {
          const summaryNums = document.querySelectorAll('main .grid.grid-cols-2.sm\\:grid-cols-4 p.text-2xl.font-bold');
          if (summaryNums.length >= 3) {
            summaryNums[0].textContent = String(stats.totalReports);
            summaryNums[1].textContent = String(stats.submitted + stats.inProgress);
            summaryNums[2].textContent = String(stats.resolved);
          }
          const reports = await getMyReports();
          if (reports && reports.length > 0) {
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
              wrap.innerHTML = reports.map(r => {
                const isDone = ['repaired', 'reinspected', 'closed'].includes(r.status);
                const statusKey = isDone ? 'resolved' : 'progress';
                const statusLabel = r.status.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
                const safeCat = (r.category || 'Road Issue').replace(/</g, '&lt;');
                const safeAddr = (r.address || 'Reported Location').replace(/</g, '&lt;');
                const safeDesc = (r.description || 'Submitted via CivicSafe Portal').replace(/</g, '&lt;');
                const photoHtml = r.photo_url
                  ? `<img src="${r.photo_url}" alt="Report photo" class="rounded-xl h-32 w-full object-cover border border-slate-200" />`
                  : `<div class="rounded-xl h-32 bg-slate-50 border border-dashed border-slate-200 flex flex-col items-center justify-center gap-1"><span class="material-symbols-outlined text-slate-300 text-[28px]">hide_image</span><p class="text-xs text-slate-400">No photo attached</p></div>`;
                return `
                  <div class="bg-white border border-blue-200 rounded-2xl shadow-sm overflow-hidden report-card" data-status="${statusKey}">
                    <div class="flex items-center justify-between px-5 py-4 border-b border-blue-100 bg-gradient-to-r from-blue-50/70 to-emerald-50/40">
                      <div>
                        <div class="flex items-center gap-2 flex-wrap">
                          <h2 class="text-base font-bold text-slate-900">${safeCat}</h2>
                          <span class="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">Synced with Supabase</span>
                        </div>
                        <p class="text-xs text-slate-500 mt-0.5 flex items-center gap-1"><span class="material-symbols-outlined text-[13px]">location_on</span>${safeAddr}</p>
                      </div>
                      <div class="text-right shrink-0">
                        <span class="inline-flex items-center gap-1.5 text-xs font-bold ${isDone ? 'text-green-700 bg-green-100' : 'text-blue-700 bg-blue-100'} px-2.5 py-1.5 rounded-full">${statusLabel}</span>
                        <p class="text-[11px] text-slate-400 mt-1.5 font-mono">ID: ${r.report_ref}</p>
                      </div>
                    </div>
                    <div class="p-5 grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                      <div>
                        <p class="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Description</p>
                        <p class="text-sm text-slate-700">${safeDesc}</p>
                        <p class="text-[11px] text-slate-400 mt-2">Severity: <strong class="uppercase">${r.severity}</strong> &bull; ${new Date(r.created_at).toLocaleString()}</p>
                      </div>
                      <div>${photoHtml}</div>
                    </div>
                  </div>
                `;
              }).join('');
            }
          }
        }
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

        const stats = await getDashboardStats();
        const statEls = document.querySelectorAll('.stat-card p.text-3xl');
        if (stats && statEls.length >= 3) {
          statEls[0].textContent = String(stats.totalReports);
          statEls[1].textContent = String(stats.resolved);
          statEls[2].textContent = String(stats.submitted + stats.inProgress);
        } else if (statEls.length >= 3) {
          statEls[0].textContent = '0';
          statEls[1].textContent = '0';
          statEls[2].textContent = '0';
        }
      }
    }

    // 5. Authority Portal: load live reports and persist verify/reject/close actions
    if (path.endsWith('authority.html')) {
      const session = typeof getSession === 'function' ? await getSession() : null;
      if (session) {
        const reports = await getAllReports();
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

    // 6. Maintenance & Audit Portal: persist crew work log and reinspection sign-off
    if (path.endsWith('maintenance.html')) {
      const session = typeof getSession === 'function' ? await getSession() : null;
      if (session) {
        const reports = await getAllReports();
        const activeReport = (reports && reports[0]) || null;
        if (activeReport) {
          window.__civicActiveReportId = activeReport.id;
        }
        document.querySelectorAll('button').forEach(btn => {
          if (btn.textContent.includes('Mark Maintenance Completed')) {
            btn.addEventListener('click', async () => {
              const targetId = window.__civicActiveReportId || sessionStorage.getItem('latestReportId');
              if (!targetId) return;
              const notes = document.getElementById('work-log')?.value || '';
              await createMaintenanceLog({
                reportId: targetId,
                assignedTo: session.user.id,
                crewName: 'Crew #4',
                repairType: 'Asphalt Patching',
                notes
              });
              await updateReportStatus(targetId, 'repaired');
            });
          }
          if (btn.textContent.includes('Complete Reinspection')) {
            btn.addEventListener('click', async () => {
              const targetId = window.__civicActiveReportId || sessionStorage.getItem('latestReportId');
              if (!targetId) return;
              await updateReportStatus(targetId, 'reinspected');
            });
          }
        });
      }
    }

    // 7. Admin Console: load queue & profiles and persist team assignment
    if (path.endsWith('admin.html')) {
      const session = typeof getSession === 'function' ? await getSession() : null;
      if (session) {
        const reports = await getAllReports();
        if (reports && reports.length > 0) {
          window.__civicActiveReportId = reports[0].id;
        }
        const assignForm = document.getElementById('assignment-form');
        if (assignForm) {
          assignForm.addEventListener('submit', async () => {
            const targetId = window.__civicActiveReportId || sessionStorage.getItem('latestReportId');
            if (!targetId) return;
            const authSelect = document.getElementById('authority-select');
            const crewName = authSelect ? authSelect.options[authSelect.selectedIndex]?.text : 'Assigned Authority';
            const notes = document.getElementById('assignment-notes')?.value || '';
            await createMaintenanceLog({
              reportId: targetId,
              assignedTo: session.user.id,
              crewName,
              repairType: 'Field Dispatch',
              notes
            });
            await updateReportStatus(targetId, 'assigned');
          });
        }
      }
    }
  } catch (err) {
    console.warn('Supabase page sync skipped:', err.message || err);
  }
});
