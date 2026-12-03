/** User Profile, Photo Avatar, Preferences & My Garage Summary Page. */

import { api } from "../api.js";
import { openVehicleModal } from "../components/addVehicleModal.js";
import { openCameraModal, openPhotoCropModal } from "../components/photoCropModal.js";
import { showToast } from "../components/navbar.js";
import { t } from "../i18n.js";
import { icon } from "../icons.js";
import { saveProfile, setLang, setTheme, state } from "../state.js";

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ""));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export async function renderProfile(container) {
  let vehicles = await api.getVehicles().catch(() => []);
  let tempPhoto = state.profile.photoDataUrl || "";

  function draw() {
    const displayName = state.profile.name || t("defaultProfileName");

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

        <!-- Profile Identity Card -->
        <section class="card">
          <form id="profile-form" style="display:flex;flex-direction:column;gap:1rem;">
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:1rem;">
              <div class="profile-avatar-lg">
                ${
                  tempPhoto
                    ? `<img src="${tempPhoto}" alt="${displayName}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />`
                    : `<span style="color:var(--brand-primary);">${icon("user", 36)}</span>`
                }
              </div>
              <div style="display:flex;flex-direction:column;gap:0.45rem;">
                <strong style="font-size:1.05rem;">${displayName}</strong>
                <div style="display:flex;flex-wrap:wrap;gap:0.45rem;">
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
            </div>

            <div class="form-grid">
              <div class="form-field">
                <label for="prof-name">${t("profileNameLabel")}</label>
                <input id="prof-name" value="${(state.profile.name || "").replace(/"/g, "&quot;")}" placeholder="${t("profileNamePlaceholder")}" />
              </div>
              <div class="form-field">
                <label for="prof-phone">${t("profilePhoneLabel")}</label>
                <input id="prof-phone" value="${(state.profile.phone || "").replace(/"/g, "&quot;")}" placeholder="01XXXXXXXXX" />
              </div>
              <div class="form-field">
                <label for="prof-city">${t("profileCityLabel")}</label>
                <input id="prof-city" value="${(state.profile.city || "Dhaka").replace(/"/g, "&quot;")}" placeholder="Dhaka / Chattogram" />
              </div>
            </div>

            <div>
              <button type="submit" class="btn btn-primary">${icon("check", 16)} ${t("profileSaveBtn")}</button>
            </div>
          </form>
        </section>

        <!-- Language & Theme Preferences -->
        <section class="card grid-2">
          <div>
            <div style="font-size:0.86rem;font-weight:700;margin-bottom:0.45rem;">${state.lang === "bn" ? "ভাষা নির্বাচন (Language)" : "Language"}</div>
            <div class="segmented-group" style="grid-template-columns:1fr 1fr;margin-top:0;">
              <button type="button" class="segmented-btn ${state.lang === "bn" ? "active" : ""}" data-plang="bn">বাংলা</button>
              <button type="button" class="segmented-btn ${state.lang === "en" ? "active" : ""}" data-plang="en">English</button>
            </div>
          </div>

          <div>
            <div style="font-size:0.86rem;font-weight:700;margin-bottom:0.45rem;">${t("themeLabel")}</div>
            <div class="segmented-group" style="margin-top:0;">
              <button type="button" class="segmented-btn ${state.theme === "light" ? "active" : ""}" data-ptheme="light">${icon("sun", 14)} ${t("themeLight")}</button>
              <button type="button" class="segmented-btn ${state.theme === "dark" ? "active" : ""}" data-ptheme="dark">${icon("moon", 14)} ${t("themeDark")}</button>
              <button type="button" class="segmented-btn ${state.theme === "system" ? "active" : ""}" data-ptheme="system">${icon("monitor", 14)} ${t("themeSystem")}</button>
            </div>
          </div>
        </section>

        <!-- My Garage Summary -->
        <section class="card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:0.5rem;margin-bottom:0.85rem;">
            <h2 style="margin:0;">${t("profileGarageTitle")}</h2>
            <button type="button" class="btn btn-primary btn-sm" id="profile-add-veh-btn">${icon("plus", 14)} ${t("addMyVehicleBtn")}</button>
          </div>
          ${
            vehicles.length
              ? `<div class="grid-2">
                  ${vehicles
                    .map(
                      (v) => `
                    <div class="detail-box" style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                      <div>
                        <span class="badge ${v.vehicleKind === "car" ? "badge-teal" : "badge-emerald"}">${v.vehicleKind === "car" ? t("vehTypeCar") : t("vehTypeBike")}</span>
                        <div style="font-weight:700;color:var(--text-primary);margin-top:0.25rem;">${v.brand} ${v.model} (${v.year})</div>
                        <div style="font-size:0.8rem;color:var(--text-muted);">${v.colorName}${v.engineCc ? ` • ${v.engineCc} CC` : ""}</div>
                      </div>
                      <button type="button" class="btn btn-danger btn-sm" data-pdel-veh="${v.id}">${icon("trash", 14)}</button>
                    </div>`
                    )
                    .join("")}
                </div>`
              : `<p style="margin:0;color:var(--text-muted);">${t("noVehicleDesc")}</p>`
          }
        </section>

        <!-- Future Registration Placeholder (as requested by user) -->
        <section class="card" style="border-style:dashed;">
          <span class="badge badge-amber" style="margin-bottom:0.4rem;">${state.lang === "bn" ? "শীঘ্রই আসছে" : "Coming Soon"}</span>
          <h3 style="margin-bottom:0.25rem;">${t("profileRegSoonTitle")}</h3>
          <p style="margin:0;font-size:0.88rem;">${t("profileRegSoonDesc")}</p>
        </section>

        <!-- About, Legal Disclaimer, Terms & Privacy Policy (Last Option in Profile) -->
        <a href="#about" id="profile-about-link" class="card card-interactive" style="text-decoration:none;display:flex;align-items:center;justify-content:space-between;gap:0.85rem;">
          <div style="display:flex;align-items:center;gap:0.8rem;">
            <div class="vehicle-icon-box" style="width:44px;height:44px;">${icon("info", 22)}</div>
            <div>
              <h3 style="margin-bottom:0.15rem;">${state.lang === "bn" ? "অ্যাপ সম্পর্কে ও নীতিমালা" : "About — Legal Info, Terms & Policy"}</h3>
              <p style="margin:0;font-size:0.82rem;">
                ${state.lang === "bn" ? "আইনি সতর্কতা ও দায়মুক্তি, ব্যবহারের শর্তাবলি, গোপনীয়তা নীতি ও সরকারি সূত্রসমূহ" : "Legal Disclaimer, Terms of Use, Privacy Policy & Official BRTA Sources"}
              </p>
            </div>
          </div>
          <span style="color:var(--brand-primary);flex-shrink:0;">${icon("chevronRight", 20)}</span>
        </a>
      </div>
    `;

    const handlePhotoSourceForCrop = (srcUrl) => {
      openPhotoCropModal(srcUrl, (croppedUrl) => {
        tempPhoto = croppedUrl;
        saveProfile({ photoDataUrl: croppedUrl });
        showToast(t("profileSavedToast"));
        draw();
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
    });

    document.getElementById("profile-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      saveProfile({
        name: document.getElementById("prof-name").value.trim(),
        phone: document.getElementById("prof-phone").value.trim(),
        city: document.getElementById("prof-city").value.trim(),
        photoDataUrl: tempPhoto,
      });
      showToast(t("profileSavedToast"));
      draw();
    });

    container.querySelectorAll("[data-plang]").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.getAttribute("data-plang")));
    });
    container.querySelectorAll("[data-ptheme]").forEach((btn) => {
      btn.addEventListener("click", () => setTheme(btn.getAttribute("data-ptheme")));
    });

    document.getElementById("profile-add-veh-btn")?.addEventListener("click", () => {
      openVehicleModal(null, async () => {
        vehicles = await api.getVehicles();
        draw();
      });
    });

    container.querySelectorAll("[data-pdel-veh]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        await api.deleteVehicle(btn.getAttribute("data-pdel-veh"));
        vehicles = await api.getVehicles();
        showToast(t("vehicleDeletedToast"));
        draw();
      });
    });
  }

  draw();
}
