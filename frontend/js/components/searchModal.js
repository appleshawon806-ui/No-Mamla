/** Global Bilingual Search Modal (Bangla & English across Laws, Signs, Emergency). */

import { api } from "../api.js";
import { pick, t } from "../i18n.js";
import { icon } from "../icons.js";

let activeFilter = "";
let debounceTimer = null;

export function openGlobalSearch(initialQuery = "") {
  const root = document.getElementById("search-modal-root");
  if (!root) return;

  const suggestions = [
    "হেলমেট আইন",
    "Helmet Rules",
    "Driving License",
    "ড্রাইভিং লাইসেন্স",
    "Tax Token",
    "ট্যাক্স টোকেন",
    "Speed Limit",
    "জরিমানা",
  ];

  root.innerHTML = `
    <div class="modal-backdrop" id="search-modal-backdrop" role="dialog" aria-modal="true" aria-label="${t("globalSearchTitle")}">
      <div class="modal-panel">
        <div style="padding:1rem;border-bottom:1px solid var(--border-color);display:flex;flex-direction:column;gap:0.75rem;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
            <strong>${t("globalSearchTitle")}</strong>
            <button type="button" class="icon-btn" id="close-search-modal" aria-label="${t("close")}">${icon("x", 18)}</button>
          </div>
          <div class="search-input-wrap">
            ${icon("search", 18)}
            <input type="search" id="global-search-input" value="${initialQuery.replace(/"/g, "&quot;")}" placeholder="${t("globalSearchPlaceholder")}" autofocus />
          </div>
          <div class="filter-scroll" id="global-search-filters">
            <button type="button" class="filter-pill active" data-vfilter="">${t("searchCatAll")}</button>
            <button type="button" class="filter-pill" data-vfilter="motorcycle">${t("searchCatLawsBike")}</button>
            <button type="button" class="filter-pill" data-vfilter="car">${t("searchCatLawsCar")}</button>
            <button type="button" class="filter-pill" data-vfilter="common">${t("searchCatCommon")}</button>
            <button type="button" class="filter-pill" data-vfilter="signs">${t("searchCatSigns")}</button>
            <button type="button" class="filter-pill" data-vfilter="vehicles">${t("searchCatVehicles")}</button>
            <button type="button" class="filter-pill" data-vfilter="emergency">${t("searchCatEmergency")}</button>
          </div>
        </div>
        <div class="modal-body" id="global-search-results">
          <div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:0.5rem;">${t("searchSuggestionsLabel")}</div>
          <div class="chip-row">
            ${suggestions
              .map(
                (s) =>
                  `<button type="button" class="filter-pill search-suggestion-btn" data-query="${s}">${s}</button>`
              )
              .join("")}
          </div>
        </div>
      </div>
    </div>
  `;

  const input = document.getElementById("global-search-input");
  const resultsEl = document.getElementById("global-search-results");

  async function runSearch(q) {
    if (!q.trim() && !activeFilter) {
      resultsEl.innerHTML = `
        <div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:0.5rem;">${t("searchSuggestionsLabel")}</div>
        <div class="chip-row">
          ${suggestions
            .map(
              (s) =>
                `<button type="button" class="filter-pill search-suggestion-btn" data-query="${s}">${s}</button>`
            )
            .join("")}
        </div>
      `;
      bindSuggestions();
      return;
    }

    resultsEl.innerHTML = `<div style="padding:1.5rem;text-align:center;color:var(--text-muted);">${t("loading")}</div>`;
    try {
      const data = await api.searchGlobal(q.trim(), activeFilter);
      if (data.totalResults === 0) {
        resultsEl.innerHTML = `<div style="padding:1.5rem;text-align:center;color:var(--text-muted);">${t("noResults")}</div>`;
        return;
      }

      const chunks = [];

      (data.vehicles || []).forEach((v) => {
        chunks.push(`
          <a href="#home" class="card card-interactive search-result-link" style="display:block;text-decoration:none;margin-bottom:0.65rem;">
            <div class="chip-row" style="margin-bottom:0.35rem;">
              <span class="badge badge-emerald">${t("searchCatVehicles")}</span>
              <span class="badge badge-neutral">${v.year}</span>
            </div>
            <div style="font-weight:700;color:var(--text-primary);margin-bottom:0.2rem;">${v.brand} ${v.model}</div>
            <div style="font-size:0.85rem;color:var(--text-secondary);">${v.colorName}${v.engineCc ? ` • ${v.engineCc} CC` : ""}</div>
          </a>
        `);
      });

      data.laws.forEach((law) => {
        const route = law.vehicleType === "motorcycle" ? "#motorcycle" : law.vehicleType === "car" ? "#car" : "#rules";
        const badgeLabel =
          law.vehicleType === "motorcycle"
            ? t("searchCatLawsBike")
            : law.vehicleType === "car"
            ? t("searchCatLawsCar")
            : t("searchCatCommon");
        chunks.push(`
          <a href="${route}" class="card card-interactive search-result-link" style="display:block;text-decoration:none;margin-bottom:0.65rem;">
            <div class="chip-row" style="margin-bottom:0.35rem;">
              <span class="badge badge-emerald">${badgeLabel}</span>
              <span class="badge badge-neutral">${law.sectionNumber}</span>
            </div>
            <div style="font-weight:700;color:var(--text-primary);margin-bottom:0.2rem;">${pick(law, "titleBn", "titleEn")}</div>
            <div style="font-size:0.85rem;color:var(--text-secondary);">${pick(law, "descriptionBn", "descriptionEn").slice(0, 150)}...</div>
          </a>
        `);
      });

      data.signs.forEach((sign) => {
        chunks.push(`
          <a href="#signs" class="card card-interactive search-result-link" style="display:block;text-decoration:none;margin-bottom:0.65rem;">
            <div class="chip-row" style="margin-bottom:0.35rem;">
              <span class="badge badge-teal">${t("searchCatSigns")}</span>
              <span class="badge badge-neutral">${sign.code}</span>
            </div>
            <div style="font-weight:700;color:var(--text-primary);margin-bottom:0.2rem;">${pick(sign, "titleBn", "titleEn")}</div>
            <div style="font-size:0.85rem;color:var(--text-secondary);">${pick(sign, "purposeBn", "purposeEn")}</div>
          </a>
        `);
      });

      data.emergency.forEach((emg) => {
        chunks.push(`
          <a href="#emergency" class="card card-interactive search-result-link" style="display:block;text-decoration:none;margin-bottom:0.65rem;">
            <div class="chip-row" style="margin-bottom:0.35rem;">
              <span class="badge badge-red">${t("searchCatEmergency")}</span>
              <span class="badge badge-neutral">${emg.phone}</span>
            </div>
            <div style="font-weight:700;color:var(--text-primary);margin-bottom:0.2rem;">${pick(emg, "nameBn", "nameEn")} — ${emg.phone}</div>
            <div style="font-size:0.85rem;color:var(--text-secondary);">${pick(emg, "descriptionBn", "descriptionEn")}</div>
          </a>
        `);
      });

      resultsEl.innerHTML = chunks.join("");
      resultsEl.querySelectorAll(".search-result-link").forEach((a) => {
        a.addEventListener("click", closeSearchModal);
      });
    } catch {
      resultsEl.innerHTML = `<div style="padding:1.5rem;text-align:center;color:var(--danger);">${t("errorLoad")}</div>`;
    }
  }

  function bindSuggestions() {
    resultsEl.querySelectorAll(".search-suggestion-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const q = btn.getAttribute("data-query");
        input.value = q;
        runSearch(q);
      });
    });
  }

  bindSuggestions();
  activeFilter = "";

  input?.addEventListener("input", () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => runSearch(input.value), 180);
  });

  root.querySelectorAll("[data-vfilter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      root.querySelectorAll("[data-vfilter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.getAttribute("data-vfilter") || "";
      runSearch(input.value);
    });
  });

  document.getElementById("close-search-modal")?.addEventListener("click", closeSearchModal);
  document.getElementById("search-modal-backdrop")?.addEventListener("click", (e) => {
    if (e.target.id === "search-modal-backdrop") closeSearchModal();
  });

  if (initialQuery.trim()) {
    runSearch(initialQuery);
  }
}

export function closeSearchModal() {
  const root = document.getElementById("search-modal-root");
  if (root) root.innerHTML = "";
}
