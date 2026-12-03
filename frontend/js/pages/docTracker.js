/** Feature 05: Vehicle Documents & Expiry Tracker Page (Privacy-First Local Storage). */

import { api } from "../api.js";
import { showToast } from "../components/navbar.js";
import { t } from "../i18n.js";
import { icon } from "../icons.js";
import { deleteTrackedDocument, saveTrackedDocument, state } from "../state.js";

const DOC_TYPES = [
  { key: "registration", bn: "রেজিস্ট্রেশন সার্টিফিকেট (ব্লু বুক)", en: "Vehicle Registration (Blue Book)" },
  { key: "tax_token", bn: "ট্যাক্স টোকেন", en: "Tax Token" },
  { key: "fitness", bn: "ফিটনেস সার্টিফিকেট (প্রাইভেট কার)", en: "Fitness Certificate (Car)" },
  { key: "insurance", bn: "বীমা (ইন্স্যুরেন্স)", en: "Vehicle Insurance" },
  { key: "driving_license", bn: "ড্রাইভিং লাইসেন্স", en: "Driving License" },
];

export function computeDocExpiry(expiryDateStr, remindDays = 30) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const exp = new Date(`${expiryDateStr}T00:00:00`);
  const diffDays = Math.round((exp - today) / 86400000);

  if (diffDays < 0) return { status: "expired", diffDays };
  if (diffDays === 0) return { status: "expires_today", diffDays };
  if (diffDays <= Number(remindDays || 30)) return { status: "expiring_soon", diffDays };
  return { status: "valid", diffDays };
}

function docStatusBadge(status) {
  if (status === "valid") return `<span class="badge badge-emerald">${icon("check", 12)} ${t("docStatusValid")}</span>`;
  if (status === "expiring_soon") return `<span class="badge badge-amber">${icon("clock", 12)} ${t("docStatusExpiringSoon")}</span>`;
  if (status === "expires_today") return `<span class="badge badge-red">${icon("alert", 12)} ${t("docStatusExpiresToday")}</span>`;
  return `<span class="badge badge-red">${icon("alert", 12)} ${t("docStatusExpired")}</span>`;
}

export async function renderDocTracker(container) {
  const vehicles = await api.getVehicles().catch(() => []);
  let editingId = null;
  let showForm = false;

  function draw() {
    const docs = state.trackedDocuments || [];
    const enriched = docs
      .map((d) => ({ ...d, ...computeDocExpiry(d.expiryDate, d.remindDaysBefore) }))
      .sort((a, b) => a.diffDays - b.diffDays);

    const editingItem = editingId ? docs.find((d) => d.id === editingId) : null;

    container.innerHTML = `
      <div class="page-enter" style="display:flex;flex-direction:column;gap:1.15rem;">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;">
          <div>
            <h1>${t("docTrackerTitle")}</h1>
            <p style="margin:0;">${t("docTrackerSub")}</p>
          </div>
          <div class="chip-row">
            <a href="#documents" class="btn btn-secondary btn-sm">${t("docsComparisonTitle").split(":")[0]}</a>
            <button type="button" class="btn btn-primary btn-sm" id="doc-toggle-form-btn">
              ${icon("plus", 15)} ${t("docAddBtn")}
            </button>
          </div>
        </div>

        <div class="disclaimer-box" style="background:var(--info-soft);border-color:var(--info-border);">
          <strong>${icon("shieldCheck", 15)}</strong> ${t("docPrivacyNotice")}
        </div>

        ${
          showForm || editingItem
            ? `
          <section class="card">
            <h2 style="margin-bottom:0.85rem;">${editingItem ? t("editBtn") : t("docAddBtn")}</h2>
            <form id="doc-tracker-form" style="display:flex;flex-direction:column;gap:0.85rem;">
              <div class="form-grid">
                <div class="form-field">
                  <label for="dt-type">${t("docNameLabel")}</label>
                  <select id="dt-type">
                    ${DOC_TYPES.map((dt) => `<option value="${dt.key}" ${editingItem?.category === dt.key ? "selected" : ""}>${state.lang === "bn" ? dt.bn : dt.en}</option>`).join("")}
                  </select>
                </div>
                <div class="form-field">
                  <label for="dt-vehicle">${t("docVehicleLabel")}</label>
                  <select id="dt-vehicle">
                    <option value="personal">${state.lang === "bn" ? "ব্যক্তিগত / প্রযোজ্য যানবাহন" : "Personal / General"}</option>
                    ${vehicles.map((v) => `<option value="${v.id}" ${editingItem?.vehicleId === v.id ? "selected" : ""}>${v.brand} ${v.model} (${v.year})</option>`).join("")}
                  </select>
                </div>
                <div class="form-field">
                  <label for="dt-issue">${t("docIssueLabel")}</label>
                  <input id="dt-issue" type="date" value="${editingItem?.issueDate || ""}" />
                </div>
                <div class="form-field">
                  <label for="dt-expiry">${t("docExpiryLabel")}</label>
                  <input id="dt-expiry" type="date" required value="${editingItem?.expiryDate || ""}" />
                </div>
                <div class="form-field">
                  <label for="dt-remind">${t("docReminderDaysLabel")}</label>
                  <select id="dt-remind">
                    <option value="30" ${String(editingItem?.remindDaysBefore || 30) === "30" ? "selected" : ""}>30 ${state.lang === "bn" ? "দিন আগে" : "days before"}</option>
                    <option value="15" ${String(editingItem?.remindDaysBefore) === "15" ? "selected" : ""}>15 ${state.lang === "bn" ? "দিন আগে" : "days before"}</option>
                    <option value="7" ${String(editingItem?.remindDaysBefore) === "7" ? "selected" : ""}>7 ${state.lang === "bn" ? "দিন আগে" : "days before"}</option>
                    <option value="1" ${String(editingItem?.remindDaysBefore) === "1" ? "selected" : ""}>1 ${state.lang === "bn" ? "দিন আগে" : "day before"}</option>
                  </select>
                </div>
                <div class="form-field">
                  <label for="dt-num">${t("docNumberLabel")}</label>
                  <input id="dt-num" value="${(editingItem?.docNumber || "").replace(/"/g, "&quot;")}" placeholder="Optional" />
                </div>
                <div class="form-field" style="grid-column:1 / -1;">
                  <label for="dt-notes">${t("maintNotesLabel")}</label>
                  <input id="dt-notes" value="${(editingItem?.notes || "").replace(/"/g, "&quot;")}" />
                </div>
              </div>
              <div style="display:flex;gap:0.5rem;">
                <button type="submit" class="btn btn-primary btn-sm">${icon("check", 15)} ${editingItem ? t("updateContactBtn") : t("docAddBtn")}</button>
                <button type="button" class="btn btn-secondary btn-sm" id="dt-cancel-btn">${t("cancelEditBtn")}</button>
              </div>
            </form>
          </section>`
            : ""
        }

        ${
          enriched.length
            ? `
          <div class="grid-2">
            ${enriched
              .map((d) => {
                const veh = vehicles.find((v) => v.id === d.vehicleId);
                const expDateObj = new Date(`${d.expiryDate}T00:00:00`);
                const monthLabel = expDateObj.toLocaleString(state.lang === "bn" ? "bn-BD" : "en-US", { month: "short" });
                const dayNum = expDateObj.getDate();
                const yearNum = expDateObj.getFullYear();
                const validityMsg =
                  d.diffDays < 0
                    ? `${Math.abs(d.diffDays)} ${t("docDaysOverdue")}`
                    : d.diffDays === 0
                    ? t("docStatusExpiresToday")
                    : `${d.diffDays} ${t("docDaysLeft")}`;

                return `
                  <article class="card" style="display:flex;gap:0.9rem;align-items:flex-start;">
                    <div class="cal-date-box ${d.status}">
                      <span class="cal-month">${monthLabel}</span>
                      <span class="cal-day">${dayNum}</span>
                      <span class="cal-year">${yearNum}</span>
                    </div>
                    <div style="flex:1;min-width:0;">
                      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:0.4rem;margin-bottom:0.35rem;">
                        ${docStatusBadge(d.status)}
                        <span class="badge badge-neutral">${validityMsg}</span>
                      </div>
                      <h3 style="margin-bottom:0.2rem;">${d.name}</h3>
                      ${veh ? `<div style="font-size:0.8rem;font-weight:600;color:var(--brand-primary);">${veh.brand} ${veh.model}</div>` : ""}
                      <div style="font-size:0.8rem;color:var(--text-muted);margin-top:0.2rem;">
                        ${t("docExpiryLabel")}: <strong>${d.expiryDate}</strong>
                        ${d.docNumber ? ` • #${d.docNumber}` : ""}
                      </div>
                      ${d.notes ? `<div style="font-size:0.8rem;color:var(--text-secondary);margin-top:0.2rem;">${d.notes}</div>` : ""}
                      <div class="chip-row" style="margin-top:0.65rem;">
                        <button type="button" class="btn btn-secondary btn-sm" data-dedit="${d.id}">${icon("edit", 13)} ${t("editBtn")}</button>
                        <button type="button" class="btn btn-danger btn-sm" data-ddel="${d.id}">${icon("trash", 13)}</button>
                      </div>
                    </div>
                  </article>`;
              })
              .join("")}
          </div>`
            : `
          <div class="card" style="text-align:center;padding:2rem;">
            <div class="vehicle-icon-box teal" style="margin:0 auto 0.8rem;">${icon("calendar", 24)}</div>
            <h3>${t("docEmptyTitle")}</h3>
            <p style="max-width:440px;margin:0.3rem auto 1rem;">${t("docEmptyDesc")}</p>
          </div>`
        }
      </div>
    `;

    document.getElementById("doc-toggle-form-btn")?.addEventListener("click", () => {
      editingId = null;
      showForm = !showForm;
      draw();
    });
    document.getElementById("dt-cancel-btn")?.addEventListener("click", () => {
      editingId = null;
      showForm = false;
      draw();
    });

    document.getElementById("doc-tracker-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const catKey = document.getElementById("dt-type").value;
      const catObj = DOC_TYPES.find((c) => c.key === catKey);
      const doc = {
        id: editingId || `doc-${Date.now().toString(36)}`,
        category: catKey,
        name: state.lang === "bn" ? catObj.bn : catObj.en,
        vehicleId: document.getElementById("dt-vehicle").value,
        issueDate: document.getElementById("dt-issue").value || "",
        expiryDate: document.getElementById("dt-expiry").value,
        remindDaysBefore: Number(document.getElementById("dt-remind").value || 30),
        docNumber: document.getElementById("dt-num").value.trim(),
        notes: document.getElementById("dt-notes").value.trim(),
      };
      saveTrackedDocument(doc);
      editingId = null;
      showForm = false;
      showToast(t("docTrackerTitle"));
      draw();
    });

    container.querySelectorAll("[data-dedit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        editingId = btn.getAttribute("data-dedit");
        showForm = true;
        draw();
      });
    });

    container.querySelectorAll("[data-ddel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        deleteTrackedDocument(btn.getAttribute("data-ddel"));
        draw();
      });
    });
  }

  draw();
}
