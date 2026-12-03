/** Application Bootstrap for PathSathi BD Frontend. */

import { closeMoreSheet, refreshOfflineBannerDom, renderShell, showToast } from "./components/navbar.js";
import { openGlobalSearch } from "./components/searchModal.js";
import { t } from "./i18n.js";
import { getRouteName, ROUTES } from "./router.js";
import { applyTheme, state, subscribe } from "./state.js";

async function renderCurrentRoute() {
  const route = getRouteName();
  renderShell(route, (q = "") => openGlobalSearch(typeof q === "string" ? q : ""));

  const main = document.getElementById("main-content");
  if (!main) return;

  main.innerHTML = `
    <div class="loading-shell" role="status" aria-live="polite">
      <div class="spinner"></div>
      <p>${t("loading")}</p>
    </div>
  `;

  try {
    const handler = ROUTES[route] || ROUTES.home;
    await handler(main);
    window.scrollTo({ top: 0, behavior: "instant" });
  } catch (err) {
    console.error("Route render error:", err);
    main.innerHTML = `
      <div class="card" style="text-align:center;padding:2.5rem 1.5rem;">
        <h2>${t("errorLoad")}</h2>
        <p style="font-size:0.86rem;color:var(--text-muted);">${err?.message || ""}</p>
        <button type="button" class="btn btn-primary" id="retry-route-btn">${t("retry")}</button>
      </div>
    `;
    document.getElementById("retry-route-btn")?.addEventListener("click", renderCurrentRoute);
  }
}

function init() {
  applyTheme(state.theme);
  document.documentElement.setAttribute("lang", state.lang);

  // Register PWA Service Worker & check for updates so stale caches clear immediately
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker
      .register("./sw.js?v=4")
      .then((reg) => reg.update().catch(() => {}))
      .catch(() => {});
  }

  window.addEventListener("hashchange", () => {
    closeMoreSheet();
    renderCurrentRoute();
  });

  // Feature 02: Smart online/offline reactive listeners
  window.addEventListener("offline", () => {
    state.isOnline = false;
    refreshOfflineBannerDom();
  });
  window.addEventListener("online", () => {
    state.isOnline = true;
    state.isOfflineCache = false;
    refreshOfflineBannerDom();
    showToast(t("onlineRestoredToast"));
  });

  // Re-render current view cleanly whenever language, theme, or profile changes
  let prevLang = state.lang;
  let prevTheme = state.theme;
  let prevProfile = JSON.stringify(state.profile);
  subscribe((next) => {
    const nextProf = JSON.stringify(next.profile);
    if (next.lang !== prevLang || next.theme !== prevTheme || nextProf !== prevProfile) {
      prevLang = next.lang;
      prevTheme = next.theme;
      prevProfile = nextProf;
      renderCurrentRoute();
    }
  });

  // Keyboard shortcut Ctrl/Cmd + K for search
  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openGlobalSearch("");
    }
  });

  renderCurrentRoute();
}

init();
