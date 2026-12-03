/** Shared Filterable Law Section View (used by Motorcycle, Private Car, and Common Rules). */

import { api } from "../api.js";
import { bindLawCardEvents, renderLawCardHtml } from "../components/lawCard.js";
import { renderOfflineBanner } from "../components/navbar.js";
import { pick, t } from "../i18n.js";
import { icon } from "../icons.js";

export async function renderLawsSection(container, vehicleType, options = {}) {
  const [laws, categories] = await Promise.all([
    api.getLaws({ vehicleType }),
    api.getCategories(vehicleType),
  ]);

  let selectedCategory = "";
  let selectedKind = "";
  let searchTerm = "";

  const titleKey =
    vehicleType === "motorcycle"
      ? "motorcyclePageTitle"
      : vehicleType === "car"
      ? "carPageTitle"
      : "commonRulesPageTitle";
  const subKey =
    vehicleType === "motorcycle"
      ? "motorcyclePageSub"
      : vehicleType === "car"
      ? "carPageSub"
      : "commonRulesPageSub";

  const trafficLightsHtml = options.showTrafficLights
    ? `
      <section class="card" style="margin-bottom:1.25rem;">
        <h2 style="margin-bottom:0.75rem;">${t("trafficLightsTitle")}</h2>
        <div class="grid-3">
          <div class="detail-box" style="border-left:4px solid #dc2626;">
            <strong style="color:#dc2626;">${t("redLightTitle")}</strong>
            <p style="margin:0.25rem 0 0;font-size:0.86rem;">${t("redLightDesc")}</p>
          </div>
          <div class="detail-box" style="border-left:4px solid #d97706;">
            <strong style="color:#d97706;">${t("yellowLightTitle")}</strong>
            <p style="margin:0.25rem 0 0;font-size:0.86rem;">${t("yellowLightDesc")}</p>
          </div>
          <div class="detail-box" style="border-left:4px solid #059669;">
            <strong style="color:#059669;">${t("greenLightTitle")}</strong>
            <p style="margin:0.25rem 0 0;font-size:0.86rem;">${t("greenLightDesc")}</p>
          </div>
        </div>
      </section>
    `
    : "";

  container.innerHTML = `
    <div class="page-enter">
      ${renderOfflineBanner()}

      <div style="margin-bottom:1.25rem;">
        <div class="chip-row" style="margin-bottom:0.45rem;">
          <span class="badge ${vehicleType === "car" ? "badge-teal" : "badge-emerald"}">
            ${icon(vehicleType === "motorcycle" ? "bike" : vehicleType === "car" ? "car" : "shield", 14)}
            ${
              vehicleType === "motorcycle"
                ? t("navBike")
                : vehicleType === "car"
                ? t("navCar")
                : t("navRules")
            }
          </span>
        </div>
        <h1>${t(titleKey)}</h1>
        <p>${t(subKey)}</p>
      </div>

      ${trafficLightsHtml}

      <div class="toolbar-card">
        <div class="search-input-wrap">
          ${icon("search", 18)}
          <input type="search" id="section-law-search" placeholder="${t("lawSearchPlaceholder")}" aria-label="${t("lawSearchPlaceholder")}" />
        </div>

        <div class="filter-scroll" id="kind-filter-row">
          <button type="button" class="filter-pill active" data-kind="">${t("filterAllKinds")}</button>
          <button type="button" class="filter-pill" data-kind="enacted_law">${t("filterEnactedLaw")}</button>
          <button type="button" class="filter-pill" data-kind="safety_guideline">${t("filterSafetyGuideline")}</button>
        </div>

        <div class="filter-scroll" id="category-filter-row">
          <button type="button" class="filter-pill active" data-cat="">${t("filterAllCategories")} (${laws.length})</button>
          ${categories
            .map(
              (c) =>
                `<button type="button" class="filter-pill" data-cat="${c.code}">${pick(c, "labelBn", "labelEn")}</button>`
            )
            .join("")}
        </div>
      </div>

      <div id="law-cards-mount" class="law-list"></div>
    </div>
  `;

  const mount = document.getElementById("law-cards-mount");

  function renderFiltered() {
    const q = searchTerm.trim().toLowerCase();
    const filtered = laws.filter((item) => {
      if (selectedCategory && item.category !== selectedCategory) return false;
      if (selectedKind && item.ruleKind !== selectedKind) return false;
      if (q) {
        const hay = [
          item.titleBn,
          item.titleEn,
          item.descriptionBn,
          item.descriptionEn,
          item.sectionNumber,
          item.penaltyBn,
          item.penaltyEn,
          item.categoryLabelBn,
          item.categoryLabelEn,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      mount.innerHTML = `<div class="card" style="text-align:center;padding:2rem;color:var(--text-muted);">${t("noResults")}</div>`;
      return;
    }

    mount.innerHTML = filtered.map((law, idx) => renderLawCardHtml(law, idx === 0)).join("");
    bindLawCardEvents(mount);
  }

  renderFiltered();

  document.getElementById("section-law-search")?.addEventListener("input", (e) => {
    searchTerm = e.target.value;
    renderFiltered();
  });

  document.getElementById("category-filter-row")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    document.querySelectorAll("#category-filter-row .filter-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedCategory = btn.getAttribute("data-cat") || "";
    renderFiltered();
  });

  document.getElementById("kind-filter-row")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-kind]");
    if (!btn) return;
    document.querySelectorAll("#kind-filter-row .filter-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    selectedKind = btn.getAttribute("data-kind") || "";
    renderFiltered();
  });
}
