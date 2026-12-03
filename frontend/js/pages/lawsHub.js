/** Feature 03: Laws Hub Page (Separate Motorcycle & Private Car sections + Legal Updates). */

import { t } from "../i18n.js";
import { icon } from "../icons.js";
import { state } from "../state.js";

export async function renderLawsHub(container) {
  const isBn = state.lang === "bn";

  container.innerHTML = `
    <div class="page-enter" style="display:flex;flex-direction:column;gap:1.15rem;">
      <div>
        <h1>${t("lawsHubTitle")}</h1>
        <p style="margin:0;">${t("lawsHubSub")}</p>
      </div>

      <div class="grid-2">
        <a href="#motorcycle" class="vehicle-card card-interactive" style="text-decoration:none;">
          <div>
            <div class="vehicle-card-top">
              <div>
                <span class="badge badge-emerald" style="margin-bottom:0.4rem;">${isBn ? "১৩টি বিভাগ (A–M)" : "13 Categories (A–M)"}</span>
                <h2>${t("bikesLawTitle")}</h2>
              </div>
              <div class="vehicle-icon-box">${icon("bike", 28)}</div>
            </div>
            <p>${t("bikesLawDesc")}</p>
          </div>
          <span class="btn btn-primary btn-sm">${t("bikesLawBtn")} ${icon("chevronRight", 15)}</span>
        </a>

        <a href="#car" class="vehicle-card card-interactive" style="text-decoration:none;">
          <div>
            <div class="vehicle-card-top">
              <div>
                <span class="badge badge-teal" style="margin-bottom:0.4rem;">${isBn ? "১৬টি বিভাগ (A–P)" : "16 Categories (A–P)"}</span>
                <h2>${t("carsLawTitle")}</h2>
              </div>
              <div class="vehicle-icon-box teal">${icon("car", 28)}</div>
            </div>
            <p>${t("carsLawDesc")}</p>
          </div>
          <span class="btn btn-primary btn-sm">${t("carsLawBtn")} ${icon("chevronRight", 15)}</span>
        </a>
      </div>

      <div class="service-grid-4">
        <a href="#rules" class="service-square-tile">
          <span class="service-tile-icon accent">${icon("shield", 24)}</span>
          <span class="service-tile-label">${t("tileTrafficRules")}</span>
        </a>
        <a href="#signs" class="service-square-tile">
          <span class="service-tile-icon">${icon("signpost", 24)}</span>
          <span class="service-tile-label">${t("tileRoadSigns")}</span>
        </a>
        <a href="#license" class="service-square-tile">
          <span class="service-tile-icon">${icon("card", 24)}</span>
          <span class="service-tile-label">${t("tileLicense")}</span>
        </a>
        <a href="#penalties" class="service-square-tile">
          <span class="service-tile-icon emergency">${icon("scale", 24)}</span>
          <span class="service-tile-label">${t("tilePenalties")}</span>
        </a>
        <a href="#updates" class="service-square-tile">
          <span class="service-tile-icon accent">${icon("newspaper", 24)}</span>
          <span class="service-tile-label">${isBn ? "আইনি আপডেট" : "Legal Updates"}</span>
        </a>
        <a href="#documents" class="service-square-tile">
          <span class="service-tile-icon">${icon("fileText", 24)}</span>
          <span class="service-tile-label">${t("tileDocuments")}</span>
        </a>
        <a href="#bookmarks" class="service-square-tile">
          <span class="service-tile-icon">${icon("bookmark", 24)}</span>
          <span class="service-tile-label">${t("tileBookmarks")}</span>
        </a>
        <a href="#about" class="service-square-tile">
          <span class="service-tile-icon">${icon("shieldCheck", 24)}</span>
          <span class="service-tile-label">${t("tileSources")}</span>
        </a>
      </div>
    </div>
  `;
}
