/** Persistent client state management (Theme, Language, Bookmarks, Checklist). */

const KEYS = {
  LANG: "pathsathi_lang",
  THEME: "pathsathi_theme",
  BOOKMARKS: "pathsathi_bookmarks",
  DOC_CHECKS: "pathsathi_doc_checks",
  ONBOARDING: "pathsathi_onboarding_dismissed",
  CACHE: "pathsathi_offline_cache",
  SEARCH_HISTORY: "pathsathi_search_history",
  PROFILE: "pathsathi_user_profile",
  LAST_SYNC: "pathsathi_last_sync",
  MAINTENANCE: "pathsathi_maintenance",
  TRACKED_DOCS: "pathsathi_tracked_docs",
  SEEN_UPDATES: "pathsathi_seen_updates",
  LAST_VIEWED_TICKER: "pathsathi_last_viewed_ticker",
};

const listeners = new Set();

function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors
  }
}

export const state = {
  lang: localStorage.getItem(KEYS.LANG) || "bn",
  theme: localStorage.getItem(KEYS.THEME) || "light",
  bookmarks: readJSON(KEYS.BOOKMARKS, []),
  docChecks: readJSON(KEYS.DOC_CHECKS, {}),
  onboardingDismissed: localStorage.getItem(KEYS.ONBOARDING) === "1",
  searchHistory: readJSON(KEYS.SEARCH_HISTORY, []),
  profile: readJSON(KEYS.PROFILE, {
    name: "",
    photoDataUrl: "",
    phone: "",
    city: "Dhaka",
  }),
  maintenanceRecords: readJSON(KEYS.MAINTENANCE, []),
  trackedDocuments: readJSON(KEYS.TRACKED_DOCS, []),
  seenUpdateIds: readJSON(KEYS.SEEN_UPDATES, []),
  lastViewedTicker: readJSON(KEYS.LAST_VIEWED_TICKER, null),
  isOnline: typeof window !== "undefined" && (location.hostname === "127.0.0.1" || location.hostname === "localhost")
    ? true
    : (typeof navigator !== "undefined" ? navigator.onLine !== false : true),
  lastSyncedAt: localStorage.getItem(KEYS.LAST_SYNC) || null,
  isOfflineCache: false,
  cacheTimestamp: null,
};

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function notify() {
  listeners.forEach((fn) => fn(state));
}

export function setLang(lang) {
  state.lang = lang === "en" ? "en" : "bn";
  localStorage.setItem(KEYS.LANG, state.lang);
  document.documentElement.setAttribute("lang", state.lang);
  notify();
}

export function resolveTheme(themePref) {
  if (themePref === "system") {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }
  return themePref === "dark" ? "dark" : "light";
}

export function applyTheme(themePref) {
  const resolved = resolveTheme(themePref);
  document.documentElement.setAttribute("data-theme", resolved);
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", resolved === "dark" ? "#0b1120" : "#047857");
  }
}

export function setTheme(themePref) {
  const valid = ["light", "dark", "system"].includes(themePref) ? themePref : "light";
  state.theme = valid;
  localStorage.setItem(KEYS.THEME, valid);
  applyTheme(valid);
  notify();
}

export function toggleQuickTheme() {
  const currentResolved = resolveTheme(state.theme);
  setTheme(currentResolved === "dark" ? "light" : "dark");
}

export function toggleBookmark(lawId) {
  const exists = state.bookmarks.includes(lawId);
  state.bookmarks = exists
    ? state.bookmarks.filter((id) => id !== lawId)
    : [...state.bookmarks, lawId];
  writeJSON(KEYS.BOOKMARKS, state.bookmarks);
  notify();
  return !exists;
}

export function isBookmarked(lawId) {
  return state.bookmarks.includes(lawId);
}

export function toggleDocCheck(docKey) {
  state.docChecks = {
    ...state.docChecks,
    [docKey]: !state.docChecks[docKey],
  };
  writeJSON(KEYS.DOC_CHECKS, state.docChecks);
  notify();
}

export function dismissOnboarding() {
  state.onboardingDismissed = true;
  localStorage.setItem(KEYS.ONBOARDING, "1");
  notify();
}

export function saveOfflineSnapshot(key, payload) {
  const all = readJSON(KEYS.CACHE, {});
  all[key] = {
    data: payload,
    cachedAt: new Date().toISOString().slice(0, 10),
  };
  writeJSON(KEYS.CACHE, all);
}

export function loadOfflineSnapshot(key) {
  const all = readJSON(KEYS.CACHE, {});
  return all[key] || null;
}

export function pushSearchHistory(query) {
  const clean = (query || "").trim();
  if (!clean) return;
  const next = [clean, ...state.searchHistory.filter((q) => q.toLowerCase() !== clean.toLowerCase())].slice(0, 6);
  state.searchHistory = next;
  writeJSON(KEYS.SEARCH_HISTORY, next);
}

export function saveProfile(nextProfile) {
  state.profile = {
    ...state.profile,
    ...nextProfile,
  };
  writeJSON(KEYS.PROFILE, state.profile);
  notify();
}

export function clearSearchHistory() {
  state.searchHistory = [];
  writeJSON(KEYS.SEARCH_HISTORY, []);
  notify();
}

export function markSyncedNow() {
  const now = new Date().toISOString();
  state.lastSyncedAt = now;
  try {
    localStorage.setItem(KEYS.LAST_SYNC, now);
  } catch {
    // ignore
  }
}

export function saveMaintenanceRecord(record) {
  const exists = state.maintenanceRecords.some((r) => r.id === record.id);
  state.maintenanceRecords = exists
    ? state.maintenanceRecords.map((r) => (r.id === record.id ? record : r))
    : [record, ...state.maintenanceRecords];
  writeJSON(KEYS.MAINTENANCE, state.maintenanceRecords);
  notify();
}

export function deleteMaintenanceRecord(id) {
  state.maintenanceRecords = state.maintenanceRecords.filter((r) => r.id !== id);
  writeJSON(KEYS.MAINTENANCE, state.maintenanceRecords);
  notify();
}

export function saveTrackedDocument(doc) {
  const exists = state.trackedDocuments.some((d) => d.id === doc.id);
  state.trackedDocuments = exists
    ? state.trackedDocuments.map((d) => (d.id === doc.id ? doc : d))
    : [doc, ...state.trackedDocuments];
  writeJSON(KEYS.TRACKED_DOCS, state.trackedDocuments);
  notify();
}

export function deleteTrackedDocument(id) {
  state.trackedDocuments = state.trackedDocuments.filter((d) => d.id !== id);
  writeJSON(KEYS.TRACKED_DOCS, state.trackedDocuments);
  notify();
}

export function markUpdatesSeen(ids) {
  const merged = Array.from(new Set([...(state.seenUpdateIds || []), ...(ids || [])]));
  state.seenUpdateIds = merged;
  writeJSON(KEYS.SEEN_UPDATES, merged);
}

export function recordLastViewedInfo(info) {
  if (!info || (!info.titleBn && !info.titleEn)) return;
  state.lastViewedTicker = info;
  writeJSON(KEYS.LAST_VIEWED_TICKER, info);
}

// Listen for system theme changes when user selected 'system'
if (window.matchMedia) {
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if (state.theme === "system") {
      applyTheme("system");
      notify();
    }
  });
}
