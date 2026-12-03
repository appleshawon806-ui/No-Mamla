/** Compact & Interactive Emergency Center Card for Homepage (Adjacent to Live Map). */

import { api } from "../api.js";
import { pick, t } from "../i18n.js";
import { icon } from "../icons.js";
import { showToast } from "./navbar.js";

export function closeEmergencyModal() {
  const root = document.getElementById("emergency-modal-root");
  if (root) root.innerHTML = "";
}

export function openEmergencyModal(existing = null, onSaved = () => {}) {
  const root = document.getElementById("emergency-modal-root");
  if (!root) return;
  const isEdit = !!existing;

  root.innerHTML = `
    <div class="modal-backdrop" id="emg-modal-backdrop" role="dialog" aria-modal="true" aria-label="${t("addContactBtn")}">
      <div class="modal-panel">
        <div style="padding:1rem 1.2rem;border-bottom:1px solid var(--border-color);display:flex;align-items:center;justify-content:space-between;">
          <strong>${isEdit ? t("updateContactBtn") : t("addContactBtn")}</strong>
          <button type="button" class="icon-btn" id="close-emg-modal" aria-label="${t("close")}">${icon("x", 18)}</button>
        </div>
        <form id="home-emg-form" class="modal-body" style="display:flex;flex-direction:column;gap:0.85rem;">
          <div class="form-grid">
            <div class="form-field">
              <label for="hem-name-bn">${t("fieldNameBn")}</label>
              <input id="hem-name-bn" required value="${existing?.nameBn || ""}" placeholder="যেমন: পারিবারিক নম্বর" />
            </div>
            <div class="form-field">
              <label for="hem-name-en">${t("fieldNameEn")}</label>
              <input id="hem-name-en" required value="${existing?.nameEn || ""}" placeholder="e.g., Family Contact" />
            </div>
            <div class="form-field">
              <label for="hem-phone">${t("fieldPhone")}</label>
              <input id="hem-phone" required value="${existing?.phone || ""}" placeholder="01XXXXXXXXX" />
            </div>
            <div class="form-field">
              <label for="hem-cat">${t("fieldCategory")}</label>
              <select id="hem-cat">
                <option value="personal" ${existing?.category === "personal" ? "selected" : ""}>Personal / Family</option>
                <option value="police" ${existing?.category === "police" ? "selected" : ""}>Highway / Police</option>
                <option value="medical" ${existing?.category === "medical" ? "selected" : ""}>Medical / Ambulance</option>
              </select>
            </div>
            <div class="form-field">
              <label for="hem-desc-bn">${t("fieldDescBn")}</label>
              <input id="hem-desc-bn" required value="${existing?.descriptionBn || ""}" placeholder="জরুরি যোগাযোগ" />
            </div>
            <div class="form-field">
              <label for="hem-desc-en">${t("fieldDescEn")}</label>
              <input id="hem-desc-en" required value="${existing?.descriptionEn || ""}" placeholder="Emergency assistance" />
            </div>
          </div>
          <div style="display:flex;justify-content:flex-end;gap:0.5rem;">
            <button type="button" class="btn btn-secondary" id="cancel-hem-modal">${t("cancelEditBtn")}</button>
            <button type="submit" class="btn btn-primary">${icon("check", 16)} ${isEdit ? t("updateContactBtn") : t("addContactBtn")}</button>
          </div>
        </form>
      </div>
    </div>
  `;

  document.getElementById("close-emg-modal")?.addEventListener("click", closeEmergencyModal);
  document.getElementById("cancel-hem-modal")?.addEventListener("click", closeEmergencyModal);
  document.getElementById("emg-modal-backdrop")?.addEventListener("click", (e) => {
    if (e.target.id === "emg-modal-backdrop") closeEmergencyModal();
  });

  document.getElementById("home-emg-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      nameBn: document.getElementById("hem-name-bn").value.trim(),
      nameEn: document.getElementById("hem-name-en").value.trim(),
      phone: document.getElementById("hem-phone").value.trim(),
      category: document.getElementById("hem-cat").value,
      descriptionBn: document.getElementById("hem-desc-bn").value.trim(),
      descriptionEn: document.getElementById("hem-desc-en").value.trim(),
      availability: "24/7",
    };
    try {
      if (isEdit) {
        await api.updateEmergencyContact(existing.id, payload);
      } else {
        await api.createEmergencyContact(payload);
      }
      closeEmergencyModal();
      showToast(t("contactSavedToast"));
      onSaved();
    } catch (err) {
      showToast(err.message || t("errorLoad"));
    }
  });
}

export async function renderEmergencyWidget(mountEl) {
  if (!mountEl) return;
  let contacts = await api.getEmergencyContacts();

  function draw() {
    const primary999 = contacts.find((c) => c.phone === "999") || contacts[0];
    const others = contacts.filter((c) => c.id !== primary999?.id);

    mountEl.innerHTML = `
      <article class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:0.9rem;height:100%;">
        <div style="display:flex;flex-direction:column;gap:0.85rem;">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:0.5rem;">
            <div>
              <span class="badge badge-red" style="margin-bottom:0.35rem;">${icon("phone", 13)} ${t("emergencyCenterTitle")}</span>
              <h2 style="margin-bottom:0.15rem;">${t("emergencyCenterTitle")}</h2>
              <p style="margin:0;font-size:0.86rem;">${t("emergencyCenterSub")}</p>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" id="widget-add-emg-btn">
              ${icon("plus", 14)} ${t("addContactBtn")}
            </button>
          </div>

          ${
            primary999
              ? `
            <div class="emergency-hero" style="padding:1rem 1.15rem;">
              <div>
                <div style="font-size:0.78rem;opacity:0.9;font-weight:600;">${pick(primary999, "nameBn", "nameEn")}</div>
                <div style="font-size:2.2rem;font-weight:800;line-height:1.05;">${primary999.phone}</div>
                <div style="font-size:0.8rem;opacity:0.92;margin-top:0.2rem;">${pick(primary999, "descriptionBn", "descriptionEn")}</div>
              </div>
              <a href="tel:${primary999.phone}" class="call-cta-white" style="padding:0.65rem 1.05rem;font-size:0.92rem;">
                ${icon("phone", 16)} ${t("callNow")} 999
              </a>
            </div>`
              : ""
          }

          <div style="display:flex;flex-direction:column;gap:0.5rem;max-height:240px;overflow-y:auto;">
            ${others
              .map(
                (c) => `
              <div class="detail-box" style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
                <div style="min-width:0;">
                  <div style="display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;">
                    <strong style="font-size:0.9rem;color:var(--text-primary);">${pick(c, "nameBn", "nameEn")}</strong>
                    <span class="badge ${c.isOfficial ? "badge-emerald" : "badge-teal"}">${c.phone}</span>
                  </div>
                  <div style="font-size:0.78rem;color:var(--text-muted);">${pick(c, "descriptionBn", "descriptionEn")}</div>
                </div>
                <div style="display:flex;align-items:center;gap:0.35rem;flex-shrink:0;">
                  <a href="tel:${c.phone}" class="btn btn-danger btn-sm" aria-label="${t("callNow")} ${c.phone}">${icon("phone", 14)}</a>
                  ${
                    c.isEditable
                      ? `
                    <button type="button" class="btn btn-secondary btn-sm" data-wedit-emg="${c.id}" aria-label="${t("editBtn")}">${icon("edit", 14)}</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-wdel-emg="${c.id}" aria-label="${t("deleteBtn")}">${icon("trash", 14)}</button>
                  `
                      : ""
                  }
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>

        <div style="display:flex;justify-content:space-between;align-items:center;padding-top:0.65rem;border-top:1px solid var(--border-color);">
          <span style="font-size:0.78rem;color:var(--text-muted);">${t("officialBadge")}: 999, 102, 16438</span>
          <a href="#emergency" class="btn btn-secondary btn-sm">${t("emergencyManageLink")} ${icon("chevronRight", 14)}</a>
        </div>
      </article>
    `;

    document.getElementById("widget-add-emg-btn")?.addEventListener("click", () => {
      openEmergencyModal(null, async () => {
        contacts = await api.getEmergencyContacts();
        draw();
      });
    });

    mountEl.querySelectorAll("[data-wedit-emg]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const c = contacts.find((x) => x.id === btn.getAttribute("data-wedit-emg"));
        if (c) {
          openEmergencyModal(c, async () => {
            contacts = await api.getEmergencyContacts();
            draw();
          });
        }
      });
    });

    mountEl.querySelectorAll("[data-wdel-emg]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        try {
          await api.deleteEmergencyContact(btn.getAttribute("data-wdel-emg"));
          contacts = await api.getEmergencyContacts();
          showToast(t("contactDeletedToast"));
          draw();
        } catch (err) {
          showToast(err.message || t("errorLoad"));
        }
      });
    });
  }

  draw();
}
