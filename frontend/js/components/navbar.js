/** Navigation Shell: Header (with Notification Count), Smart Offline Status, 4-Tab Nav & Breaking-News Ticker Footer. */

import { api } from "../api.js";
import { pick, t } from "../i18n.js";
import { icon } from "../icons.js";
import { markUpdatesSeen, resolveTheme, setLang, state, toggleQuickTheme } from "../state.js";

let cachedUpdatesList = [];

export function showToast(message) {
  const root = document.getElementById("toast-root");
  if (!root) return;
  const el = document.createElement("div");
  el.className = "toast-item";
  el.textContent = message;
  root.appendChild(el);
  setTimeout(() => {
    el.remove();
  }, 2600);
}

export function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return t("greetingMorning");
  if (hour >= 12 && hour < 17) return t("greetingAfternoon");
  if (hour >= 17 && hour < 21) return t("greetingEvening");
  return t("greetingNight");
}

function getSubpageTitle(route) {
  const map = {
    laws: t("lawsHubTitle"),
    garage: t("garageHubTitle"),
    motorcycle: t("tileBikeLaw"),
    car: t("tileCarLaw"),
    rules: t("tileTrafficRules"),
    signs: t("tileRoadSigns"),
    license: t("tileLicense"),
    documents: t("tileDocuments"),
    "doc-tracker": t("docTrackerTitle"),
    maintenance: t("maintTitle"),
    updates: t("updatesTitle"),
    roadside: t("roadsideTitle"),
    penalties: t("tilePenalties"),
    emergency: t("emergencyCenterTitle"),
    bookmarks: t("tileBookmarks"),
    about: t("tileSources"),
    map: t("liveMapTitle"),
    profile: t("profileTitle"),
  };
  return map[route] || t("brandName");
}

function activeTabForRoute(route) {
  if (route === "home") return "home";
  if (["map", "roadside"].includes(route)) return "map";
  if (["garage", "maintenance", "doc-tracker", "documents"].includes(route)) return "garage";
  if (["profile", "bookmarks"].includes(route)) return "profile";
  return "home";
}

function computeUnreadUpdates(list) {
  const seen = new Set(state.seenUpdateIds || []);
  return (list || []).filter((u) => !seen.has(u.id));
}

function buildTickerHeadlineText(updatesList) {
  const items = [];
  if (state.lastViewedTicker) {
    const lvTitle = pick(state.lastViewedTicker, "titleBn", "titleEn");
    if (lvTitle) {
      items.push(`${state.lang === "bn" ? "সর্বশেষ পঠিত:" : "Last Viewed:"} ${lvTitle}`);
    }
  }
  (updatesList || []).slice(0, 4).forEach((u) => {
    items.push(`${pick(u, "titleBn", "titleEn")} (${u.publicationDate})`);
  });
  if (!items.length) {
    items.push(t("updatesSub"));
  }
  return items.join("   •   ");
}

function updateNotifAndTickerDom(updatesList) {
  cachedUpdatesList = updatesList || [];
  const unread = computeUnreadUpdates(cachedUpdatesList);
  const badgeEl = document.getElementById("header-notif-badge");
  if (badgeEl) {
    if (unread.length > 0) {
      badgeEl.textContent = unread.length > 9 ? "9+" : String(unread.length);
      badgeEl.style.display = "inline-block";
    } else {
      badgeEl.style.display = "none";
    }
  }

  const trackEl = document.getElementById("footer-ticker-track");
  if (trackEl) {
    const text = buildTickerHeadlineText(cachedUpdatesList);
    trackEl.innerHTML = `<span>${text}</span><span>${text}</span>`;
  }
}

export function renderShell(currentRoute) {
  document.title = `${t("brandName")} — ${t("brandSub")}`;
  const header = document.getElementById("app-header");
  const bottomNav = document.getElementById("mobile-bottom-nav");
  const footer = document.getElementById("app-footer");
  const main = document.getElementById("main-content");
  const skipLink = document.getElementById("skip-to-content");
  if (skipLink) skipLink.textContent = t("skipToContent");

  const resolvedTheme = resolveTheme(state.theme);
  const themeIcon = resolvedTheme === "dark" ? icon("sun", 18) : icon("moon", 18);
  const isHome = currentRoute === "home";
  const activeTab = activeTabForRoute(currentRoute);

  if (main) {
    main.classList.toggle("subpage-pad", !isHome && currentRoute !== "map");
    main.classList.toggle("map-fullbleed", currentRoute === "map");
  }

  const desktopNavHtml = `
    <nav class="desktop-inline-nav" aria-label="Primary Navigation">
      <a href="#home" class="desktop-pill-link ${activeTab === "home" ? "active" : ""}">${icon("home", 15)} ${t("navHome")}</a>
      <a href="#map" class="desktop-pill-link ${activeTab === "map" ? "active" : ""}">${icon("mapPin", 15)} ${t("navMap")}</a>
      <a href="#garage" class="desktop-pill-link ${activeTab === "garage" ? "active" : ""}">${icon("car", 15)} ${t("navGarage")}</a>
      <a href="#profile" class="desktop-pill-link ${activeTab === "profile" ? "active" : ""}">${icon("user", 15)} ${t("navProfile")}</a>
    </nav>
  `;

  const unreadCount = computeUnreadUpdates(cachedUpdatesList).length;
  const headerControlsHtml = `
    <div class="header-circle-actions">
      <button type="button" class="header-circle-btn" id="header-lang-btn" title="${t("langToggleTitle")}" aria-label="${t("langToggleTitle")}">
        ${t("langToggleLabel")}
      </button>
      <button type="button" class="header-circle-btn" id="header-notif-btn" title="${t("notifTitle")}" aria-label="${t("notifTitle")}">
        ${icon("bell", 18)}
        <span class="notif-badge-dot" id="header-notif-badge" style="display:${unreadCount > 0 ? "inline-block" : "none"};">${unreadCount > 9 ? "9+" : unreadCount}</span>
      </button>
      <button type="button" class="header-circle-btn" id="header-theme-btn" aria-label="${t("themeLabel")}">
        ${themeIcon}
      </button>
    </div>
  `;

  if (isHome) {
    header.className = "app-header home-banner-header";
    const userName = state.profile?.name?.trim() || t("defaultProfileName");
    const photo = state.profile?.photoDataUrl;
    const greeting = getTimeGreeting();

    header.innerHTML = `
      <div class="app-header-row">
        <a href="#profile" class="header-user-block" aria-label="${t("navProfile")}">
          <span class="header-avatar-circle">
            ${
              photo
                ? `<img src="${photo}" alt="${userName}" style="width:100%;height:100%;object-fit:cover;" />`
                : icon("user", 22)
            }
          </span>
          <span class="header-user-meta">
            <span class="header-brand-row">
              <span class="brand-italic-wordmark" id="brand-wordmark"><em>${t("brandName")}</em></span>
              <span class="header-greeting-chip">${greeting}</span>
            </span>
            <span class="header-user-name-row">
              <span class="header-user-name">${userName}</span>
              <span style="color:rgba(110,231,183,0.92);display:inline-flex;flex-shrink:0;">${icon("shieldCheck", 14)}</span>
            </span>
          </span>
        </a>

        ${desktopNavHtml}

        ${headerControlsHtml}
      </div>
    `;
  } else {
    header.className = "app-header subpage-header";
    header.innerHTML = `
      <div class="app-header-row">
        <div style="display:flex;align-items:center;gap:0.65rem;min-width:0;">
          <button type="button" class="header-circle-btn" id="header-back-btn" aria-label="${t("navHome")}">
            ${icon("arrowLeft", 18)}
          </button>
          <strong style="color:#ffffff;font-size:1.02rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
            ${getSubpageTitle(currentRoute)}
          </strong>
        </div>

        ${desktopNavHtml}

        ${headerControlsHtml}
      </div>
    `;
  }

  // 4 Primary Navigation Tabs: Home | Map | Garage | Profile
  bottomNav.innerHTML = `
    <a href="#home" class="bottom-nav-btn ${activeTab === "home" ? "active" : ""}">
      ${icon("home", 20, activeTab === "home")}<span>${t("navHome")}</span>
    </a>
    <a href="#map" class="bottom-nav-btn ${activeTab === "map" ? "active" : ""}">
      ${icon("mapPin", 20)}<span>${t("navMap")}</span>
    </a>
    <a href="#garage" class="bottom-nav-btn ${activeTab === "garage" ? "active" : ""}">
      ${icon("car", 20)}<span>${t("navGarage")}</span>
    </a>
    <a href="#profile" class="bottom-nav-btn ${activeTab === "profile" ? "active" : ""}">
      ${icon("user", 20, activeTab === "profile")}<span>${t("navProfile")}</span>
    </a>
  `;

  if (isHome) {
    footer.style.display = "";
    const tickerText = buildTickerHeadlineText(cachedUpdatesList);
    const tickerTargetHref = state.lastViewedTicker?.route || "#updates";

    footer.innerHTML = `
      <div class="footer-inner footer-compact-grid">
        <!-- Breaking-News Rolling Ticker Box ("সর্বশেষ আপডেট") — Home Only -->
        <a href="${tickerTargetHref}" class="news-ticker-card" id="footer-breaking-ticker" aria-label="${t("tickerLabel")}">
          <div class="news-ticker-head">
            <span class="news-ticker-pill">
              <span class="news-ticker-dot"></span>
              ${t("tickerLabel")}
            </span>
            <span style="font-size:0.74rem;color:var(--text-muted);">
              ${state.lang === "bn" ? "সর্বশেষ পঠিত ও যাচাইকৃত তথ্য" : "Latest Updates & Offline Info"}
            </span>
          </div>
          <div class="ticker-viewport">
            <div class="ticker-track" id="footer-ticker-track">
              <span>${tickerText}</span>
              <span>${tickerText}</span>
            </div>
          </div>
        </a>

        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.6rem;font-size:0.78rem;">
          <span>${t("footerCopyright")}</span>
          <div style="display:flex;flex-wrap:wrap;gap:0.9rem;">
            <a href="#about">${t("navAbout")}</a>
            <a href="#updates">${t("updatesTitle")}</a>
            <a href="#roadside">${t("roadsideTitle")}</a>
            <a href="#emergency">${t("navEmergency")}</a>
          </div>
        </div>
      </div>
    `;
  } else {
    footer.innerHTML = "";
    footer.style.display = "none";
  }

  document.getElementById("header-back-btn")?.addEventListener("click", () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      window.location.hash = "#home";
    }
  });

  document.getElementById("header-lang-btn")?.addEventListener("click", () => {
    setLang(state.lang === "bn" ? "en" : "bn");
  });

  document.getElementById("header-notif-btn")?.addEventListener("click", () => {
    if (cachedUpdatesList.length) {
      markUpdatesSeen(cachedUpdatesList.map((u) => u.id));
    }
    const badgeEl = document.getElementById("header-notif-badge");
    if (badgeEl) badgeEl.style.display = "none";
    window.location.hash = "#updates";
  });

  document.getElementById("header-theme-btn")?.addEventListener("click", () => {
    toggleQuickTheme();
  });

  // Non-blocking sync of latest updates for Notification count & Ticker
  api.getUpdates().then(updateNotifAndTickerDom).catch(() => {});
}

export function closeMoreSheet() {
  const root = document.getElementById("more-sheet-root");
  if (root) root.innerHTML = "";
}

/** Feature 02: Smart Offline Warning Banner (rendered ONLY when actually offline or using offline cache). */
export function renderOfflineBanner() {
  const show = state.isOnline === false || state.isOfflineCache === true;
  if (!show) return '<div id="smart-offline-banner-mount"></div>';
  const syncText = state.lastSyncedAt
    ? ` • ${t("lastSyncedLabel")} ${state.lastSyncedAt.slice(0, 10)}`
    : "";
  return `
    <div id="smart-offline-banner-mount">
      <div class="smart-offline-banner" role="status" aria-live="polite">
        <span style="flex-shrink:0;display:inline-flex;">${icon("wifiOff", 18)}</span>
        <span>
          <strong>${t("offlineBannerMsg")}</strong>
          <span style="opacity:0.85;font-size:0.8rem;display:block;">
            ${t("cachedLegalNote")} ${state.cacheTimestamp || "2026-12-01"}${syncText}
          </span>
        </span>
      </div>
    </div>
  `;
}

export function refreshOfflineBannerDom() {
  const mount = document.getElementById("smart-offline-banner-mount");
  if (!mount) return;
  const wrapper = document.createElement("div");
  wrapper.innerHTML = renderOfflineBanner();
  const nextNode = wrapper.firstElementChild;
  if (nextNode) mount.replaceWith(nextNode);
}
