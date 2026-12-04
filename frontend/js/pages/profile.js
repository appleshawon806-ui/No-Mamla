/** User Profile, Photo Avatar, Preferences & My Garage Summary Page. */

import { api } from "../api.js";
import { openVehicleModal } from "../components/addVehicleModal.js";
import { openCameraModal, openPhotoCropModal } from "../components/photoCropModal.js";
import { showToast } from "../components/navbar.js";
import { t } from "../i18n.js";
import { icon } from "../icons.js";
import { saveProfile, setLang, setTheme, state } from "../state.js";

function attachStrictNumericGuard(inputEl) {
  if (!inputEl) return;
  inputEl.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key.length === 1 && !/[0-9]/.test(e.key)) {
      e.preventDefault();
    }
  });
  inputEl.addEventListener("beforeinput", (e) => {
    if (e.data && /[^0-9]/.test(e.data)) {
      e.preventDefault();
    }
  });
}

function normalizeBdLocalDigits(raw) {
  let digits = String(raw || "").replace(/\D/g, "");
  if (digits.startsWith("880")) digits = digits.slice(3);
  digits = digits.replace(/^0+/, "");
  return digits.slice(0, 10);
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function escHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function renderPublicUserProfile(container, userName) {
  const isBn = state.lang === "bn";
  const messages = await api.getUniChatMessages().catch(() => []);
  const userMsgs = messages.filter((m) => (m.senderName || "").trim() === userName);
  const latestWithAvatar = [...userMsgs].reverse().find((m) => m.senderAvatar);
  const latestMsg = userMsgs[userMsgs.length - 1];
  const avatar = latestWithAvatar?.senderAvatar || "";
  const city = latestMsg?.senderCity || "Dhaka";
  const safeName = escHtml(userName);
  const safeCity = escHtml(city);

  container.innerHTML = `
    <div class="page-enter" style="display:flex;flex-direction:column;gap:1.25rem;">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;">
        <button type="button" class="btn btn-secondary btn-sm" id="back-to-unichat-btn">
          ${icon("arrowLeft", 15)} <span>${isBn ? "ইউনিচ্যাটে ফিরুন" : "Back to UniChat"}</span>
        </button>
        <span class="badge badge-neutral">${isBn ? "কমিউনিটি রাইডার প্রোফাইল" : "Community Rider Profile"}</span>
      </div>

      <section class="card profile-hero-card">
        <div class="profile-cover-banner"></div>
        <div class="profile-hero-body">
          <div class="profile-hero-avatar profile-avatar-lg">
            ${
              avatar
                ? `<img src="${escHtml(avatar)}" alt="${safeName}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />`
                : `<span style="color:var(--brand-primary);">${icon("user", 40)}</span>`
            }
          </div>
          <div style="display:inline-flex;align-items:center;gap:0.38rem;">
            <h2 style="margin:0;font-size:1.28rem;" id="public-profile-name">${safeName}</h2>
            <span style="color:var(--brand-primary);display:inline-flex;">${icon("shieldCheck", 17)}</span>
          </div>
          <span class="badge badge-emerald" style="margin-top:0.35rem;">${safeCity} • ${isBn ? "নো মামলা রাইডার" : "No Mamla Rider"}</span>
        </div>
      </section>

      <section class="card">
        <h2 style="margin:0 0 0.85rem;">${isBn ? "রাইডার তথ্য" : "Rider Information"}</h2>
        <div class="profile-info-list">
          <div class="profile-info-row">
            <span class="profile-info-icon">${icon("user", 18)}</span>
            <div>
              <div class="profile-info-label">${t("profileNameLabel")}</div>
              <div class="profile-info-value">${safeName}</div>
            </div>
          </div>
          <div class="profile-info-row">
            <span class="profile-info-icon">${icon("mapPin", 18)}</span>
            <div>
              <div class="profile-info-label">${t("profileCityLabel")}</div>
              <div class="profile-info-value">${safeCity}</div>
            </div>
          </div>
          <div class="profile-info-row">
            <span class="profile-info-icon">${icon("messageCircle", 18)}</span>
            <div>
              <div class="profile-info-label">${isBn ? "ইউনিচ্যাট মেসেজ" : "UniChat Messages"}</div>
              <div class="profile-info-value">${userMsgs.length}</div>
            </div>
          </div>
        </div>
      </section>

      ${
        userMsgs.length
          ? `<section class="card">
              <h2 style="margin:0 0 0.75rem;">${isBn ? "সাম্প্রতিক ইউনিচ্যাট পোস্ট" : "Recent UniChat Posts"}</h2>
              <div style="display:flex;flex-direction:column;gap:0.6rem;">
                ${userMsgs
                  .slice(-5)
                  .reverse()
                  .map(
                    (m) => `
                  <div style="padding:0.65rem 0.8rem;border-radius:10px;background:var(--bg-muted);border:1px solid var(--border-color);">
                    ${m.message ? `<div style="font-size:0.9rem;color:var(--text-primary);">${escHtml(m.message)}</div>` : ""}
                    ${m.imageData ? `<img src="${escHtml(m.imageData)}" alt="Post photo" style="margin-top:0.4rem;max-width:220px;max-height:150px;border-radius:8px;object-fit:cover;display:block;" />` : ""}
                  </div>
                `
                  )
                  .join("")}
              </div>
            </section>`
          : ""
      }
    </div>
  `;

  document.getElementById("back-to-unichat-btn")?.addEventListener("click", () => {
    window.location.hash = "#unichat";
  });
}

export async function renderProfile(container) {
  const hashQuery = window.location.hash.split("?")[1] || "";
  const params = new URLSearchParams(hashQuery);
  const viewUserName = params.get("user")?.trim() || "";
  const myName = state.profile?.name?.trim() || "";
  if (viewUserName && viewUserName !== myName) {
    await renderPublicUserProfile(container, viewUserName);
    return;
  }

  let vehicles = await api.getVehicles().catch(() => []);
  let tempPhoto = state.profile.photoDataUrl || "";

  function draw() {
    const isBn = state.lang === "bn";
    const displayName = state.profile.name || t("defaultProfileName");
    const phoneDigits = normalizeBdLocalDigits(state.profile.phone);
    const displayPhone = phoneDigits ? `+880 ${phoneDigits}` : (isBn ? "সেট করা হয়নি" : "Not set");
    const displayCity = state.profile.city || "Dhaka";

    container.innerHTML = `
      <div class="page-enter" style="display:flex;flex-direction:column;gap:1.25rem;">
        <div>
          <h1>${t("profileTitle")}</h1>
          <p style="margin:0;">${t("profileSub")}</p>
          <div class="chip-row" style="margin-top:0.5rem;">
            <span class="badge ${state.isOnline ? "badge-emerald" : "badge-amber"}">
              ${icon(state.isOnline ? "wifi" : "wifiOff", 13)}
              ${state.isOnline ? t("statusOnline") : t("statusOffline")}
            </span>
            ${
              state.lastSyncedAt
                ? `<span class="badge badge-neutral">${t("lastSyncedLabel")} ${state.lastSyncedAt.slice(0, 16).replace("T", " ")}</span>`
                : ""
            }
          </div>
        </div>

        <!-- Clean Profile Banner View Card (Three-Dot Menu opens Edit Popup) -->
        <section class="card profile-hero-card">
          <div class="profile-cover-banner">
            <button type="button" class="profile-three-dot-btn" id="profile-edit-open-btn" title="${isBn ? "প্রোফাইল এডিট করুন" : "Edit My Profile"}" aria-label="${isBn ? "প্রোফাইল এডিট করুন" : "Edit My Profile"}">
              ${icon("moreVertical", 19)}
            </button>
          </div>
          <div class="profile-hero-body">
            <div class="profile-hero-avatar profile-avatar-lg">
              ${
                tempPhoto
                  ? `<img src="${tempPhoto}" alt="${displayName}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />`
                  : `<span style="color:var(--brand-primary);">${icon("user", 40)}</span>`
              }
            </div>
            <div style="display:inline-flex;align-items:center;gap:0.38rem;">
              <h2 style="margin:0;font-size:1.28rem;">${displayName}</h2>
              <span style="color:var(--brand-primary);display:inline-flex;">${icon("shieldCheck", 17)}</span>
            </div>
            <span class="badge badge-emerald" style="margin-top:0.35rem;">${displayCity} • ${isBn ? "নো মামলা রাইডার" : "No Mamla Rider"}</span>
          </div>
        </section>

        <!-- Clean Read-Only Profile Information Card (No Input Boxes) -->
        <section class="card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;margin-bottom:0.85rem;">
            <h2 style="margin:0;">${isBn ? "ব্যক্তিগত তথ্য" : "Personal Information"}</h2>
          </div>
          <div class="profile-info-list">
            <div class="profile-info-row">
              <span class="profile-info-icon">${icon("user", 18)}</span>
              <div>
                <div class="profile-info-label">${t("profileNameLabel")}</div>
                <div class="profile-info-value" id="profile-view-name">${displayName}</div>
              </div>
            </div>
            <div class="profile-info-row">
              <span class="profile-info-icon">${icon("phone", 18)}</span>
              <div>
                <div class="profile-info-label">${t("profilePhoneLabel")}</div>
                <div class="profile-info-value" id="profile-view-phone">${displayPhone}</div>
              </div>
            </div>
            <div class="profile-info-row">
              <span class="profile-info-icon">${icon("mapPin", 18)}</span>
              <div>
                <div class="profile-info-label">${t("profileCityLabel")}</div>
                <div class="profile-info-value" id="profile-view-city">${displayCity}</div>
              </div>
            </div>
          </div>
        </section>

        <!-- Settings Button Card (contains Language, Theme, My Garage, Account Registration, About) -->
        <button type="button" id="profile-settings-btn" class="card card-interactive" style="width:100%;text-align:left;display:flex;align-items:center;justify-content:space-between;gap:0.85rem;cursor:pointer;">
          <div style="display:flex;align-items:center;gap:0.8rem;">
            <div class="vehicle-icon-box" style="width:44px;height:44px;">${icon("settings", 22)}</div>
            <h3 style="margin:0;">${isBn ? "সেটিংস" : "Settings"}</h3>
          </div>
          <span style="color:var(--brand-primary);flex-shrink:0;">${icon("chevronRight", 20)}</span>
        </button>
      </div>
    `;

    function openProfileEditModal() {
      const modalRoot = document.getElementById("emergency-modal-root");
      if (!modalRoot) return;

      const renderModal = () => {
        const modalDisplayName = state.profile.name || t("defaultProfileName");
        modalRoot.innerHTML = `
          <div class="modal-backdrop" id="profile-edit-modal-backdrop" role="dialog" aria-modal="true" aria-label="${isBn ? "প্রোফাইল এডিট করুন" : "Edit My Profile"}">
            <div class="modal-panel" style="max-width:520px;">
              <div style="padding:1rem 1.2rem;border-bottom:1px solid var(--border-color);display:flex;align-items:center;justify-content:space-between;">
                <strong>${isBn ? "প্রোফাইল এডিট করুন" : "Edit My Profile"}</strong>
                <button type="button" class="icon-btn" id="close-profile-edit-modal" aria-label="${t("close")}">${icon("x", 18)}</button>
              </div>

              <form id="profile-form" class="modal-body" style="display:flex;flex-direction:column;gap:0.95rem;">
                <div style="display:flex;flex-direction:column;align-items:center;gap:0.65rem;">
                  <div class="profile-avatar-lg" id="modal-avatar-preview">
                    ${
                      tempPhoto
                        ? `<img src="${tempPhoto}" alt="${modalDisplayName}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />`
                        : `<span style="color:var(--brand-primary);">${icon("user", 36)}</span>`
                    }
                  </div>
                  <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.45rem;">
                    <button type="button" class="btn btn-primary btn-sm" id="profile-take-photo-btn">
                      ${icon("camera", 14)} ${t("profileTakePhotoBtn")}
                    </button>
                    <label class="btn btn-secondary btn-sm" style="cursor:pointer;">
                      ${icon("image", 14)} ${t("profileSelectPhotoBtn")}
                      <input type="file" id="profile-photo-input" accept="image/*" style="display:none;" />
                    </label>
                    <input type="file" id="profile-camera-fallback-input" accept="image/*" capture="user" style="display:none;" />
                    ${
                      tempPhoto
                        ? `<button type="button" class="btn btn-secondary btn-sm" id="profile-remove-photo">${t("profileRemovePhoto")}</button>`
                        : ""
                    }
                  </div>
                </div>

                <div class="form-field">
                  <label for="prof-name">${t("profileNameLabel")}</label>
                  <input id="prof-name" value="${(state.profile.name || "").replace(/"/g, "&quot;")}" placeholder="${t("profileNamePlaceholder")}" />
                </div>

                <div class="form-field">
                  <label for="prof-phone">${t("profilePhoneLabel")}</label>
                  <div class="bd-phone-group">
                    <span class="bd-phone-prefix">+880</span>
                    <input id="prof-phone" type="tel" inputmode="numeric" maxlength="10" value="${normalizeBdLocalDigits(state.profile.phone)}" placeholder="XXXXXXXXXX" />
                  </div>
                </div>

                <div class="form-field">
                  <label for="prof-city">${t("profileCityLabel")}</label>
                  <input id="prof-city" value="${(state.profile.city || "Dhaka").replace(/"/g, "&quot;")}" placeholder="Dhaka / Chattogram" />
                </div>

                <div style="display:flex;justify-content:flex-end;gap:0.55rem;padding-top:0.55rem;border-top:1px solid var(--border-color);">
                  <button type="button" class="btn btn-secondary" id="cancel-profile-edit-btn">${t("cancelEditBtn")}</button>
                  <button type="submit" class="btn btn-primary" id="profile-save-changes-btn">${icon("check", 16)} ${isBn ? "সেভ চেঞ্জ" : "Save Changes"}</button>
                </div>
              </form>
            </div>
          </div>
        `;

        const closeModal = () => { modalRoot.innerHTML = ""; };
        document.getElementById("close-profile-edit-modal")?.addEventListener("click", closeModal);
        document.getElementById("cancel-profile-edit-btn")?.addEventListener("click", closeModal);
        document.getElementById("profile-edit-modal-backdrop")?.addEventListener("click", (e) => {
          if (e.target.id === "profile-edit-modal-backdrop") closeModal();
        });

        const handlePhotoSourceForCrop = (srcUrl) => {
          openPhotoCropModal(srcUrl, (croppedUrl) => {
            tempPhoto = croppedUrl;
            saveProfile({ photoDataUrl: croppedUrl });
            showToast(t("profileSavedToast"));
            draw();
            if (document.getElementById("profile-edit-modal-backdrop")) renderModal();
          });
        };

        const handleFileSelectForCrop = async (file) => {
          if (!file) return;
          try {
            const dataUrl = await readFileAsDataUrl(file);
            handlePhotoSourceForCrop(dataUrl);
          } catch {
            showToast(t("errorLoad"));
          }
        };

        document.getElementById("profile-take-photo-btn")?.addEventListener("click", () => {
          openCameraModal(
            (capturedDataUrl) => handlePhotoSourceForCrop(capturedDataUrl),
            () => document.getElementById("profile-camera-fallback-input")?.click()
          );
        });

        document.getElementById("profile-photo-input")?.addEventListener("change", async (e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          await handleFileSelectForCrop(file);
        });

        document.getElementById("profile-camera-fallback-input")?.addEventListener("change", async (e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          await handleFileSelectForCrop(file);
        });

        document.getElementById("profile-remove-photo")?.addEventListener("click", () => {
          tempPhoto = "";
          saveProfile({ photoDataUrl: "" });
          draw();
          renderModal();
        });

        const profPhoneInput = document.getElementById("prof-phone");
        attachStrictNumericGuard(profPhoneInput);
        profPhoneInput?.addEventListener("input", () => {
          profPhoneInput.value = normalizeBdLocalDigits(profPhoneInput.value);
        });

        document.getElementById("profile-form")?.addEventListener("submit", (e) => {
          e.preventDefault();
          const phoneDigits = normalizeBdLocalDigits(profPhoneInput?.value || "");
          if (phoneDigits && phoneDigits.length !== 10) {
            showToast(isBn ? "দয়া করে +880 এর পর সঠিক ১০ সংখ্যার মোবাইল নম্বর দিন।" : "Please enter exactly 10 digits after +880.");
            profPhoneInput?.focus();
            return;
          }
          saveProfile({
            name: document.getElementById("prof-name").value.trim(),
            phone: phoneDigits ? `+880${phoneDigits}` : "",
            city: document.getElementById("prof-city").value.trim(),
            photoDataUrl: tempPhoto,
          });
          closeModal();
          showToast(t("profileSavedToast"));
          draw();
        });
      };

      renderModal();
    }

    function openSettingsModal() {
      const modalRoot = document.getElementById("emergency-modal-root");
      if (!modalRoot) return;

      const renderSettings = () => {
        const curBn = state.lang === "bn";
        modalRoot.innerHTML = `
          <div class="modal-backdrop" id="profile-settings-modal-backdrop" role="dialog" aria-modal="true" aria-label="${curBn ? "সেটিংস" : "Settings"}">
            <div class="modal-panel" style="max-width:560px;">
              <div style="padding:1rem 1.2rem;border-bottom:1px solid var(--border-color);display:flex;align-items:center;justify-content:space-between;">
                <strong>${icon("settings", 17)} ${curBn ? "সেটিংস" : "Settings"}</strong>
                <button type="button" class="icon-btn" id="close-settings-modal" aria-label="${t("close")}">${icon("x", 18)}</button>
              </div>

              <div class="modal-body" style="display:flex;flex-direction:column;gap:1rem;">
                <!-- Language -->
                <div class="detail-box">
                  <div style="font-size:0.86rem;font-weight:700;margin-bottom:0.45rem;">${curBn ? "ভাষা নির্বাচন (Language)" : "Language"}</div>
                  <div class="segmented-group" style="grid-template-columns:1fr 1fr;margin-top:0;">
                    <button type="button" class="segmented-btn ${state.lang === "bn" ? "active" : ""}" data-plang="bn">বাংলা</button>
                    <button type="button" class="segmented-btn ${state.lang === "en" ? "active" : ""}" data-plang="en">English</button>
                  </div>
                </div>

                <!-- Theme -->
                <div class="detail-box">
                  <div style="font-size:0.86rem;font-weight:700;margin-bottom:0.45rem;">${t("themeLabel")}</div>
                  <div class="segmented-group" style="margin-top:0;">
                    <button type="button" class="segmented-btn ${state.theme === "light" ? "active" : ""}" data-ptheme="light">${icon("sun", 14)} ${t("themeLight")}</button>
                    <button type="button" class="segmented-btn ${state.theme === "dark" ? "active" : ""}" data-ptheme="dark">${icon("moon", 14)} ${t("themeDark")}</button>
                    <button type="button" class="segmented-btn ${state.theme === "system" ? "active" : ""}" data-ptheme="system">${icon("monitor", 14)} ${t("themeSystem")}</button>
                  </div>
                </div>

                <!-- Saved Vehicles (My Garage) — Heading Only -->
                <div class="detail-box">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;">
                    <h3 style="margin:0;font-size:0.98rem;">${t("profileGarageTitle")}</h3>
                    <button type="button" class="btn btn-primary btn-sm" id="profile-add-veh-btn">${icon("plus", 14)} ${t("addMyVehicleBtn")}</button>
                  </div>
                  ${
                    vehicles.length
                      ? `<div class="grid-2" style="margin-top:0.75rem;">
                          ${vehicles
                            .map(
                              (v) => `
                            <div class="card" style="padding:0.65rem 0.75rem;display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                              <div>
                                <span class="badge ${v.vehicleKind === "car" ? "badge-teal" : "badge-emerald"}">${v.vehicleKind === "car" ? t("vehTypeCar") : t("vehTypeBike")}</span>
                                <div style="font-weight:700;font-size:0.88rem;color:var(--text-primary);margin-top:0.2rem;">${v.brand} ${v.model} (${v.year})</div>
                              </div>
                              <button type="button" class="btn btn-danger btn-sm" data-pdel-veh="${v.id}">${icon("trash", 14)}</button>
                            </div>`
                            )
                            .join("")}
                        </div>`
                      : ""
                  }
                </div>

                <!-- Account Registration — Heading Only -->
                <div class="detail-box" style="border-style:dashed;">
                  <span class="badge badge-amber" style="margin-bottom:0.35rem;">${curBn ? "শীঘ্রই আসছে" : "Coming Soon"}</span>
                  <h3 style="margin:0;font-size:0.96rem;">${t("profileRegSoonTitle")}</h3>
                </div>

                <!-- About — Heading Only -->
                <a href="#about" id="profile-about-link" class="detail-box card-interactive" style="text-decoration:none;display:flex;align-items:center;justify-content:space-between;gap:0.75rem;">
                  <div style="display:flex;align-items:center;gap:0.65rem;">
                    <div class="vehicle-icon-box" style="width:38px;height:38px;">${icon("info", 19)}</div>
                    <h3 style="margin:0;font-size:0.96rem;">${curBn ? "অ্যাপ সম্পর্কে ও নীতিমালা" : "About — Legal Info, Terms & Policy"}</h3>
                  </div>
                  <span style="color:var(--brand-primary);flex-shrink:0;">${icon("chevronRight", 18)}</span>
                </a>
              </div>
            </div>
          </div>
        `;

        const closeSettings = () => { modalRoot.innerHTML = ""; };
        document.getElementById("close-settings-modal")?.addEventListener("click", closeSettings);
        document.getElementById("profile-settings-modal-backdrop")?.addEventListener("click", (e) => {
          if (e.target.id === "profile-settings-modal-backdrop") closeSettings();
        });

        modalRoot.querySelectorAll("[data-plang]").forEach((btn) => {
          btn.addEventListener("click", () => {
            setLang(btn.getAttribute("data-plang"));
            closeSettings();
          });
        });

        modalRoot.querySelectorAll("[data-ptheme]").forEach((btn) => {
          btn.addEventListener("click", () => {
            setTheme(btn.getAttribute("data-ptheme"));
            closeSettings();
          });
        });

        document.getElementById("profile-add-veh-btn")?.addEventListener("click", () => {
          openVehicleModal(null, async () => {
            vehicles = await api.getVehicles();
            renderSettings();
          });
        });

        modalRoot.querySelectorAll("[data-pdel-veh]").forEach((btn) => {
          btn.addEventListener("click", async () => {
            await api.deleteVehicle(btn.getAttribute("data-pdel-veh"));
            vehicles = await api.getVehicles();
            showToast(t("vehicleDeletedToast"));
            renderSettings();
          });
        });

        document.getElementById("profile-about-link")?.addEventListener("click", () => {
          closeSettings();
        });
      };

      renderSettings();
    }

    document.getElementById("profile-edit-open-btn")?.addEventListener("click", openProfileEditModal);
    document.getElementById("profile-settings-btn")?.addEventListener("click", openSettingsModal);
  }

  draw();
}
