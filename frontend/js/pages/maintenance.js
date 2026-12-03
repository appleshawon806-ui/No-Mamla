/** Feature 04: Vehicle Maintenance Reminder Page (Local-First Storage). */

import { api } from "../api.js";
import { showToast } from "../components/navbar.js";
import { t } from "../i18n.js";
import { icon } from "../icons.js";
import { deleteMaintenanceRecord, saveMaintenanceRecord, state } from "../state.js";

const CATEGORIES = [
  { key: "engine_oil", bn: "ইঞ্জিন অয়েল পরিবর্তন", en: "Engine Oil Change" },
  { key: "oil_filter", bn: "অয়েল ফিল্টার", en: "Oil Filter" },
  { key: "air_filter", bn: "এয়ার ফিল্টার", en: "Air Filter" },
  { key: "brake_inspection", bn: "ব্রেক পরীক্ষা", en: "Brake Inspection" },
  { key: "brake_pad", bn: "ব্রেক প্যাড পরিবর্তন", en: "Brake Pad Replacement" },
  { key: "chain", bn: "চেইন রক্ষণাবেক্ষণ", en: "Chain Maintenance" },
  { key: "tyre", bn: "টায়ার পরীক্ষা", en: "Tyre Inspection" },
  { key: "battery", bn: "ব্যাটারি চেক", en: "Battery Check" },
  { key: "coolant", bn: "কুল্যান্ট চেক (প্রাইভেট কার)", en: "Coolant Check (Car)" },
  { key: "general_service", bn: "জেনারেল সার্ভিসিং", en: "General Servicing" },
  { key: "other", bn: "অন্যান্য রক্ষণাবেক্ষণ", en: "Other Maintenance" },
];

export function computeMaintenanceStatus(record, currentOdo = null) {
  if (record.completed) return "completed";
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let overdue = false;
  let dueSoon = false;

  if (record.nextServiceDate) {
    const due = new Date(`${record.nextServiceDate}T00:00:00`);
    const diffDays = Math.ceil((due - today) / 86400000);
    const warnDays = Number(record.remindDaysBefore || 7);
    if (diffDays < 0) overdue = true;
    else if (diffDays <= warnDays) dueSoon = true;
  }

  if (currentOdo != null && record.nextServiceMileage) {
    const remainingKm = Number(record.nextServiceMileage) - Number(currentOdo);
    const warnKm = Number(record.remindKmBefore || 300);
    if (remainingKm <= 0) overdue = true;
    else if (remainingKm <= warnKm) dueSoon = true;
  }

  if (overdue) return "overdue";
  if (dueSoon) return "due_soon";
  return "upcoming";
}

function statusBadgeHtml(status) {
  if (status === "completed") return `<span class="badge badge-emerald">${icon("check", 12)} ${t("maintStatusCompleted")}</span>`;
  if (status === "overdue") return `<span class="badge badge-red">${icon("alert", 12)} ${t("maintStatusOverdue")}</span>`;
  if (status === "due_soon") return `<span class="badge badge-amber">${icon("clock", 12)} ${t("maintStatusDueSoon")}</span>`;
  return `<span class="badge badge-teal">${t("maintStatusUpcoming")}</span>`;
}

export async function renderMaintenance(container) {
  const vehicles = await api.getVehicles().catch(() => []);
  let editingId = null;
  let showForm = false;

  function catLabel(key) {
    const found = CATEGORIES.find((c) => c.key === key);
    if (!found) return key;
    return state.lang === "bn" ? found.bn : found.en;
  }

  function draw() {
    const records = state.maintenanceRecords || [];
    const latestOdo = records.reduce((mx, r) => (r.odometer && Number(r.odometer) > mx ? Number(r.odometer) : mx), 0);
    const sortedByDate = [...records].sort((a, b) => (b.serviceDate || "").localeCompare(a.serviceDate || ""));
    const lastDate = sortedByDate[0]?.serviceDate || "—";

    const enriched = records.map((r) => ({ ...r, computedStatus: computeMaintenanceStatus(r, latestOdo || null) }));
    const upcomingList = enriched.filter((r) => r.computedStatus !== "completed");
    const nextUpcoming = [...upcomingList].sort((a, b) => (a.nextServiceDate || "9999").localeCompare(b.nextServiceDate || "9999"))[0];
    const editingItem = editingId ? records.find((r) => r.id === editingId) : null;
    const notifGranted = typeof Notification !== "undefined" && Notification.permission === "granted";

    container.innerHTML = `
      <div class="page-enter" style="display:flex;flex-direction:column;gap:1.15rem;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
          <div>
            <h1>${t("maintTitle")}</h1>
            <p style="margin:0;">${t("maintSub")}</p>
          </div>
          <div class="chip-row">
            <button type="button" class="btn btn-secondary btn-sm" id="maint-notif-btn">
              ${icon("bell", 14)} ${notifGranted ? t("maintNotifEnabled") : t("maintEnableNotif")}
            </button>
            <button type="button" class="btn btn-primary btn-sm" id="maint-toggle-form-btn">
              ${icon("plus", 15)} ${t("maintAddBtn")}
            </button>
          </div>
        </div>

        <!-- Summary Dashboard Cards -->
        <div class="grid-4">
          <div class="card">
            <div class="spec-mini-label">${t("maintNextService")}</div>
            <div style="font-weight:800;font-size:1rem;margin-top:0.25rem;color:var(--brand-primary);">
              ${nextUpcoming ? catLabel(nextUpcoming.category) : "—"}
            </div>
            <div style="font-size:0.78rem;color:var(--text-muted);">${nextUpcoming?.nextServiceDate || (nextUpcoming?.nextServiceMileage ? `${nextUpcoming.nextServiceMileage} km` : "—")}</div>
          </div>
          <div class="card">
            <div class="spec-mini-label">${t("maintLastDate")}</div>
            <div style="font-weight:800;font-size:1.05rem;margin-top:0.25rem;">${lastDate}</div>
          </div>
          <div class="card">
            <div class="spec-mini-label">${t("maintCurrentOdo")}</div>
            <div style="font-weight:800;font-size:1.05rem;margin-top:0.25rem;">${latestOdo ? `${latestOdo.toLocaleString()} km` : "—"}</div>
          </div>
          <div class="card">
            <div class="spec-mini-label">${t("maintUpcomingTasks")}</div>
            <div style="font-weight:800;font-size:1.05rem;margin-top:0.25rem;">${upcomingList.length}</div>
          </div>
        </div>

        <div class="detail-box" style="font-size:0.82rem;">${t("maintScheduleNote")}</div>

        <!-- Add / Edit Maintenance Form -->
        ${
          showForm || editingItem
            ? `
          <section class="card">
            <h2 style="margin-bottom:0.85rem;">${editingItem ? t("maintEditBtn") : t("maintAddBtn")}</h2>
            <form id="maintenance-form" style="display:flex;flex-direction:column;gap:0.85rem;">
              <div class="form-grid">
                <div class="form-field">
                  <label for="m-vehicle">${t("maintVehicleLabel")}</label>
                  <select id="m-vehicle">
                    <option value="">${state.lang === "bn" ? "সাধারণ যানবাহন" : "General Vehicle"}</option>
                    ${vehicles
                      .map((v) => `<option value="${v.id}" ${editingItem?.vehicleId === v.id ? "selected" : ""}>${v.brand} ${v.model} (${v.year})</option>`)
                      .join("")}
                  </select>
                </div>
                <div class="form-field">
                  <label for="m-category">${t("maintCategoryLabel")}</label>
                  <select id="m-category">
                    ${CATEGORIES.map((c) => `<option value="${c.key}" ${editingItem?.category === c.key ? "selected" : ""}>${state.lang === "bn" ? c.bn : c.en}</option>`).join("")}
                  </select>
                </div>
                <div class="form-field">
                  <label for="m-date">${t("maintDateLabel")}</label>
                  <input id="m-date" type="date" required value="${editingItem?.serviceDate || new Date().toISOString().slice(0, 10)}" />
                </div>
                <div class="form-field">
                  <label for="m-odo">${t("maintOdoLabel")}</label>
                  <input id="m-odo" type="number" min="0" value="${editingItem?.odometer || ""}" placeholder="12500" />
                </div>
                <div class="form-field">
                  <label for="m-next-date">${t("maintNextDateLabel")}</label>
                  <input id="m-next-date" type="date" value="${editingItem?.nextServiceDate || ""}" />
                </div>
                <div class="form-field">
                  <label for="m-next-km">${t("maintNextKmLabel")}</label>
                  <input id="m-next-km" type="number" min="0" value="${editingItem?.nextServiceMileage || ""}" placeholder="15000" />
                </div>
                <div class="form-field">
                  <label for="m-cost">${t("maintCostLabel")}</label>
                  <input id="m-cost" type="number" min="0" value="${editingItem?.cost || ""}" placeholder="1200" />
                </div>
                <div class="form-field">
                  <label for="m-status">${t("maintStatusLabel")}</label>
                  <select id="m-status">
                    <option value="active" ${!editingItem?.completed ? "selected" : ""}>${t("maintStatusUpcoming")} / Reminder</option>
                    <option value="completed" ${editingItem?.completed ? "selected" : ""}>${t("maintStatusCompleted")}</option>
                  </select>
                </div>
                <div class="form-field">
                  <label for="m-desc">${t("maintDescLabel")}</label>
                  <input id="m-desc" value="${(editingItem?.description || "").replace(/"/g, "&quot;")}" placeholder="${state.lang === "bn" ? "যেমন: 10W-40 ফুল সিনথেটিক" : "e.g., 10W-40 Synthetic Oil"}" />
                </div>
                <div class="form-field">
                  <label for="m-notes">${t("maintNotesLabel")}</label>
                  <input id="m-notes" value="${(editingItem?.notes || "").replace(/"/g, "&quot;")}" />
                </div>
              </div>
              <div style="display:flex;gap:0.5rem;">
                <button type="submit" class="btn btn-primary btn-sm">${icon("check", 15)} ${t("saveVehicleBtn").replace(t("saveVehicleBtn"), editingItem ? t("updateContactBtn") : t("maintAddBtn"))}</button>
                <button type="button" class="btn btn-secondary btn-sm" id="m-cancel-btn">${t("cancelEditBtn")}</button>
              </div>
            </form>
          </section>`
            : ""
        }

        <!-- Maintenance Records List -->
        ${
          enriched.length
            ? `
          <div class="grid-2">
            ${enriched
              .map((r) => {
                const veh = vehicles.find((v) => v.id === r.vehicleId);
                return `
                  <article class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:0.75rem;">
                    <div>
                      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;margin-bottom:0.4rem;">
                        ${statusBadgeHtml(r.computedStatus)}
                        <span style="font-size:0.78rem;color:var(--text-muted);">${r.serviceDate}</span>
                      </div>
                      <h3>${catLabel(r.category)}</h3>
                      ${veh ? `<div style="font-size:0.8rem;font-weight:600;color:var(--brand-primary);margin-bottom:0.25rem;">${veh.brand} ${veh.model}</div>` : ""}
                      ${r.description ? `<p style="font-size:0.86rem;margin-bottom:0.35rem;">${r.description}</p>` : ""}
                      <div style="font-size:0.8rem;color:var(--text-muted);display:flex;flex-wrap:wrap;gap:0.75rem;">
                        ${r.odometer ? `<span>Odo: <strong>${r.odometer} km</strong></span>` : ""}
                        ${r.nextServiceDate ? `<span>Next: <strong>${r.nextServiceDate}</strong></span>` : ""}
                        ${r.nextServiceMileage ? `<span>Next km: <strong>${r.nextServiceMileage} km</strong></span>` : ""}
                        ${r.cost ? `<span>BDT <strong>${r.cost}</strong></span>` : ""}
                      </div>
                    </div>
                    <div class="chip-row" style="padding-top:0.6rem;border-top:1px solid var(--border-color);">
                      ${
                        !r.completed
                          ? `<button type="button" class="btn btn-secondary btn-sm" data-mcomplete="${r.id}">${icon("check", 14)} ${t("maintStatusCompleted")}</button>`
                          : ""
                      }
                      <button type="button" class="btn btn-secondary btn-sm" data-medit="${r.id}">${icon("edit", 14)} ${t("editBtn")}</button>
                      <button type="button" class="btn btn-danger btn-sm" data-mdel="${r.id}">${icon("trash", 14)}</button>
                    </div>
                  </article>`;
              })
              .join("")}
          </div>`
            : `
          <div class="card" style="text-align:center;padding:2rem;">
            <div class="vehicle-icon-box" style="margin:0 auto 0.8rem;">${icon("wrench", 24)}</div>
            <h3>${t("maintEmptyTitle")}</h3>
            <p style="max-width:440px;margin:0.3rem auto 1rem;">${t("maintEmptyDesc")}</p>
          </div>`
        }
      </div>
    `;

    document.getElementById("maint-toggle-form-btn")?.addEventListener("click", () => {
      editingId = null;
      showForm = !showForm;
      draw();
    });

    document.getElementById("m-cancel-btn")?.addEventListener("click", () => {
      editingId = null;
      showForm = false;
      draw();
    });

    document.getElementById("maint-notif-btn")?.addEventListener("click", async () => {
      if (typeof Notification === "undefined") {
        showToast(t("voiceUnavailable"));
        return;
      }
      const perm = await Notification.requestPermission();
      if (perm === "granted") {
        showToast(t("maintNotifEnabled"));
        draw();
      }
    });

    document.getElementById("maintenance-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const rec = {
        id: editingId || `mnt-${Date.now().toString(36)}`,
        vehicleId: document.getElementById("m-vehicle").value,
        category: document.getElementById("m-category").value,
        serviceDate: document.getElementById("m-date").value,
        odometer: document.getElementById("m-odo").value ? Number(document.getElementById("m-odo").value) : null,
        nextServiceDate: document.getElementById("m-next-date").value || "",
        nextServiceMileage: document.getElementById("m-next-km").value ? Number(document.getElementById("m-next-km").value) : null,
        cost: document.getElementById("m-cost").value ? Number(document.getElementById("m-cost").value) : null,
        description: document.getElementById("m-desc").value.trim(),
        notes: document.getElementById("m-notes").value.trim(),
        completed: document.getElementById("m-status").value === "completed",
      };
      saveMaintenanceRecord(rec);
      editingId = null;
      showForm = false;
      showToast(t("contactSavedToast").replace(t("contactSavedToast"), t("maintTitle")));
      draw();
    });

    container.querySelectorAll("[data-mcomplete]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-mcomplete");
        const rec = state.maintenanceRecords.find((x) => x.id === id);
        if (rec) {
          saveMaintenanceRecord({ ...rec, completed: true });
          draw();
        }
      });
    });

    container.querySelectorAll("[data-medit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        editingId = btn.getAttribute("data-medit");
        showForm = true;
        draw();
      });
    });

    container.querySelectorAll("[data-mdel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        deleteMaintenanceRecord(btn.getAttribute("data-mdel"));
        draw();
      });
    });
  }

  draw();
}
