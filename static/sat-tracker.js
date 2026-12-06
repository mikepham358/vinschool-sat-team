/**
 * =========================================================================
 * VINSCHOOL SAT TEAM - REAL-TIME TELEMETRY & GOOGLE SHEETS TRACKER
 * Target Google Sheet: Vinschool SAT Team - Live Telemetry
 * Doc ID: 1ETvQI-xd8HUJlpI4xEO_SV8o2mjqkDckPFMKLhynquE
 * Sheet URL: https://docs.google.com/spreadsheets/d/1ETvQI-xd8HUJlpI4xEO_SV8o2mjqkDckPFMKLhynquE/edit
 * Privacy-by-Design (Luật BVDLCN 91/2025/QH15):
 *   - Strict Fail-Closed Consent Gate before any telemetry transmission
 *   - De-identified `campus` + `student_pseudonym` only (Zero Name / Zero Email)
 * Tác giả: Thầy Mike Pham & Antigravity AI
 * =========================================================================
 */
(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.SATTracker = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {

  const DEFAULT_TELEMETRY_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbx9XhNqKw2Hf4qrtdQkBFB9hFlyyZoaySrSTPX_Y1DkN-Mr1EA_CvMPl7lXZw-tUkfr/exec";
  const STORAGE_KEY_WEBHOOK = "vinschool_sat_telemetry_webhook_url";
  const STORAGE_KEY_SESSION = "vinschool_sat_telemetry_session_id";
  const STORAGE_KEY_CONSENT = "vinschool_sat_consent_v1";
  const STORAGE_KEY_PSEUDONYM = "vinschool_sat_pseudonym_v1";
  const STORAGE_KEY_PROFILE = "bluebook_global_student_profile_v1";
  const TARGET_SHEET_ID = "1ETvQI-xd8HUJlpI4xEO_SV8o2mjqkDckPFMKLhynquE";
  const TARGET_SHEET_URL = "https://docs.google.com/spreadsheets/d/1ETvQI-xd8HUJlpI4xEO_SV8o2mjqkDckPFMKLhynquE/edit?gid=473216962#gid=473216962";

  const CONSENT_LAW_REF = "91/2025/QH15";
  const CONSENT_POLICY_VERSION = "2026-01-bvdlcn-v1";
  const CAMPUS_PREFIX_MAP = {
    "Grand Park": "GP",
    "Star City": "SC"
  };

  let inMemoryConsent = null;
  let inMemoryPseudonym = null;

  function normalizeCampus(rawCampus) {
    if (!rawCampus || typeof rawCampus !== "string") return "";
    const cleaned = rawCampus.trim().toLowerCase().replace(/[\s_-]+/g, "");
    if (cleaned === "grandpark" || cleaned === "vinschoolgrandpark" || cleaned === "gp") {
      return "Grand Park";
    }
    if (cleaned === "starcity" || cleaned === "vinschoolstarcity" || cleaned === "sc") {
      return "Star City";
    }
    return "";
  }

  function getCampusPrefix(campus) {
    const normalized = normalizeCampus(campus);
    return CAMPUS_PREFIX_MAP[normalized] || "VS";
  }

  function getStoredCampus() {
    try {
      const appCampus = window.App && window.App.studentState && window.App.studentState.campus;
      const normApp = normalizeCampus(appCampus);
      if (normApp) return normApp;

      const rawProfile = localStorage.getItem(STORAGE_KEY_PROFILE);
      if (rawProfile) {
        const parsed = JSON.parse(rawProfile);
        const normProf = normalizeCampus(parsed && parsed.campus);
        if (normProf) return normProf;
      }

      const rawConsent = localStorage.getItem(STORAGE_KEY_CONSENT);
      if (rawConsent) {
        const parsedConsent = JSON.parse(rawConsent);
        const normCons = normalizeCampus(parsedConsent && parsedConsent.campus);
        if (normCons) return normCons;
      }
    } catch (e) {}
    return "";
  }

  function generateRandomSuffix(length = 6) {
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let result = "";
    try {
      if (typeof crypto !== "undefined" && crypto.getRandomValues) {
        const bytes = new Uint8Array(length);
        crypto.getRandomValues(bytes);
        for (let i = 0; i < length; i++) {
          result += alphabet[bytes[i] % alphabet.length];
        }
        return result;
      }
    } catch (e) {}
    for (let i = 0; i < length; i++) {
      result += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    return result;
  }

  function readPseudonymRecord() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_PSEUDONYM);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.suffix === "string" && /^[A-Z0-9]{4,12}$/.test(parsed.suffix)) {
          return parsed;
        }
      }
    } catch (e) {}
    if (inMemoryPseudonym && inMemoryPseudonym.suffix) {
      return inMemoryPseudonym;
    }
    return null;
  }

  function writePseudonymRecord(record) {
    inMemoryPseudonym = record;
    try {
      localStorage.setItem(STORAGE_KEY_PSEUDONYM, JSON.stringify(record));
    } catch (e) {}
  }

  /**
   * Returns a non-reversible de-identified student_pseudonym separated from PII:
   * Format: {GP|SC|VS}-STU-{6-char cryptographic suffix}
   */
  function getOrCreatePseudonym(explicitCampus) {
    const campus = normalizeCampus(explicitCampus) || getStoredCampus();
    const prefix = getCampusPrefix(campus);
    let rec = readPseudonymRecord();

    if (!rec) {
      rec = {
        suffix: generateRandomSuffix(6),
        campus: campus || "",
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      writePseudonymRecord(rec);
    } else if (campus && rec.campus !== campus) {
      rec = Object.assign({}, rec, {
        campus: campus,
        updated_at: new Date().toISOString()
      });
      writePseudonymRecord(rec);
    }

    return `${prefix}-STU-${rec.suffix}`;
  }

  function rotatePseudonym(explicitCampus) {
    const campus = normalizeCampus(explicitCampus) || getStoredCampus();
    const prefix = getCampusPrefix(campus);
    const rec = {
      suffix: generateRandomSuffix(6),
      campus: campus || "",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    writePseudonymRecord(rec);

    const nextCode = `${prefix}-STU-${rec.suffix}`;
    const consent = getConsentState();
    if (consent) {
      consent.student_pseudonym = nextCode;
      if (campus) consent.campus = campus;
      saveConsentState(consent);
    }
    return nextCode;
  }

  function getConsentState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_CONSENT);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          inMemoryConsent = parsed;
          return parsed;
        }
      }
    } catch (e) {}
    return inMemoryConsent;
  }

  function hasTelemetryConsent() {
    const c = getConsentState();
    if (!c || c.decided !== true) return false;
    if (c.law_ref !== CONSENT_LAW_REF) return false;
    if (c.local_acknowledged !== true) return false;
    if (c.telemetry_accepted !== true) return false;
    if (c.withdrawn_at) return false;

    if (c.age_group === "16_plus") return true;
    if (c.age_group === "under_16") {
      return c.child_consented === true && c.guardian_consented === true;
    }
    return false;
  }

  function saveConsentState(input) {
    const campus = normalizeCampus((input && input.campus) || getStoredCampus());
    const pseudonym = getOrCreatePseudonym(campus);
    const telemetryAccepted = Boolean(input && input.telemetry_accepted === true);
    const record = {
      decided: input && input.decided !== undefined ? Boolean(input.decided) : true,
      law_ref: CONSENT_LAW_REF,
      policy_version: CONSENT_POLICY_VERSION,
      local_acknowledged: Boolean(input && input.local_acknowledged),
      telemetry_accepted: telemetryAccepted,
      age_group: (input && (input.age_group === "16_plus" || input.age_group === "under_16")) ? input.age_group : "",
      child_consented: Boolean(input && input.child_consented),
      guardian_consented: Boolean(input && input.guardian_consented),
      campus: campus,
      student_pseudonym: pseudonym,
      decided_at: (input && input.decided_at) || new Date().toISOString(),
      withdrawn_at: telemetryAccepted ? null : (input && input.withdrawn_at) || null
    };
    inMemoryConsent = record;
    try {
      localStorage.setItem(STORAGE_KEY_CONSENT, JSON.stringify(record));
    } catch (e) {}
    return record;
  }

  function withdrawConsent() {
    const existing = getConsentState() || {};
    return saveConsentState({
      decided: true,
      local_acknowledged: existing.local_acknowledged !== false,
      telemetry_accepted: false,
      age_group: existing.age_group || "",
      child_consented: false,
      guardian_consented: false,
      campus: existing.campus || getStoredCampus(),
      decided_at: existing.decided_at || new Date().toISOString(),
      withdrawn_at: new Date().toISOString()
    });
  }

  function clearConsentState() {
    inMemoryConsent = null;
    inMemoryPseudonym = null;
    try {
      localStorage.removeItem(STORAGE_KEY_CONSENT);
      localStorage.removeItem(STORAGE_KEY_PSEUDONYM);
    } catch (e) {}
  }

  // Strip direct PII fields if accidentally passed in details
  const PII_KEYS = new Set(["student_name", "student_email", "email", "full_name", "fullname", "phone"]);
  function stripPiiDeep(value, depth = 0) {
    if (value === null || value === undefined || depth > 3) return value;
    if (Array.isArray(value)) {
      return value.map(item => stripPiiDeep(item, depth + 1));
    }
    if (typeof value === "object") {
      const clean = {};
      Object.keys(value).forEach(k => {
        if (!PII_KEYS.has(k.toLowerCase())) {
          clean[k] = stripPiiDeep(value[k], depth + 1);
        }
      });
      return clean;
    }
    return value;
  }

  function sanitizeDetails(details) {
    if (details === undefined || details === null) return "";
    if (typeof details === "object") {
      return JSON.stringify(stripPiiDeep(details));
    }
    return String(details);
  }

  // Generate or retrieve persistent Session ID for this tab session
  function getSessionId() {
    let sid = null;
    try {
      sid = sessionStorage.getItem(STORAGE_KEY_SESSION);
      if (!sid) {
        sid = "SAT_" + Date.now().toString(36).toUpperCase() + "_" + generateRandomSuffix(4);
        sessionStorage.setItem(STORAGE_KEY_SESSION, sid);
      }
    } catch (e) {
      sid = "SAT_SESSION";
    }
    return sid;
  }

  function getWebhookUrl() {
    try {
      return localStorage.getItem(STORAGE_KEY_WEBHOOK) || DEFAULT_TELEMETRY_WEBHOOK_URL;
    } catch (e) {
      return DEFAULT_TELEMETRY_WEBHOOK_URL;
    }
  }

  function setWebhookUrl(url) {
    try {
      if (url && typeof url === "string") {
        localStorage.setItem(STORAGE_KEY_WEBHOOK, url.trim());
      } else {
        localStorage.removeItem(STORAGE_KEY_WEBHOOK);
      }
    } catch (e) {}
  }

  function getDeviceInfo() {
    try {
      const ua = navigator.userAgent || "";
      let os = "Desktop";
      if (/iPad|iPhone|iPod/.test(ua)) os = "iOS";
      else if (/Android/.test(ua)) os = "Android";
      else if (/Macintosh|Mac OS X/.test(ua)) os = "macOS";
      else if (/Windows NT/.test(ua)) os = "Windows";

      let browser = "Browser";
      if (/Chrome|CriOS/.test(ua) && !/Edg/.test(ua)) browser = "Chrome";
      else if (/Safari/.test(ua) && !/Chrome/.test(ua)) browser = "Safari";
      else if (/Firefox/.test(ua)) browser = "Firefox";
      else if (/Edg/.test(ua)) browser = "Edge";

      return `${os} • ${browser}`;
    } catch (e) {
      return "Web Client";
    }
  }

  // Per-Question Stopwatch Engine
  const questionTimers = {};
  let currentActiveQuestionId = null;

  function startQuestionTimer(qid) {
    if (!qid) return;
    currentActiveQuestionId = String(qid);
    if (!questionTimers[currentActiveQuestionId]) {
      questionTimers[currentActiveQuestionId] = {
        start: Date.now(),
        lastAttempt: Date.now()
      };
    } else {
      questionTimers[currentActiveQuestionId].lastAttempt = Date.now();
    }
  }

  function getQuestionDuration(qid) {
    const id = String(qid || currentActiveQuestionId || "");
    if (!id || !questionTimers[id]) return 0;
    const now = Date.now();
    const elapsed = Math.max(1, Math.round((now - (questionTimers[id].lastAttempt || questionTimers[id].start)) / 1000));
    questionTimers[id].lastAttempt = now;
    return elapsed;
  }

  /**
   * Main telemetry track function
   * Fail-closed: strictly blocked unless Consent Gate (Luật BVDLCN 91/2025/QH15) is opted in.
   * Transmits ONLY de-identified campus + student_pseudonym (zero Name / zero Email).
   */
  function track(eventType, details = {}, extra = {}) {
    if (!hasTelemetryConsent()) {
      return false;
    }

    const webhookUrl = getWebhookUrl();
    if (!webhookUrl) return false;

    const app = window.App || {};
    const studentState = app.studentState || {};
    const consent = getConsentState() || {};
    const q = extra.question || app.currentQuestion || {};

    const campus = normalizeCampus(extra.campus || studentState.campus || consent.campus || getStoredCampus());
    const studentPseudonym = getOrCreatePseudonym(campus);

    let durationSeconds = 0;
    if (typeof extra.duration === "number" && extra.duration > 0) {
      durationSeconds = Math.round(extra.duration);
    } else if (eventType === "ANSWER_CHECK") {
      durationSeconds = getQuestionDuration(q.id);
      if (!durationSeconds && app.currentQuestionStartTime) {
        durationSeconds = Math.max(1, Math.round((Date.now() - app.currentQuestionStartTime) / 1000));
      }
    }

    const payload = {
      sheet_id: TARGET_SHEET_ID,
      session_id: getSessionId(),
      timestamp: new Date().toISOString(),
      campus: campus || "Unassigned",
      student_pseudonym: studentPseudonym,
      consent_ref: CONSENT_LAW_REF,
      consent_mode: consent.age_group || "",
      target_score: studentState.student_target || "",
      test_id: app.activeTestId || "oct-2026",
      module: q.module || q.module_code || app.activeModuleCode || "",
      question_number: q.q_label || (q.id ? `Câu ${q.q_number || q.id}` : ""),
      event_type: eventType,
      result: extra.result || "",
      details: sanitizeDetails(details),
      duration_seconds: durationSeconds,
      device: getDeviceInfo()
    };

    try {
      const blob = new Blob([JSON.stringify(payload)], { type: "text/plain;charset=UTF-8" });
      if (navigator.sendBeacon) {
        return navigator.sendBeacon(webhookUrl, blob);
      } else {
        fetch(webhookUrl, {
          method: "POST",
          mode: "no-cors",
          body: blob
        }).catch(() => {});
        return true;
      }
    } catch (err) {
      return false;
    }
  }

  /**
   * Test connection ping to verify Google Apps Script Webhook (de-identified admin check)
   */
  async function testPing(customUrl) {
    const url = customUrl || getWebhookUrl();
    if (!url) {
      return { success: false, message: "Chưa cấu hình URL Webhook Google Apps Script!" };
    }

    const campus = getStoredCampus() || "Grand Park";
    const payload = {
      sheet_id: TARGET_SHEET_ID,
      session_id: getSessionId(),
      timestamp: new Date().toISOString(),
      campus: campus,
      student_pseudonym: `${getCampusPrefix(campus)}-ADMIN-PING`,
      consent_ref: CONSENT_LAW_REF,
      target_score: "1600 (System Check)",
      test_id: "system-test",
      module: "Live-Check",
      question_number: "Ping #1",
      event_type: "SYSTEM_PING",
      result: "CONNECTED ✅",
      details: JSON.stringify({ message: "De-identified telemetry ping verified (Luật BVDLCN 91/2025/QH15)." }),
      duration_seconds: 0,
      device: getDeviceInfo()
    };

    try {
      const blob = new Blob([JSON.stringify(payload)], { type: "text/plain;charset=UTF-8" });
      if (navigator.sendBeacon) {
        navigator.sendBeacon(url, blob);
      } else {
        await fetch(url, {
          method: "POST",
          mode: "no-cors",
          body: blob
        });
      }
      return {
        success: true,
        message: "✅ Đã gửi tín hiệu Test thành công (chỉ kèm campus & mã giả danh)! Vui lòng kiểm tra dòng mới nhất trên Google Sheet."
      };
    } catch (e) {
      return {
        success: false,
        message: "❌ Không thể kết nối tới Webhook: " + (e.message || String(e))
      };
    }
  }

  // Auto-track PAGE_VIEW strictly ONLY if prior valid Opt-in Consent already exists
  if (typeof window !== "undefined") {
    window.addEventListener("DOMContentLoaded", () => {
      setTimeout(() => {
        if (hasTelemetryConsent()) {
          track("PAGE_VIEW", {
            href: window.location.pathname + window.location.search,
            screen_width: window.innerWidth,
            screen_height: window.innerHeight
          });
        }
      }, 500);
    });
  }

  return {
    track: track,
    testPing: testPing,
    getWebhookUrl: getWebhookUrl,
    setWebhookUrl: setWebhookUrl,
    getSessionId: getSessionId,
    startQuestionTimer: startQuestionTimer,
    getQuestionDuration: getQuestionDuration,
    normalizeCampus: normalizeCampus,
    getCampusPrefix: getCampusPrefix,
    getOrCreatePseudonym: getOrCreatePseudonym,
    rotatePseudonym: rotatePseudonym,
    getConsentState: getConsentState,
    saveConsentState: saveConsentState,
    withdrawConsent: withdrawConsent,
    clearConsentState: clearConsentState,
    hasTelemetryConsent: hasTelemetryConsent,
    CONSENT_LAW_REF: CONSENT_LAW_REF,
    CONSENT_POLICY_VERSION: CONSENT_POLICY_VERSION,
    TARGET_SHEET_ID: TARGET_SHEET_ID,
    TARGET_SHEET_URL: TARGET_SHEET_URL
  };
}));
