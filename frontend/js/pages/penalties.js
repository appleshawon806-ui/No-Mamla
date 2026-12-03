/** Traffic Violations & Penalties Matrix Page. */

import { api } from "../api.js";
import { renderOfflineBanner } from "../components/navbar.js";
import { pick, t } from "../i18n.js";
import { icon } from "../icons.js";

export async function renderPenalties(container) {
  const allLaws = await api.getLaws();
  const enactedLaws = allLaws.filter((l) => l.ruleKind === "enacted_law");

  let vehicleFilter = "";
  let searchTerm = "";

  container.innerHTML = `
    <div class="page-enter">
      ${renderOfflineBanner()}

      <div style="margin-bottom:1.25rem;">
        <h1>${t("penaltiesPageTitle")}</h1>
        <p>${t("penaltiesPageSub")}</p>
      </div>

      <div class="toolbar-card">
        <div class="search-input-wrap">
          ${icon("search", 18)}
          <input type="search" id="penalty-search-input" placeholder="${t("lawSearchPlaceholder")}" />
        </div>
        <div class="filter-scroll" id="penalty-vehicle-filters">
          <button type="button" class="filter-pill active" data-pv="">${t("penaltiesFilterAll")}</button>
          <button type="button" class="filter-pill" data-pv="motorcycle">${t("penaltiesFilterBike")}</button>
          <button type="button" class="filter-pill" data-pv="car">${t("penaltiesFilterCar")}</button>
          <button type="button" class="filter-pill" data-pv="common">${t("penaltiesFilterCommon")}</button>
        </div>
      </div>

      <div class="table-wrap" id="penalties-table-wrap"></div>
    </div>
  `;

  const wrap = document.getElementById("penalties-table-wrap");

  function renderTable() {
    const q = searchTerm.trim().toLowerCase();
    const list = enactedLaws.filter((l) => {
      if (vehicleFilter && l.vehicleType !== vehicleFilter) return false;
      if (q) {
        const hay = `${l.titleBn} ${l.titleEn} ${l.sectionNumber} ${l.penaltyBn} ${l.penaltyEn}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!list.length) {
      wrap.innerHTML = `<div style="padding:2rem;text-align:center;color:var(--text-muted);">${t("noResults")}</div>`;
      return;
    }

    wrap.innerHTML = `
      <table class="data-table">
        <thead>
          <tr>
            <th>${t("colOffense")}</th>
            <th>${t("colVehicle")}</th>
            <th>${t("colSection")}</th>
            <th>${t("colPenalty")}</th>
          </tr>
        </thead>
        <tbody>
          ${list
            .map((l) => {
              const vLabel =
                l.vehicleType === "motorcycle"
                  ? t("penaltiesFilterBike")
                  : l.vehicleType === "car"
                  ? t("penaltiesFilterCar")
                  : t("penaltiesFilterCommon");
              return `
                <tr>
                  <td>
                    <div style="font-weight:700;color:var(--text-primary);">${pick(l, "titleBn", "titleEn")}</div>
                    <div style="font-size:0.78rem;color:var(--text-muted);">${l.legalAct}</div>
                  </td>
                  <td><span class="badge ${l.vehicleType === "car" ? "badge-teal" : "badge-emerald"}">${vLabel}</span></td>
                  <td><strong>${l.sectionNumber}</strong></td>
                  <td style="color:var(--danger);font-weight:500;">${pick(l, "penaltyBn", "penaltyEn")}</td>
                </tr>
              `;
            })
            .join("")}
        </tbody>
      </table>
    `;
  }

  renderTable();

  document.getElementById("penalty-search-input")?.addEventListener("input", (e) => {
    searchTerm = e.target.value;
    renderTable();
  });

  document.getElementById("penalty-vehicle-filters")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-pv]");
    if (!btn) return;
    document.querySelectorAll("#penalty-vehicle-filters .filter-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    vehicleFilter = btn.getAttribute("data-pv") || "";
    renderTable();
  });
}
