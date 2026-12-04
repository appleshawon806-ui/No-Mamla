/** Home Dashboard Page — All 7 Enhanced Features Integrated Cleanly. */

import { api } from "../api.js";
import { openVehicleModal } from "../components/addVehicleModal.js";
import { renderGlobalSearchSection } from "../components/globalSearchSection.js";
import { renderOfflineBanner, showToast } from "../components/navbar.js";
import { mountVehicleAvatar } from "../components/vehicleAvatar.js";
import { pick, t } from "../i18n.js";
import { icon } from "../icons.js";
import { state } from "../state.js";

let activeAvatarController = null;

export async function renderHome(container) {
  if (activeAvatarController) {
    activeAvatarController.dispose();
    activeAvatarController = null;
  }

  const [vehiclesInitial, updates] = await Promise.all([
    api.getVehicles().catch(() => []),
    api.getUpdates().catch(() => []),
  ]);
  let vehicles = vehiclesInitial;
  let garageMenuOpen = false;

  const serviceTiles = [
    { href: "#motorcycle", icon: "bike", labelKey: "tileBikeLaw", cls: "accent" },
    { href: "#car", icon: "car", labelKey: "tileCarLaw", cls: "accent" },
    { href: "#license", icon: "card", labelKey: "tileLicense", cls: "" },
    { href: "#map", icon: "mapPin", labelKey: "navMap", cls: "accent" },
    { href: "#emergency", icon: "phone", labelKey: "navEmergency", cls: "emergency" },
    { action: "more", icon: "menu", labelKey: "navMore", cls: "accent" },
  ];

  const moreServiceItems = [
    { href: "#roadside", icon: "wrench", labelKey: "roadsideTitle", cls: "accent" },
    { href: "#maintenance", icon: "clock", labelKey: "maintTitle", cls: "" },
    { href: "#doc-tracker", icon: "calendar", labelKey: "docTrackerTitle", cls: "" },
    { href: "#updates", icon: "newspaper", labelKey: "updatesTitle", cls: "accent" },
    { href: "#rules", icon: "shield", labelKey: "tileTrafficRules", cls: "" },
    { href: "#signs", icon: "signpost", labelKey: "tileRoadSigns", cls: "" },
    { href: "#documents", icon: "fileText", labelKey: "tileDocuments", cls: "" },
    { href: "#penalties", icon: "scale", labelKey: "tilePenalties", cls: "emergency" },
    { href: "#bookmarks", icon: "bookmark", labelKey: "tileBookmarks", cls: "" },
    { href: "#about", icon: "shieldCheck", labelKey: "tileSources", cls: "" },
  ];

  const visualImages = [
    "./assets/update-helmet-license.jpg",
    "./assets/update-speed-highway.jpg",
    "./assets/update-digital-docs.jpg",
  ];
  const fallbackVisualUpdates = [
    {
      href: "#updates",
      img: visualImages[0],
      badge: t("updCard1Badge"),
      title: t("updCard1Title"),
      meta: "2026-12-01 • BRTA / RTA 2018",
      external: false,
    },
    {
      href: "#updates",
      img: visualImages[1],
      badge: t("updCard2Badge"),
      title: t("updCard2Title"),
      meta: "2024-05-08 • BRTA Guidelines",
      external: false,
    },
    {
      href: "#updates",
      img: visualImages[2],
      badge: t("updCard3Badge"),
      title: t("updCard3Title"),
      meta: "2024-01-15 • BSP Portal",
      external: false,
    },
  ];
  const visualUpdates =
    Array.isArray(updates) && updates.length
      ? updates.slice(0, 3).map((u, idx) => ({
          href: u.sourceUrl || "#updates",
          img: visualImages[idx % visualImages.length],
          badge: u.sourceName || pick(u, "categoryLabelBn", "categoryLabelEn") || "BRTA",
          title: pick(u, "titleBn", "titleEn"),
          meta: `${u.publicationDate || ""} • ${pick(u, "categoryLabelBn", "categoryLabelEn")}`,
          external: Boolean(u.sourceUrl && u.sourceUrl.startsWith("http")),
        }))
      : fallbackVisualUpdates;

  container.innerHTML = `
    <div class="page-enter">
      <!-- Feature 01: Full-Width Global Smart Search Bar -->
      <div id="home-global-search-mount"></div>

      <!-- Feature 02: Smart Offline Warning (renders ONLY when offline) -->
      ${renderOfflineBanner()}

      <!-- My Vehicle Hero Card -->
      <section id="my-vehicle-mount" aria-label="${t("myVehicleTitle")}"></section>

      <!-- "Our Service" Square Grid (Bike's Law, Car's Law, License, Map, Emergency, More) -->
      <section aria-label="${t("ourServiceTitle")}">
        <h2 class="service-section-heading">${t("ourServiceTitle")}</h2>
        <div class="service-grid-4 service-grid-6">
          ${serviceTiles
            .map((tile) =>
              tile.action
                ? `
              <button type="button" class="service-square-tile" id="our-service-more-btn">
                <span class="service-tile-icon ${tile.cls}">${icon(tile.icon, 25)}</span>
                <span class="service-tile-label">${t(tile.labelKey)}</span>
              </button>`
                : `
              <a href="${tile.href}" class="service-square-tile">
                <span class="service-tile-icon ${tile.cls}">${icon(tile.icon, 25)}</span>
                <span class="service-tile-label">${t(tile.labelKey)}</span>
              </a>`
            )
            .join("")}
        </div>
      </section>

      <!-- Feature 06: Latest Traffic & Legal Updates Visual 3-Card Showcase -->
      <section style="margin-top:1.5rem;" aria-label="${t("updatesTitle")}">
        <div class="section-header" style="margin-bottom:0.85rem;flex-wrap:nowrap;align-items:center;">
          <h2 class="service-section-heading" style="margin:0;">${t("updatesTitle")}</h2>
          <a href="#updates" class="btn btn-secondary btn-sm" style="white-space:nowrap;flex-shrink:0;">${t("viewAll")} ${icon("chevronRight", 14)}</a>
        </div>
        <div class="updates-visual-grid">
          ${visualUpdates
            .map(
              (card) => `
            <a href="${card.href}" ${card.external ? 'target="_blank" rel="noopener noreferrer"' : ""} class="update-visual-card" style="background-image:url('${card.img}');">
              <div class="update-visual-top">
                <span class="update-visual-pill">${card.badge}</span>
              </div>
              <div class="update-visual-bottom">
                <div>
                  <h3 class="update-visual-title">${card.title}</h3>
                  <div class="update-visual-meta">${card.meta}</div>
                </div>
                <span class="update-visual-arrow" aria-hidden="true">${icon(card.external ? "external" : "chevronRight", 18)}</span>
              </div>
            </a>`
            )
            .join("")}
        </div>
      </section>
    </div>
  `;

  async function renderFloatingVehicleCard() {
    const mount = document.getElementById("my-vehicle-mount");
    if (!mount) return;
    if (activeAvatarController) {
      activeAvatarController.dispose();
      activeAvatarController = null;
    }

    const active = vehicles.find((v) => v.isActive) || vehicles[0] || null;
    const titleText = active
      ? `${active.brand} ${active.model}`
      : t("vehicleEmptyHeadline");
    const subMeta = active
      ? `${active.year}${active.engineCc ? ` • ${active.engineCc} CC` : ""}${active.registrationNumber ? ` • ${active.registrationNumber}` : ""}`
      : t("vehicleEmptySub");

    mount.innerHTML = `
      <div class="floating-vehicle-card">
        <div class="floating-vehicle-header">
          <h1 class="floating-vehicle-title">${titleText}</h1>
          <button type="button" class="chevron-circle-btn" id="garage-dropdown-toggle" aria-label="${t("myGarageLabel")}" aria-expanded="${garageMenuOpen}">
            ${icon("chevronDown", 18)}
          </button>
        </div>

        <div class="floating-vehicle-body">
          <div>
            <button type="button" class="vehicle-action-pill" id="vehicle-primary-pill-btn">
              ${icon(active ? (active.vehicleKind === "car" ? "car" : "bike") : "plus", 18)}
              <span>${active ? t("vehicleActionPill") : t("vehicleAddPill")}</span>
            </button>
            <div class="vehicle-sub-meta">
              ${icon("clock", 14)}
              <span>${subMeta}</span>
            </div>
            <div class="chip-row" style="margin-top:0.55rem;">
              <a href="#maintenance" class="badge badge-neutral" style="text-decoration:none;">${icon("wrench", 11)} ${state.lang === "bn" ? "রক্ষণাবেক্ষণ" : "Maintenance"}</a>
              <a href="#doc-tracker" class="badge badge-neutral" style="text-decoration:none;">${icon("calendar", 11)} ${state.lang === "bn" ? "কাগজের মেয়াদ" : "Doc Expiry"}</a>
            </div>
          </div>

          <div class="mini-3d-stage" id="vehicle-3d-stage" title="${t("dragToRotateHint")}"></div>
        </div>

        ${
          garageMenuOpen
            ? `
          <div style="margin-top:0.85rem;padding-top:0.85rem;border-top:1px solid var(--border-color);display:flex;flex-direction:column;gap:0.6rem;">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.45rem;">
              <span style="font-size:0.8rem;font-weight:700;color:var(--text-muted);">${t("myGarageLabel")}</span>
              <div class="chip-row">
                <button type="button" class="btn btn-primary btn-sm" id="add-vehicle-hero-btn">${icon("plus", 14)} ${t("addMyVehicleBtn")}</button>
                ${
                  active
                    ? `
                  <button type="button" class="btn btn-secondary btn-sm" id="edit-active-veh-btn">${icon("edit", 14)} ${t("editBtn")}</button>
                  <button type="button" class="btn btn-danger btn-sm" id="del-active-veh-btn">${icon("trash", 14)} ${t("deleteBtn")}</button>
                `
                    : ""
                }
              </div>
            </div>
            ${
              vehicles.length
                ? `<div class="filter-scroll">
                    ${vehicles
                      .map(
                        (v) => `
                        <button type="button" class="filter-pill ${v.id === active?.id ? "active" : ""}" data-switch-veh="${v.id}">
                          <span class="color-dot" style="background:${v.color};vertical-align:middle;margin-right:4px;"></span>
                          ${v.brand} ${v.model} (${v.year})
                        </button>`
                      )
                      .join("")}
                  </div>`
                : ""
            }
          </div>`
            : ""
        }
      </div>
    `;

    const stageEl = document.getElementById("vehicle-3d-stage");
    mountVehicleAvatar(
      stageEl,
      active || { vehicleKind: "motorcycle", color: "#047857" }
    ).then((ctrl) => {
      activeAvatarController = ctrl;
    });

    const openAdd = () =>
      openVehicleModal(null, async () => {
        vehicles = await api.getVehicles();
        garageMenuOpen = true;
        await renderFloatingVehicleCard();
      });

    document.getElementById("garage-dropdown-toggle")?.addEventListener("click", () => {
      garageMenuOpen = !garageMenuOpen;
      renderFloatingVehicleCard();
    });

    document.getElementById("vehicle-primary-pill-btn")?.addEventListener("click", () => {
      if (!active) {
        openAdd();
      } else {
        openVehicleModal(active, async () => {
          vehicles = await api.getVehicles();
          await renderFloatingVehicleCard();
        });
      }
    });

    document.getElementById("add-vehicle-hero-btn")?.addEventListener("click", openAdd);

    document.getElementById("edit-active-veh-btn")?.addEventListener("click", () => {
      if (!active) return;
      openVehicleModal(active, async () => {
        vehicles = await api.getVehicles();
        await renderFloatingVehicleCard();
      });
    });

    document.getElementById("del-active-veh-btn")?.addEventListener("click", async () => {
      if (!active) return;
      try {
        await api.deleteVehicle(active.id);
        vehicles = await api.getVehicles();
        showToast(t("vehicleDeletedToast"));
        await renderFloatingVehicleCard();
      } catch (err) {
        showToast(err.message || t("errorLoad"));
      }
    });

    mount.querySelectorAll("[data-switch-veh]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const vid = btn.getAttribute("data-switch-veh");
        try {
          await api.activateVehicle(vid);
          vehicles = await api.getVehicles();
          await renderFloatingVehicleCard();
        } catch (err) {
          showToast(err.message || t("errorLoad"));
        }
      });
    });
  }

  await renderFloatingVehicleCard();

  function openMoreServicesModal() {
    const root = document.getElementById("more-sheet-root");
    if (!root) return;
    root.innerHTML = `
      <div class="modal-backdrop" id="more-services-backdrop" role="dialog" aria-modal="true" aria-label="${t("navMore")}">
        <div class="modal-panel">
          <div style="padding:1rem 1.2rem;border-bottom:1px solid var(--border-color);display:flex;align-items:center;justify-content:space-between;">
            <strong>${t("navMore")} — ${t("ourServiceTitle")}</strong>
            <button type="button" class="icon-btn" id="close-more-services-modal" aria-label="${t("close")}">${icon("x", 18)}</button>
          </div>
          <div class="modal-body">
            <div class="service-grid-4" style="grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:0.75rem;">
              ${moreServiceItems
                .map(
                  (item) => `
                <a href="${item.href}" class="service-square-tile more-service-link">
                  <span class="service-tile-icon ${item.cls}">${icon(item.icon, 24)}</span>
                  <span class="service-tile-label">${t(item.labelKey)}</span>
                </a>`
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>
    `;
    const close = () => { root.innerHTML = ""; };
    document.getElementById("close-more-services-modal")?.addEventListener("click", close);
    document.getElementById("more-services-backdrop")?.addEventListener("click", (e) => {
      if (e.target.id === "more-services-backdrop") close();
    });
    root.querySelectorAll(".more-service-link").forEach((a) => a.addEventListener("click", close));
  }

  document.getElementById("our-service-more-btn")?.addEventListener("click", openMoreServicesModal);

  renderGlobalSearchSection(document.getElementById("home-global-search-mount"), () => {
    window.location.hash = "#map";
  });
}
