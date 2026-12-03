/** Reusable Expandable Law Record Card Component. */

import { pick, t } from "../i18n.js";
import { icon } from "../icons.js";
import { isBookmarked, recordLastViewedInfo, toggleBookmark } from "../state.js";
import { showToast } from "./navbar.js";

function applicabilityBadge(law) {
  if (law.applicability === "motorcycle") {
    return `<span class="badge badge-emerald">${icon("bike", 13)} ${t("badgeMotorcycleOnly")}</span>`;
  }
  if (law.applicability === "private_car") {
    return `<span class="badge badge-teal">${icon("car", 13)} ${t("badgeCarOnly")}</span>`;
  }
  return `<span class="badge badge-neutral">${icon("shield", 13)} ${t("badgeCommonRule")}</span>`;
}

function ruleKindBadge(law) {
  if (law.ruleKind === "safety_guideline") {
    return `<span class="badge badge-amber">${t("badgeSafety")}</span>`;
  }
  return `<span class="badge badge-emerald">${t("badgeEnacted")}</span>`;
}

function verificationBadge(law) {
  if (law.verificationStatus === "needs_verification") {
    return `<span class="badge badge-amber">${t("badgeNeedsVerify")}</span>`;
  }
  if (law.verificationStatus === "amendment_note") {
    return `<span class="badge badge-teal">${t("badgeAmendment")}</span>`;
  }
  return `<span class="badge badge-neutral">${icon("check", 12)} ${t("badgeVerified")}</span>`;
}

export function renderLawCardHtml(law, expandedByDefault = false) {
  const title = pick(law, "titleBn", "titleEn");
  const desc = pick(law, "descriptionBn", "descriptionEn");
  const catLabel = pick(law, "categoryLabelBn", "categoryLabelEn");
  const appLabel = pick(law, "applicabilityBn", "applicabilityEn");
  const penalty = pick(law, "penaltyBn", "penaltyEn");
  const saved = isBookmarked(law.id);

  return `
    <article class="law-card ${expandedByDefault ? "expanded" : ""}" data-law-id="${law.id}">
      <div style="display:flex;align-items:stretch;">
        <button type="button" class="law-card-head" aria-expanded="${expandedByDefault}">
          <div class="law-card-title-col">
            <div class="chip-row">
              <span class="badge badge-neutral">${catLabel}</span>
              ${applicabilityBadge(law)}
              ${ruleKindBadge(law)}
            </div>
            <h3 class="law-card-title">${title}</h3>
            <div class="law-card-meta-line">${law.legalAct} • ${law.sectionNumber}</div>
          </div>
          <span style="padding-top:0.4rem;color:var(--text-muted);" class="accordion-chevron">
            ${icon("chevronDown", 18)}
          </span>
        </button>
        <div style="display:flex;align-items:flex-start;padding:0.9rem 0.9rem 0 0;">
          <button
            type="button"
            class="bookmark-btn ${saved ? "saved" : ""}"
            data-bookmark-id="${law.id}"
            aria-label="${saved ? t("removeBookmark") : t("saveBookmark")}"
            title="${saved ? t("removeBookmark") : t("saveBookmark")}"
          >
            ${icon("bookmark", 17, saved)}
          </button>
        </div>
      </div>

      <div class="law-card-body">
        <p class="law-description">${desc}</p>

        <div class="law-details-grid">
          <div class="detail-box">
            <div class="detail-label">${t("labelActSection")}</div>
            <div class="detail-value">${law.legalAct}<br/>${law.sectionNumber} (${law.ruleNumber})</div>
          </div>
          <div class="detail-box">
            <div class="detail-label">${t("labelApplicability")}</div>
            <div class="detail-value">${appLabel}</div>
          </div>
          <div class="detail-box penalty" style="grid-column: 1 / -1;">
            <div class="detail-label">${t("labelPenalty")}</div>
            <div class="detail-value">${penalty}</div>
            ${
              law.demeritPoints
                ? `<div style="margin-top:0.35rem;font-size:0.8rem;font-weight:700;color:var(--danger);">${t("labelDemerit")}: ${law.demeritPoints}</div>`
                : ""
            }
          </div>
        </div>

        <div class="law-footer-bar">
          <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.5rem;">
            ${verificationBadge(law)}
            <span>${t("labelVerifiedAt")} <strong>${law.lastVerifiedAt}</strong></span>
          </div>
          <a href="${law.sourceUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
            ${t("labelOfficialSource")} ${icon("external", 14)}
          </a>
        </div>
      </div>
    </article>
  `;
}

export function bindLawCardEvents(container, onBookmarkChanged) {
  if (!container) return;

  container.querySelectorAll(".law-card-head").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".law-card");
      const expanded = card.classList.toggle("expanded");
      btn.setAttribute("aria-expanded", String(expanded));
      if (expanded) {
        const titleEl = card.querySelector(".law-card-title");
        const txt = titleEl?.textContent?.trim();
        if (txt) {
          recordLastViewedInfo({
            titleBn: txt,
            titleEn: txt,
            route: window.location.hash || "#home",
          });
        }
      }
    });
  });

  container.querySelectorAll("[data-bookmark-id]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.getAttribute("data-bookmark-id");
      const nowSaved = toggleBookmark(id);
      btn.classList.toggle("saved", nowSaved);
      btn.innerHTML = icon("bookmark", 17, nowSaved);
      btn.setAttribute("aria-label", nowSaved ? t("removeBookmark") : t("saveBookmark"));
      showToast(nowSaved ? t("bookmarkAdded") : t("bookmarkRemoved"));
      if (typeof onBookmarkChanged === "function") onBookmarkChanged(id, nowSaved);
    });
  });
}
