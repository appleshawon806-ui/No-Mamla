/** Saved Bookmarks Page (Local Persistence without Mandatory Registration). */

import { api } from "../api.js";
import { bindLawCardEvents, renderLawCardHtml } from "../components/lawCard.js";
import { t } from "../i18n.js";
import { icon } from "../icons.js";
import { state } from "../state.js";

export async function renderBookmarks(container) {
  const allLaws = await api.getLaws();
  let searchTerm = "";

  function draw() {
    const savedSet = new Set(state.bookmarks);
    const savedLaws = allLaws.filter((l) => savedSet.has(l.id));
    const q = searchTerm.trim().toLowerCase();
    const filtered = savedLaws.filter((l) => {
      if (!q) return true;
      return `${l.titleBn} ${l.titleEn} ${l.descriptionBn} ${l.descriptionEn} ${l.sectionNumber}`
        .toLowerCase()
        .includes(q);
    });

    container.innerHTML = `
      <div class="page-enter">
        <div style="margin-bottom:1.25rem;">
          <h1>${t("bookmarksPageTitle")}</h1>
          <p>${t("bookmarksPageSub")}</p>
        </div>

        ${
          savedLaws.length
            ? `
          <div class="toolbar-card">
            <div class="search-input-wrap">
              ${icon("search", 18)}
              <input type="search" id="bookmark-search-input" value="${searchTerm.replace(/"/g, "&quot;")}" placeholder="${t("bookmarksSearchPlaceholder")}" />
            </div>
          </div>
          <div id="bookmarks-list" class="law-list">
            ${
              filtered.length
                ? filtered.map((l) => renderLawCardHtml(l, false)).join("")
                : `<div class="card" style="text-align:center;padding:2rem;color:var(--text-muted);">${t("noResults")}</div>`
            }
          </div>`
            : `
          <div class="card" style="text-align:center;padding:2.5rem 1.5rem;">
            <div class="vehicle-icon-box" style="margin:0 auto 1rem;background:var(--warning-soft);color:var(--warning);">
              ${icon("bookmark", 26)}
            </div>
            <h3>${t("bookmarksEmptyTitle")}</h3>
            <p style="max-width:440px;margin:0.35rem auto 1.2rem;">${t("bookmarksEmptyDesc")}</p>
            <div style="display:flex;justify-content:center;flex-wrap:wrap;gap:0.6rem;">
              <a href="#motorcycle" class="btn btn-primary">${t("bikeCardBtn")}</a>
              <a href="#car" class="btn btn-secondary">${t("carCardBtn")}</a>
            </div>
          </div>`
        }
      </div>
    `;

    document.getElementById("bookmark-search-input")?.addEventListener("input", (e) => {
      searchTerm = e.target.value;
      draw();
    });

    bindLawCardEvents(document.getElementById("bookmarks-list"), () => {
      draw();
    });
  }

  draw();
}
