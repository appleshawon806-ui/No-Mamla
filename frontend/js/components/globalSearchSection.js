/** Feature 01: Full-Width Global Smart Search Bar with Highlighting, Keyboard Nav, Voice & History. */

import { api } from "../api.js";
import { pick, t } from "../i18n.js";
import { icon } from "../icons.js";
import { clearSearchHistory, pushSearchHistory, state } from "../state.js";
import { showToast } from "./navbar.js";

const EXAMPLE_QUERIES_BN = [
  "হেলমেট আইন",
  "Helmet Rules",
  "Yamaha R15 V4",
  "ড্রাইভিং লাইসেন্স",
  "Tax Token",
  "গাড়ির কাগজ",
  "Speed Limit",
  "999",
];

const EXAMPLE_QUERIES_EN = [
  "Helmet Rules",
  "হেলমেট আইন",
  "Yamaha R15 V4",
  "Driving License",
  "Tax Token",
  "Vehicle Documents",
  "Speed Limit",
  "Emergency Number",
];

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function highlightText(text, query) {
  const safe = escapeHtml(text);
  const q = (query || "").trim();
  if (!q || q.length < 2) return safe;
  try {
    const escRe = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return safe.replace(new RegExp(`(${escRe})`, "gi"), '<mark class="search-hl">$1</mark>');
  } catch {
    return safe;
  }
}

export function renderGlobalSearchSection(mountEl, onJumpDestination = () => {}) {
  if (!mountEl) return;

  let isOpen = false;
  let activeFilter = "";
  let debounceTimer = null;
  let focusedIndex = -1;

  mountEl.innerHTML = `
    <div class="smart-search-wrap" id="smart-search-wrap">
      <form class="smart-search-bar" id="home-smart-search-form" role="search">
        <span class="smart-search-icon">${icon("search", 19)}</span>
        <input
          type="search"
          id="bottom-search-input"
          value=""
          placeholder="${t("smartSearchPlaceholder")}"
          aria-label="${t("smartSearchPlaceholder")}"
          autocomplete="off"
        />
        <button type="button" class="smart-search-action" id="clear-smart-search" style="display:none;" aria-label="${t("clearSearchBtn")}" title="${t("clearSearchBtn")}">
          ${icon("x", 16)}
        </button>
        <button type="button" class="smart-search-action" id="voice-smart-search" aria-label="${t("voiceSearchBtn")}" title="${t("voiceSearchBtn")}">
          ${icon("mic", 17)}
        </button>
      </form>

      <div class="search-dropdown-panel" id="search-dropdown-panel" style="display:none;" role="region" aria-label="${t("searchAnythingTitle")}">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;margin-bottom:0.6rem;">
          <div class="filter-scroll" id="bottom-search-filters" style="flex:1;">
            <button type="button" class="filter-pill active" data-bfilter="">${t("searchCatAll")}</button>
            <button type="button" class="filter-pill" data-bfilter="motorcycle">${t("searchCatLawsBike")}</button>
            <button type="button" class="filter-pill" data-bfilter="car">${t("searchCatLawsCar")}</button>
            <button type="button" class="filter-pill" data-bfilter="common">${t("searchCatCommon")}</button>
            <button type="button" class="filter-pill" data-bfilter="signs">${t("searchCatSigns")}</button>
            <button type="button" class="filter-pill" data-bfilter="guides">${t("searchCatGuides")}</button>
            <button type="button" class="filter-pill" data-bfilter="documents">${t("searchCatDocs")}</button>
            <button type="button" class="filter-pill" data-bfilter="updates">${t("searchCatUpdates")}</button>
            <button type="button" class="filter-pill" data-bfilter="vehicles">${t("searchCatVehicles")}</button>
            <button type="button" class="filter-pill" data-bfilter="maintenance">${t("searchCatMaintenance")}</button>
            <button type="button" class="filter-pill" data-bfilter="emergency">${t("searchCatEmergency")}</button>
          </div>
          <button type="button" class="icon-btn" id="close-search-dropdown" aria-label="${t("close")}">${icon("x", 16)}</button>
        </div>

        <div id="bottom-search-results"></div>
      </div>
    </div>
  `;

  const input = document.getElementById("bottom-search-input");
  const clearBtn = document.getElementById("clear-smart-search");
  const voiceBtn = document.getElementById("voice-smart-search");
  const panelEl = document.getElementById("search-dropdown-panel");
  const resultsEl = document.getElementById("bottom-search-results");

  function openPanel() {
    if (!isOpen) {
      isOpen = true;
      panelEl.style.display = "block";
    }
  }

  function closePanel() {
    isOpen = false;
    focusedIndex = -1;
    panelEl.style.display = "none";
  }

  function renderSuggestions() {
    const examples = state.lang === "bn" ? EXAMPLE_QUERIES_BN : EXAMPLE_QUERIES_EN;
    const historyHtml = state.searchHistory.length
      ? `
        <div style="margin-bottom:0.75rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:0.35rem;">
            <span style="font-size:0.76rem;font-weight:700;color:var(--text-muted);">${t("searchHistoryLabel")}</span>
            <button type="button" class="btn btn-secondary btn-sm" id="clear-history-btn" style="padding:0.2rem 0.55rem;font-size:0.72rem;">${t("clearHistoryBtn")}</button>
          </div>
          <div class="chip-row">
            ${state.searchHistory
              .map((h) => `<button type="button" class="filter-pill bottom-sug-btn" data-bq="${escapeHtml(h)}">${escapeHtml(h)}</button>`)
              .join("")}
          </div>
        </div>`
      : "";

    resultsEl.innerHTML = `
      ${historyHtml}
      <div style="font-size:0.76rem;font-weight:700;color:var(--text-muted);margin-bottom:0.45rem;">
        ${t("searchSuggestionsLabel")}
      </div>
      <div class="chip-row">
        ${examples
          .map((q) => `<button type="button" class="filter-pill bottom-sug-btn" data-bq="${escapeHtml(q)}">${escapeHtml(q)}</button>`)
          .join("")}
      </div>
    `;

    document.getElementById("clear-history-btn")?.addEventListener("click", () => {
      clearSearchHistory();
      renderSuggestions();
    });

    resultsEl.querySelectorAll(".bottom-sug-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const q = btn.getAttribute("data-bq");
        input.value = q;
        clearBtn.style.display = "grid";
        executeSearch(q, true);
      });
    });
  }

  async function executeSearch(q, saveHist = false) {
    const clean = (q || "").trim();
    focusedIndex = -1;
    clearBtn.style.display = clean ? "grid" : "none";

    if (!clean && !activeFilter) {
      renderSuggestions();
      return;
    }
    if (saveHist && clean) pushSearchHistory(clean);

    resultsEl.innerHTML = `<div style="padding:1rem;text-align:center;color:var(--text-muted);">${t("loading")}</div>`;
    try {
      const data = await api.searchGlobal(clean, activeFilter);
      const cards = [];

      (data.vehicles || []).forEach((v) => {
        cards.push(`
          <a href="#garage" class="card card-interactive search-nav-item" style="display:block;text-decoration:none;padding:0.8rem;">
            <div class="chip-row" style="margin-bottom:0.25rem;">
              <span class="badge badge-emerald">${t("searchCatVehicles")}</span>
              <span class="badge badge-neutral">${v.year}</span>
            </div>
            <div style="font-weight:700;color:var(--text-primary);">${highlightText(`${v.brand} ${v.model}`, clean)}</div>
            <div style="font-size:0.8rem;color:var(--text-muted);">${escapeHtml(v.colorName)}${v.engineCc ? ` • ${v.engineCc} CC` : ""}</div>
          </a>
        `);
      });

      (data.guides || []).forEach((g) => {
        cards.push(`
          <a href="${g.route}" class="card card-interactive search-nav-item" style="display:block;text-decoration:none;padding:0.8rem;">
            <div class="chip-row" style="margin-bottom:0.25rem;">
              <span class="badge badge-teal">${t("searchCatGuides")}</span>
            </div>
            <div style="font-weight:700;color:var(--text-primary);">${highlightText(pick(g, "titleBn", "titleEn"), clean)}</div>
            <div style="font-size:0.8rem;color:var(--text-secondary);">${highlightText(pick(g, "descBn", "descEn"), clean)}</div>
          </a>
        `);
      });

      (data.laws || []).forEach((l) => {
        const route = l.vehicleType === "motorcycle" ? "#motorcycle" : l.vehicleType === "car" ? "#car" : "#rules";
        const catBadge =
          l.vehicleType === "motorcycle"
            ? t("searchCatLawsBike")
            : l.vehicleType === "car"
            ? t("searchCatLawsCar")
            : t("searchCatCommon");
        const isSaved = (state.bookmarks || []).includes(l.id);
        const primaryTitle = pick(l, "titleBn", "titleEn");
        const altTitle = state.lang === "bn" ? l.titleEn : l.titleBn;
        const showAlt = clean && !primaryTitle.toLowerCase().includes(clean.toLowerCase()) && altTitle.toLowerCase().includes(clean.toLowerCase());
        cards.push(`
          <a href="${route}" class="card card-interactive search-nav-item" style="display:block;text-decoration:none;padding:0.8rem;">
            <div class="chip-row" style="margin-bottom:0.25rem;">
              <span class="badge badge-emerald">${catBadge}</span>
              <span class="badge badge-neutral">${escapeHtml(l.sectionNumber)}</span>
              ${isSaved ? `<span class="badge badge-amber">${t("navBookmarks")}</span>` : ""}
            </div>
            <div style="font-weight:700;color:var(--text-primary);margin-bottom:0.15rem;font-size:0.92rem;">${highlightText(primaryTitle, clean)}</div>
            ${showAlt ? `<div style="font-size:0.76rem;color:var(--text-muted);margin-bottom:0.15rem;">${highlightText(altTitle, clean)}</div>` : ""}
            <div style="font-size:0.8rem;color:var(--text-secondary);">${highlightText(pick(l, "descriptionBn", "descriptionEn").slice(0, 125) + "...", clean)}</div>
          </a>
        `);
      });

      (data.signs || []).forEach((s) => {
        cards.push(`
          <a href="#signs" class="card card-interactive search-nav-item" style="display:block;text-decoration:none;padding:0.8rem;">
            <div class="chip-row" style="margin-bottom:0.25rem;">
              <span class="badge badge-teal">${t("searchCatSigns")}</span>
              <span class="badge badge-neutral">${escapeHtml(s.code)}</span>
            </div>
            <div style="font-weight:700;color:var(--text-primary);font-size:0.92rem;">${highlightText(pick(s, "titleBn", "titleEn"), clean)}</div>
            <div style="font-size:0.8rem;color:var(--text-secondary);">${highlightText(pick(s, "purposeBn", "purposeEn"), clean)}</div>
          </a>
        `);
      });

      (data.updates || []).forEach((u) => {
        cards.push(`
          <a href="#updates" class="card card-interactive search-nav-item" style="display:block;text-decoration:none;padding:0.8rem;">
            <div class="chip-row" style="margin-bottom:0.25rem;">
              <span class="badge badge-teal">${t("searchCatUpdates")}</span>
              <span class="badge badge-neutral">${escapeHtml(u.publicationDate)}</span>
            </div>
            <div style="font-weight:700;color:var(--text-primary);font-size:0.92rem;">${highlightText(pick(u, "titleBn", "titleEn"), clean)}</div>
            <div style="font-size:0.8rem;color:var(--text-secondary);">${highlightText(pick(u, "summaryBn", "summaryEn"), clean)}</div>
          </a>
        `);
      });

      (data.trackedDocs || []).forEach((d) => {
        cards.push(`
          <a href="#doc-tracker" class="card card-interactive search-nav-item" style="display:block;text-decoration:none;padding:0.8rem;">
            <div class="chip-row" style="margin-bottom:0.25rem;">
              <span class="badge badge-amber">${t("searchCatDocs")}</span>
              <span class="badge badge-neutral">${escapeHtml(d.expiryDate)}</span>
            </div>
            <div style="font-weight:700;color:var(--text-primary);font-size:0.92rem;">${highlightText(d.name, clean)}</div>
          </a>
        `);
      });

      (data.maintenance || []).forEach((m) => {
        cards.push(`
          <a href="#maintenance" class="card card-interactive search-nav-item" style="display:block;text-decoration:none;padding:0.8rem;">
            <div class="chip-row" style="margin-bottom:0.25rem;">
              <span class="badge badge-neutral">${t("searchCatMaintenance")}</span>
              <span class="badge badge-neutral">${escapeHtml(m.serviceDate)}</span>
            </div>
            <div style="font-weight:700;color:var(--text-primary);font-size:0.92rem;">${highlightText(m.category, clean)}</div>
            <div style="font-size:0.8rem;color:var(--text-secondary);">${highlightText(m.description || "", clean)}</div>
          </a>
        `);
      });

      (data.emergency || []).forEach((e) => {
        cards.push(`
          <a href="#emergency" class="card card-interactive search-nav-item" style="display:block;text-decoration:none;padding:0.8rem;">
            <div class="chip-row" style="margin-bottom:0.25rem;">
              <span class="badge badge-red">${t("searchCatEmergency")} • ${escapeHtml(e.phone)}</span>
            </div>
            <div style="font-weight:700;color:var(--text-primary);font-size:0.92rem;">${highlightText(pick(e, "nameBn", "nameEn"), clean)}</div>
            <div style="font-size:0.8rem;color:var(--text-secondary);">${highlightText(pick(e, "descriptionBn", "descriptionEn"), clean)}</div>
          </a>
        `);
      });

      if (!cards.length) {
        resultsEl.innerHTML = `
          <div class="detail-box" style="text-align:center;">
            <p style="margin-bottom:0.5rem;">${t("noResults")}</p>
            ${
              clean
                ? `<button type="button" class="btn btn-secondary btn-sm" id="search-map-dest-btn">${icon("mapPin", 14)} "${escapeHtml(clean)}" — ${t("liveMapTitle")}</button>`
                : ""
            }
          </div>
        `;
        document.getElementById("search-map-dest-btn")?.addEventListener("click", () => onJumpDestination(clean));
        return;
      }

      resultsEl.innerHTML = `<div class="grid-2">${cards.join("")}</div>`;
      resultsEl.querySelectorAll(".search-nav-item").forEach((el) => {
        el.addEventListener("click", closePanel);
      });
    } catch {
      resultsEl.innerHTML = `<div class="detail-box" style="color:var(--danger);">${t("errorLoad")}</div>`;
    }
  }

  renderSuggestions();

  input?.addEventListener("focus", openPanel);

  input?.addEventListener("input", () => {
    openPanel();
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => executeSearch(input.value, false), 180);
  });

  input?.addEventListener("keydown", (e) => {
    const items = Array.from(resultsEl.querySelectorAll(".search-nav-item"));
    if (e.key === "Escape") {
      closePanel();
      input.blur();
      return;
    }
    if (!items.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      focusedIndex = (focusedIndex + 1) % items.length;
      items.forEach((el, idx) => el.classList.toggle("kbd-focus", idx === focusedIndex));
      items[focusedIndex]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      focusedIndex = (focusedIndex - 1 + items.length) % items.length;
      items.forEach((el, idx) => el.classList.toggle("kbd-focus", idx === focusedIndex));
      items[focusedIndex]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter" && focusedIndex >= 0 && items[focusedIndex]) {
      e.preventDefault();
      items[focusedIndex].click();
    }
  });

  clearBtn?.addEventListener("click", () => {
    input.value = "";
    clearBtn.style.display = "none";
    renderSuggestions();
    input.focus();
  });

  voiceBtn?.addEventListener("click", () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      showToast(t("voiceUnavailable"));
      return;
    }
    try {
      const rec = new SR();
      rec.lang = state.lang === "bn" ? "bn-BD" : "en-US";
      rec.interimResults = false;
      showToast(t("voiceListening"));
      rec.onresult = (ev) => {
        const transcript = ev.results?.[0]?.[0]?.transcript || "";
        if (transcript) {
          input.value = transcript;
          openPanel();
          executeSearch(transcript, true);
        }
      };
      rec.onerror = () => showToast(t("voiceUnavailable"));
      rec.start();
    } catch {
      showToast(t("voiceUnavailable"));
    }
  });

  document.getElementById("home-smart-search-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    openPanel();
    executeSearch(input.value, true);
  });

  document.getElementById("close-search-dropdown")?.addEventListener("click", closePanel);

  mountEl.querySelectorAll("[data-bfilter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      mountEl.querySelectorAll("[data-bfilter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.getAttribute("data-bfilter") || "";
      executeSearch(input.value, false);
    });
  });

  document.addEventListener("click", (e) => {
    const wrap = document.getElementById("smart-search-wrap");
    if (isOpen && wrap && !wrap.contains(e.target)) {
      closePanel();
    }
  });
}
