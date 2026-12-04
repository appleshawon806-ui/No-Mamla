/** Feature 06: Latest Traffic & Legal Updates Page (Verified Official Bangladesh Sources Only). */

import { api } from "../api.js";
import { renderOfflineBanner, showToast } from "../components/navbar.js";
import { pick, t } from "../i18n.js";
import { icon } from "../icons.js";
import { markUpdatesSeen, recordLastViewedInfo, state } from "../state.js";

const UPDATE_CATEGORIES = [
  { key: "", bn: "সব বিভাগ", en: "All Categories" },
  { key: "brta_announcement", bn: "বিআরটিএ ঘোষণা", en: "BRTA Announcements" },
  { key: "legal_update", bn: "আইন আপডেট", en: "Road Transport Legal Updates" },
  { key: "traffic_regulation", bn: "নতুন ট্রাফিক বিধি", en: "New Traffic Regulations" },
  { key: "gov_notification", bn: "সরকারি প্রজ্ঞাপন", en: "Government Notifications" },
  { key: "driving_license", bn: "ড্রাইভিং লাইসেন্স", en: "Driving License Updates" },
  { key: "vehicle_registration", bn: "রেজিস্ট্রেশন", en: "Vehicle Registration Updates" },
  { key: "road_safety", bn: "সড়ক নিরাপত্তা", en: "Road Safety Announcements" },
];

function natureBadge(nature) {
  switch (nature) {
    case "enacted_law":
      return `<span class="badge badge-emerald">${t("updatesNatureEnacted")}</span>`;
    case "published_rules":
      return `<span class="badge badge-teal">${t("updatesNatureRules")}</span>`;
    case "proposed_amendment":
      return `<span class="badge badge-amber">${t("updatesNatureDraft")}</span>`;
    case "safety_advice":
      return `<span class="badge badge-neutral">${t("updatesNatureAdvice")}</span>`;
    default:
      return `<span class="badge badge-teal">${t("updatesNatureAnnounce")}</span>`;
  }
}

export async function renderUpdates(container) {
  let updates = await api.getUpdates();
  if (updates.length) {
    markUpdatesSeen(updates.map((u) => u.id));
    const badge = document.getElementById("header-notif-badge");
    if (badge) badge.style.display = "none";
  }
  let activeCat = "";
  let isRefreshing = false;

  function openDetailModal(upd) {
    recordLastViewedInfo({
      titleBn: upd.titleBn,
      titleEn: upd.titleEn,
      route: "#updates",
    });
    const root = document.getElementById("vehicle-modal-root");
    if (!root) return;

    root.innerHTML = `
      <div class="modal-backdrop" id="upd-modal-backdrop" role="dialog" aria-modal="true" aria-label="${pick(upd, "titleBn", "titleEn")}">
        <div class="modal-panel">
          <div style="padding:1rem 1.2rem;border-bottom:1px solid var(--border-color);display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
            <strong>${pick(upd, "categoryLabelBn", "categoryLabelEn")}</strong>
            <button type="button" class="icon-btn" id="close-upd-modal" aria-label="${t("close")}">${icon("x", 18)}</button>
          </div>
          <div class="modal-body" style="display:flex;flex-direction:column;gap:0.85rem;">
            <div class="chip-row">
              ${natureBadge(upd.ruleNature)}
              <span class="badge badge-neutral">${upd.verificationStatus === "amendment_note" ? t("badgeAmendment") : t("badgeVerified")}</span>
            </div>
            <h2 style="margin:0;">${pick(upd, "titleBn", "titleEn")}</h2>
            <p style="margin:0;color:var(--text-primary);font-size:0.95rem;">${pick(upd, "fullDetailsBn", "fullDetailsEn")}</p>
            <div class="law-details-grid">
              <div class="detail-box">
                <div class="detail-label">${t("updatesPubDate")}</div>
                <div class="detail-value">${upd.publicationDate}</div>
              </div>
              <div class="detail-box">
                <div class="detail-label">${t("updatesEffDate")}</div>
                <div class="detail-value">${upd.effectiveDate}</div>
              </div>
              <div class="detail-box">
                <div class="detail-label">${t("labelVerifiedAt")}</div>
                <div class="detail-value">${upd.lastVerifiedAt}</div>
              </div>
              <div class="detail-box">
                <div class="detail-label">${t("labelOfficialSource")}</div>
                <div class="detail-value">${upd.sourceName}</div>
              </div>
            </div>
            <div>
              <a href="${upd.sourceUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                ${t("labelOfficialSource")} ${icon("external", 14)}
              </a>
            </div>
          </div>
        </div>
      </div>
    `;

    const close = () => { root.innerHTML = ""; };
    document.getElementById("close-upd-modal")?.addEventListener("click", close);
    document.getElementById("upd-modal-backdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "upd-modal-backdrop") close();
    });
  }

  function draw() {
    const filtered = updates.filter((u) => !activeCat || u.category === activeCat);
    const isBn = state.lang === "bn";

    container.innerHTML = `
      <div class="page-enter" style="display:flex;flex-direction:column;gap:1.15rem;">
        ${renderOfflineBanner()}

        <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;">
          <div>
            <h1>${t("updatesTitle")}</h1>
            <p style="margin:0;">${t("updatesSub")}</p>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="refresh-live-updates-btn" ${isRefreshing ? "disabled" : ""}>
            ${icon("rotateCw", 14)} <span>${isRefreshing ? (isBn ? "আপডেট হচ্ছে..." : "Refreshing...") : isBn ? "লাইভ নিউজ রিফ্রেশ" : "Refresh Live News"}</span>
          </button>
        </div>

        <div class="toolbar-card" style="margin-bottom:0;">
          <div class="filter-scroll" id="upd-cat-filters">
            ${UPDATE_CATEGORIES.map(
              (c) => `<button type="button" class="filter-pill ${activeCat === c.key ? "active" : ""}" data-ucat="${c.key}">${pick(c, "bn", "en")}</button>`
            ).join("")}
          </div>
        </div>

        ${
          filtered.length
            ? `
          <div class="grid-2">
            ${filtered
              .map(
                (u) => `
              <article class="card card-interactive" data-upd-url="${u.sourceUrl || ""}" style="display:flex;flex-direction:column;justify-content:space-between;gap:0.85rem;cursor:pointer;">
                <div>
                  <div class="chip-row" style="margin-bottom:0.45rem;">
                    <span class="badge badge-emerald">${u.sourceName || "BRTA"}</span>
                    ${natureBadge(u.ruleNature)}
                    <span class="badge badge-neutral">${pick(u, "categoryLabelBn", "categoryLabelEn")}</span>
                  </div>
                  <h3>${pick(u, "titleBn", "titleEn")}</h3>
                  <p style="font-size:0.88rem;margin-bottom:0.6rem;">${pick(u, "summaryBn", "summaryEn")}</p>
                  <div style="font-size:0.78rem;color:var(--text-muted);display:flex;flex-direction:column;gap:0.15rem;">
                    <span>${t("updatesPubDate")} <strong>${u.publicationDate}</strong> • ${u.sourceName}</span>
                  </div>
                </div>
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;padding-top:0.65rem;border-top:1px solid var(--border-color);">
                  <button type="button" class="btn btn-primary btn-sm" data-open-upd="${u.id}">
                    ${t("updatesReadMore")} ${icon("chevronRight", 14)}
                  </button>
                  <a href="${u.sourceUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                    ${t("labelOfficialSource")} ${icon("external", 13)}
                  </a>
                </div>
              </article>`
              )
              .join("")}
          </div>`
            : `<div class="card" style="text-align:center;padding:2rem;color:var(--text-muted);">${t("updatesEmpty")}</div>`
        }
      </div>
    `;

    document.getElementById("refresh-live-updates-btn")?.addEventListener("click", async () => {
      if (isRefreshing) return;
      isRefreshing = true;
      draw();
      try {
        await api.refreshUpdates();
        updates = await api.getUpdates();
        showToast(isBn ? "লাইভ ট্রাফিক ও আইন নিউজ আপডেট হয়েছে" : "Live traffic & law news refreshed", "success");
      } catch {
        showToast(isBn ? "রিফ্রেশ করা যায়নি, সংরক্ষিত আপডেট দেখানো হচ্ছে" : "Could not refresh, showing cached updates", "warning");
      } finally {
        isRefreshing = false;
        draw();
      }
    });

    container.querySelectorAll("[data-ucat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.getAttribute("data-ucat") || "";
        draw();
      });
    });

    container.querySelectorAll("[data-open-upd]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const u = updates.find((x) => x.id === btn.getAttribute("data-open-upd"));
        if (u) openDetailModal(u);
      });
    });

    container.querySelectorAll("[data-upd-url]").forEach((cardEl) => {
      cardEl.addEventListener("click", (e) => {
        if (e.target.closest("a, button")) return;
        const url = cardEl.getAttribute("data-upd-url");
        if (url) window.open(url, "_blank", "noopener,noreferrer");
      });
    });
  }

  draw();
}
