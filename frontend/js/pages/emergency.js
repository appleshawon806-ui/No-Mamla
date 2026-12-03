/** Emergency Center Page (Official Verified Hotlines + Editable Custom Contacts). */

import { api } from "../api.js";
import { renderOfflineBanner, showToast } from "../components/navbar.js";
import { pick, t } from "../i18n.js";
import { icon } from "../icons.js";
import { state } from "../state.js";

function normalizeBdLocalDigits(raw) {
  let digits = String(raw || "").replace(/\D/g, "");
  if (digits.startsWith("880")) digits = digits.slice(3);
  digits = digits.replace(/^0+/, "");
  return digits.slice(0, 10);
}

export async function renderEmergency(container) {
  let contacts = await api.getEmergencyContacts();
  let editingId = null;

  const isBn = state.lang === "bn";
  const protocolSteps = isBn
    ? [
        "১. প্রথমে নিজের ও যাত্রীদের নিরাপদ স্থানে সরিয়ে নিন এবং গাড়ির হ্যাজার্ড লাইট বা সতর্কীকরণ ত্রিভুজ চালু করুন।",
        "২. গুরুতর আঘাত বা আগুনের ঝুঁকি থাকলে অবিলম্বে ৯৯৯ (পুলিশ, ফায়ার সার্ভিস ও অ্যাম্বুলেন্স) বা ১০২-এ কল করুন।",
        "৩. গুরুতর আহত ব্যক্তিকে প্রশিক্ষণ ছাড়া অপ্রয়োজনে নাড়াচাড়া করবেন না (মেরুদণ্ডের আঘাত বাড়তে পারে)।",
        "৪. অবস্থান জানানোর সময় নিকটস্থ মাইলপোস্ট, সেতু, থানার নাম বা হাইওয়ে পয়েন্ট উল্লেখ করুন।",
      ]
    : [
        "1. Move yourself and passengers to a safe roadside spot and turn on hazard lights / place a warning triangle.",
        "2. Dial 999 immediately for Police, Fire Service, or Ambulance (or 102 directly for Fire & Rescue).",
        "3. Do not move seriously injured victims unnecessarily without medical training to avoid spinal injury.",
        "4. Share exact location landmarks such as nearest highway kilometer post, bridge, or police station.",
      ];

  function draw() {
    const official = contacts.filter((c) => c.isOfficial);
    const custom = contacts.filter((c) => !c.isOfficial);
    const primary999 = official.find((c) => c.phone === "999") || official[0];
    const secondaryOfficial = primary999 ? official.filter((c) => c.phone !== primary999.phone) : official;
    const editingItem = editingId ? custom.find((c) => c.id === editingId) : null;

    container.innerHTML = `
      <div class="page-enter">
        ${renderOfflineBanner()}

        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.75rem;margin-bottom:1.25rem;">
          <div>
            <h1>${t("emergencyPageTitle")}</h1>
            <p style="margin:0;">${t("emergencyPageSub")}</p>
          </div>
          <a href="#roadside" class="btn btn-primary btn-sm">
            ${icon("wrench", 15)} ${t("roadsideTitle")} ${icon("chevronRight", 14)}
          </a>
        </div>

        ${
          primary999
            ? `
          <div class="emergency-hero" style="margin-bottom:1.5rem;">
            <div>
              <span class="badge" style="background:rgba(255,255,255,0.22);color:#fff;margin-bottom:0.45rem;">
                ${t("officialBadge")} • ${primary999.availability}
              </span>
              <h2 style="margin-bottom:0.2rem;">${pick(primary999, "nameBn", "nameEn")}</h2>
              <div class="emergency-number-big">${primary999.phone}</div>
              <p style="margin:0.4rem 0 0;max-width:540px;opacity:0.95;">${pick(primary999, "descriptionBn", "descriptionEn")}</p>
            </div>
            <div style="display:flex;flex-direction:column;gap:0.5rem;align-items:flex-start;">
              <a href="tel:${primary999.phone}" class="call-cta-white">
                ${icon("phone", 20)} ${t("callNow")} ${primary999.phone}
              </a>
              <span style="font-size:0.78rem;opacity:0.88;">${primary999.sourceName}</span>
            </div>
          </div>`
            : ""
        }

        <!-- Verified Official Contacts Grid -->
        <div class="grid-2" style="margin-bottom:1.75rem;">
          ${secondaryOfficial
            .map(
              (c) => `
            <article class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:0.9rem;">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.45rem;">
                  <span class="badge badge-emerald">${icon("check", 12)} ${t("officialBadge")}</span>
                  <span style="font-size:0.78rem;color:var(--text-muted);">${c.availability}</span>
                </div>
                <h3>${pick(c, "nameBn", "nameEn")}</h3>
                <div style="font-size:1.65rem;font-weight:800;color:var(--text-primary);margin:0.2rem 0;">${c.phone}</div>
                <p style="font-size:0.88rem;margin:0;">${pick(c, "descriptionBn", "descriptionEn")}</p>
              </div>
              <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;padding-top:0.65rem;border-top:1px solid var(--border-color);">
                <a href="tel:${c.phone}" class="btn btn-primary btn-sm">${icon("phone", 15)} ${t("callNow")} ${c.phone}</a>
                ${
                  c.sourceUrl
                    ? `<a href="${c.sourceUrl}" target="_blank" rel="noopener noreferrer" style="font-size:0.78rem;">${c.sourceName}</a>`
                    : ""
                }
              </div>
            </article>`
            )
            .join("")}
        </div>

        <!-- Emergency Action Protocol -->
        <section class="card" style="margin-bottom:1.75rem;">
          <h2 style="margin-bottom:0.85rem;">${t("emergencyStepsTitle")}</h2>
          <div class="grid-2">
            ${protocolSteps
              .map(
                (step) => `
              <div class="detail-box">
                <span style="font-size:0.9rem;color:var(--text-primary);font-weight:500;">${step}</span>
              </div>`
              )
              .join("")}
          </div>
        </section>

        <!-- Editable Custom Emergency Contacts -->
        <section class="card">
          <div style="margin-bottom:1rem;">
            <h2>${t("emergencyCustomTitle")}</h2>
            <p style="margin:0;font-size:0.88rem;">${t("emergencyCustomSub")}</p>
          </div>

          <form id="emergency-contact-form" style="margin-bottom:1.25rem;">
            <div class="form-grid">
              <div class="form-field">
                <label for="emg-name-bn">${t("fieldNameBn")}</label>
                <input id="emg-name-bn" required value="${editingItem ? editingItem.nameBn : ""}" placeholder="যেমন: পারিবারিক জরুরি নম্বর" />
              </div>
              <div class="form-field">
                <label for="emg-name-en">${t("fieldNameEn")}</label>
                <input id="emg-name-en" required value="${editingItem ? editingItem.nameEn : ""}" placeholder="e.g., Family Emergency Contact" />
              </div>
              <div class="form-field">
                <label for="emg-phone">${t("fieldPhone")}</label>
                <div class="bd-phone-group">
                  <span class="bd-phone-prefix">+880</span>
                  <input id="emg-phone" type="tel" inputmode="numeric" maxlength="10" required value="${editingItem ? normalizeBdLocalDigits(editingItem.phone) : ""}" placeholder="XXXXXXXXXX" />
                </div>
              </div>
              <div class="form-field">
                <label for="emg-avail">${t("fieldAvail")}</label>
                <input id="emg-avail" value="${editingItem ? editingItem.availability : "24/7"}" placeholder="24/7" />
              </div>
              <div class="form-field">
                <label for="emg-desc-bn">${t("fieldDescBn")}</label>
                <input id="emg-desc-bn" required value="${editingItem ? editingItem.descriptionBn : ""}" placeholder="যানবাহনের জরুরি সহায়তা" />
              </div>
              <div class="form-field">
                <label for="emg-desc-en">${t("fieldDescEn")}</label>
                <input id="emg-desc-en" required value="${editingItem ? editingItem.descriptionEn : ""}" placeholder="Roadside or family assistance" />
              </div>
            </div>
            <div style="display:flex;gap:0.5rem;margin-top:0.85rem;">
              <button type="submit" class="btn btn-primary">
                ${icon(editingItem ? "check" : "plus", 16)}
                ${editingItem ? t("updateContactBtn") : t("addContactBtn")}
              </button>
              ${
                editingItem
                  ? `<button type="button" class="btn btn-secondary" id="cancel-edit-emg">${t("cancelEditBtn")}</button>`
                  : ""
              }
            </div>
          </form>

          ${
            custom.length
              ? `
            <div class="grid-2">
              ${custom
                .map(
                  (c) => `
                <div class="detail-box" style="display:flex;flex-direction:column;justify-content:space-between;gap:0.65rem;">
                  <div>
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.3rem;">
                      <span class="badge badge-teal">${t("customBadge")}</span>
                      <span style="font-size:0.76rem;color:var(--text-muted);">${c.availability}</span>
                    </div>
                    <div style="font-weight:700;color:var(--text-primary);">${pick(c, "nameBn", "nameEn")}</div>
                    <div style="font-size:1.15rem;font-weight:800;color:var(--brand-primary);margin:0.15rem 0;">${c.phone}</div>
                    <div style="font-size:0.84rem;color:var(--text-secondary);">${pick(c, "descriptionBn", "descriptionEn")}</div>
                  </div>
                  <div style="display:flex;flex-wrap:wrap;gap:0.4rem;">
                    <a href="tel:${c.phone}" class="btn btn-primary btn-sm">${icon("phone", 14)} ${t("callNow")}</a>
                    <button type="button" class="btn btn-secondary btn-sm" data-edit-emg="${c.id}">${icon("edit", 14)} ${t("editBtn")}</button>
                    <button type="button" class="btn btn-danger btn-sm" data-del-emg="${c.id}">${icon("trash", 14)} ${t("deleteBtn")}</button>
                  </div>
                </div>`
                )
                .join("")}
            </div>`
              : ""
          }
        </section>
      </div>
    `;

    const emgPhoneInput = document.getElementById("emg-phone");
    emgPhoneInput?.addEventListener("keydown", (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key.length === 1 && !/[0-9]/.test(e.key)) e.preventDefault();
    });
    emgPhoneInput?.addEventListener("beforeinput", (e) => {
      if (e.data && /[^0-9]/.test(e.data)) e.preventDefault();
    });
    emgPhoneInput?.addEventListener("input", () => {
      emgPhoneInput.value = normalizeBdLocalDigits(emgPhoneInput.value);
    });

    document.getElementById("emergency-contact-form")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const phoneDigits = normalizeBdLocalDigits(emgPhoneInput?.value || "");
      if (phoneDigits.length !== 10) {
        showToast(isBn ? "দয়া করে +880 এর পর সঠিক ১০ সংখ্যার মোবাইল নম্বর দিন।" : "Please enter exactly 10 digits after +880.");
        emgPhoneInput?.focus();
        return;
      }
      const payload = {
        nameBn: document.getElementById("emg-name-bn").value.trim(),
        nameEn: document.getElementById("emg-name-en").value.trim(),
        phone: `+880${phoneDigits}`,
        availability: document.getElementById("emg-avail").value.trim() || "24/7",
        descriptionBn: document.getElementById("emg-desc-bn").value.trim(),
        descriptionEn: document.getElementById("emg-desc-en").value.trim(),
        category: "personal",
      };
      try {
        if (editingId) {
          await api.updateEmergencyContact(editingId, payload);
          editingId = null;
        } else {
          await api.createEmergencyContact(payload);
        }
        contacts = await api.getEmergencyContacts();
        showToast(t("contactSavedToast"));
        draw();
      } catch (err) {
        showToast(err.message || t("errorLoad"));
      }
    });

    document.getElementById("cancel-edit-emg")?.addEventListener("click", () => {
      editingId = null;
      draw();
    });

    container.querySelectorAll("[data-edit-emg]").forEach((btn) => {
      btn.addEventListener("click", () => {
        editingId = btn.getAttribute("data-edit-emg");
        draw();
      });
    });

    container.querySelectorAll("[data-del-emg]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-del-emg");
        try {
          await api.deleteEmergencyContact(id);
          contacts = await api.getEmergencyContacts();
          if (editingId === id) editingId = null;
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
