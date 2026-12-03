/** Feature 03: My Garage Hub Page (Saved 3D Vehicles + Maintenance + Document Expiry Tracker). */

import { api } from "../api.js";
import { openVehicleModal } from "../components/addVehicleModal.js";
import { showToast } from "../components/navbar.js";
import { mountVehicleAvatar } from "../components/vehicleAvatar.js";
import { t } from "../i18n.js";
import { icon } from "../icons.js";
import { state } from "../state.js";

let garageAvatarCtrl = null;

export async function renderGarage(container) {
  if (garageAvatarCtrl) {
    garageAvatarCtrl.dispose();
    garageAvatarCtrl = null;
  }

  let vehicles = await api.getVehicles().catch(() => []);

  async function draw() {
    if (garageAvatarCtrl) {
      garageAvatarCtrl.dispose();
      garageAvatarCtrl = null;
    }

    const active = vehicles.find((v) => v.isActive) || vehicles[0] || null;
    const maintCount = (state.maintenanceRecords || []).length;
    const docCount = (state.trackedDocuments || []).length;

    container.innerHTML = `
      <div class="page-enter" style="display:flex;flex-direction:column;gap:1.15rem;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
          <div>
            <h1>${t("garageHubTitle")}</h1>
            <p style="margin:0;">${t("garageHubSub")}</p>
          </div>
          ${
            active
              ? `<button type="button" class="btn btn-primary btn-sm" id="garage-add-btn">
                  ${icon("plus", 16)} ${t("addMyVehicleBtn")}
                </button>`
              : ""
          }
        </div>

        <!-- Active 3D Vehicle Showcase -->
        <section class="card">
          ${
            active
              ? `
            <div class="vehicle-showcase-panel" style="background:transparent;border:none;padding:0;">
              <div class="avatar-stage" id="garage-3d-stage" style="height:220px;">
                <div class="avatar-overlay-top">
                  <span class="badge badge-teal">${t("illustrative3DBadge")}</span>
                  <button type="button" class="btn btn-secondary btn-sm" id="garage-reset-cam">${t("resetView")}</button>
                </div>
                <div class="avatar-overlay-bottom">
                  <span class="badge badge-neutral" style="font-size:0.7rem;">${t("dragToRotateHint")}</span>
                </div>
              </div>
              <div class="vehicle-specs-col">
                <div>
                  <span class="badge ${active.vehicleKind === "car" ? "badge-teal" : "badge-emerald"}">${active.vehicleKind === "car" ? t("vehTypeCar") : t("vehTypeBike")}</span>
                  <h2 style="margin:0.35rem 0 0.65rem;">${active.brand} ${active.model}</h2>
                  <div class="spec-pills-grid">
                    <div class="spec-mini-box"><div class="spec-mini-label">${t("labelYear")}</div><div class="spec-mini-val">${active.year}</div></div>
                    <div class="spec-mini-box"><div class="spec-mini-label">${t("labelColor")}</div><div class="spec-mini-val"><span class="color-dot" style="background:${active.color};"></span> ${active.colorName}</div></div>
                    <div class="spec-mini-box"><div class="spec-mini-label">${t("labelCc")}</div><div class="spec-mini-val">${active.engineCc ? `${active.engineCc} CC` : "—"}</div></div>
                    <div class="spec-mini-box"><div class="spec-mini-label">${t("labelRegNo")}</div><div class="spec-mini-val">${active.registrationNumber || "—"}</div></div>
                  </div>
                </div>
                <div class="chip-row">
                  <button type="button" class="btn btn-secondary btn-sm" id="garage-edit-active">${icon("edit", 14)} ${t("editBtn")}</button>
                  <button type="button" class="btn btn-danger btn-sm" id="garage-del-active">${icon("trash", 14)} ${t("deleteBtn")}</button>
                </div>
              </div>
            </div>`
              : `
            <div style="text-align:center;padding:1.5rem 0.5rem;">
              <h3>${t("noVehicleTitle")}</h3>
              <p style="max-width:440px;margin:0.3rem auto 1rem;">${t("noVehicleDesc")}</p>
              <button type="button" class="btn btn-primary" id="garage-empty-add">${icon("plus", 16)} ${t("addFirstVehicleBtn")}</button>
            </div>`
          }

          ${
            vehicles.length > 1
              ? `
            <div class="garage-pill-bar">
              <span style="font-size:0.8rem;font-weight:700;color:var(--text-muted);align-self:center;">${t("myGarageLabel")}</span>
              ${vehicles
                .map(
                  (v) => `
                  <button type="button" class="filter-pill ${v.id === active?.id ? "active" : ""}" data-gswitch="${v.id}">
                    ${v.brand} ${v.model} (${v.year})
                  </button>`
                )
                .join("")}
            </div>`
              : ""
          }
        </section>

        <!-- Maintenance & Document Expiry Cards -->
        <section class="grid-2">
          <a href="#maintenance" class="card card-interactive" style="text-decoration:none;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;">
              <div class="vehicle-icon-box" style="width:46px;height:46px;">${icon("wrench", 22)}</div>
              <span class="badge badge-emerald">${maintCount} ${state.lang === "bn" ? "টি রেকর্ড" : "Records"}</span>
            </div>
            <h3 style="margin-top:0.75rem;">${t("maintTitle")}</h3>
            <p style="font-size:0.86rem;margin:0;">${t("maintSub")}</p>
          </a>

          <a href="#doc-tracker" class="card card-interactive" style="text-decoration:none;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;">
              <div class="vehicle-icon-box teal" style="width:46px;height:46px;">${icon("calendar", 22)}</div>
              <span class="badge badge-teal">${docCount} ${state.lang === "bn" ? "টি নথি" : "Documents"}</span>
            </div>
            <h3 style="margin-top:0.75rem;">${t("docTrackerTitle")}</h3>
            <p style="font-size:0.86rem;margin:0;">${t("docTrackerSub")}</p>
          </a>
        </section>
      </div>
    `;

    const stage = document.getElementById("garage-3d-stage");
    if (stage && active) {
      mountVehicleAvatar(stage, active).then((ctrl) => {
        garageAvatarCtrl = ctrl;
      });
    }

    const openAdd = () =>
      openVehicleModal(null, async () => {
        vehicles = await api.getVehicles();
        draw();
      });

    document.getElementById("garage-add-btn")?.addEventListener("click", openAdd);
    document.getElementById("garage-empty-add")?.addEventListener("click", openAdd);
    document.getElementById("garage-reset-cam")?.addEventListener("click", () => garageAvatarCtrl?.reset());

    document.getElementById("garage-edit-active")?.addEventListener("click", () => {
      if (!active) return;
      openVehicleModal(active, async () => {
        vehicles = await api.getVehicles();
        draw();
      });
    });

    document.getElementById("garage-del-active")?.addEventListener("click", async () => {
      if (!active) return;
      await api.deleteVehicle(active.id);
      vehicles = await api.getVehicles();
      showToast(t("vehicleDeletedToast"));
      draw();
    });

    container.querySelectorAll("[data-gswitch]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        await api.activateVehicle(btn.getAttribute("data-gswitch"));
        vehicles = await api.getVehicles();
        draw();
      });
    });
  }

  draw();
}
