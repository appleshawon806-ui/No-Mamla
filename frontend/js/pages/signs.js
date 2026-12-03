/** Traffic Signs Learning Gallery Page. */

import { api } from "../api.js";
import { renderOfflineBanner } from "../components/navbar.js";
import { pick, t } from "../i18n.js";
import { icon, signSvg } from "../icons.js";

export async function renderSigns(container) {
  const signs = await api.getSigns();
  let activeCategory = "";
  let searchTerm = "";

  container.innerHTML = `
    <div class="page-enter">
      ${renderOfflineBanner()}

      <div style="margin-bottom:1.25rem;">
        <h1>${t("signsPageTitle")}</h1>
        <p>${t("signsPageSub")}</p>
      </div>

      <div class="toolbar-card">
        <div class="search-input-wrap">
          ${icon("search", 18)}
          <input type="search" id="sign-search-input" placeholder="${t("signSearchPlaceholder")}" />
        </div>
        <div class="filter-scroll" id="sign-category-filters">
          <button type="button" class="filter-pill active" data-scat="">${t("signAll")} (${signs.length})</button>
          <button type="button" class="filter-pill" data-scat="regulatory">${t("signRegulatory")}</button>
          <button type="button" class="filter-pill" data-scat="warning">${t("signWarning")}</button>
          <button type="button" class="filter-pill" data-scat="informatory">${t("signInformatory")}</button>
        </div>
      </div>

      <div id="signs-grid-mount" class="grid-3"></div>
    </div>
  `;

  const mount = document.getElementById("signs-grid-mount");

  function renderGrid() {
    const q = searchTerm.trim().toLowerCase();
    const list = signs.filter((s) => {
      if (activeCategory && s.category !== activeCategory) return false;
      if (q) {
        const hay = `${s.code} ${s.titleBn} ${s.titleEn} ${s.purposeBn} ${s.purposeEn}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (!list.length) {
      mount.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;padding:2rem;color:var(--text-muted);">${t("noResults")}</div>`;
      return;
    }

    mount.innerHTML = list
      .map(
        (s) => `
      <article class="sign-card">
        <div class="sign-art-box">${signSvg(s.svgType)}</div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;">
          <span class="badge ${s.category === "regulatory" ? "badge-red" : s.category === "warning" ? "badge-amber" : "badge-teal"}">
            ${pick(s, "categoryLabelBn", "categoryLabelEn")}
          </span>
          <span class="badge badge-neutral">${s.code}</span>
        </div>
        <div>
          <h3 style="margin-bottom:0.3rem;">${pick(s, "titleBn", "titleEn")}</h3>
          <p style="font-size:0.86rem;margin-bottom:0.5rem;">${pick(s, "purposeBn", "purposeEn")}</p>
          <div style="font-size:0.78rem;color:var(--text-muted);">
            <div><strong>${t("signShape")}</strong> ${s.shape}</div>
            <div>${s.reference}</div>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  renderGrid();

  document.getElementById("sign-search-input")?.addEventListener("input", (e) => {
    searchTerm = e.target.value;
    renderGrid();
  });

  document.getElementById("sign-category-filters")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-scat]");
    if (!btn) return;
    document.querySelectorAll("#sign-category-filters .filter-pill").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.getAttribute("data-scat") || "";
    renderGrid();
  });
}
