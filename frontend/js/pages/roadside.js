/** Feature 07: Roadside Assistance Center (Explicit Permission, Genuine OSM Overpass, 999 Priority). */

import { APP_CONFIG } from "../config.js";
import { t } from "../i18n.js";
import { icon } from "../icons.js";
import { state } from "../state.js";

const ASSISTANCE_CATEGORIES = [
  { key: "hospital", bn: "হাসপাতাল", en: "Nearby Hospitals", icon: "hospital", osmQuery: '["amenity"="hospital"]', gmaps: "hospital" },
  { key: "police", bn: "পুলিশ স্টেশন", en: "Police Stations", icon: "shield", osmQuery: '["amenity"="police"]', gmaps: "police station" },
  { key: "fire_station", bn: "ফায়ার সার্ভিস", en: "Fire Service", icon: "alert", osmQuery: '["amenity"="fire_station"]', gmaps: "fire station" },
  { key: "bike_repair", bn: "মোটরসাইকেল ওয়ার্কশপ", en: "Motorcycle Repair", icon: "bike", osmQuery: '["shop"="motorcycle"]', gmaps: "motorcycle repair workshop" },
  { key: "car_repair", bn: "কার ওয়ার্কশপ", en: "Car Repair Workshops", icon: "car", osmQuery: '["shop"="car_repair"]', gmaps: "car repair workshop" },
  { key: "tyre", bn: "টায়ার ও পাংচার", en: "Tyre & Puncture", icon: "wrench", osmQuery: '["shop"="tyres"]', gmaps: "tyre puncture repair" },
  { key: "towing", bn: "টোয়িং / রেকার সেবা", en: "Vehicle Towing", icon: "navigation", osmQuery: '["service"="towing"]', gmaps: "vehicle towing service" },
  { key: "fuel", bn: "ফুয়েল স্টেশন", en: "Fuel Stations", icon: "fuel", osmQuery: '["amenity"="fuel"]', gmaps: "petrol pump fuel station" },
];

function haversineKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return (R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))).toFixed(1);
}

async function queryOverpass(lat, lon, catKey) {
  const radius = 5000;
  const cats = catKey ? ASSISTANCE_CATEGORIES.filter((c) => c.key === catKey) : ASSISTANCE_CATEGORIES;
  const unions = cats
    .map((c) => `node${c.osmQuery}(around:${radius},${lat},${lon});way${c.osmQuery}(around:${radius},${lat},${lon});`)
    .join("");
  const ql = `[out:json][timeout:12];(${unions});out center 25;`;

  const res = await fetch(APP_CONFIG.map.overpassUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `data=${encodeURIComponent(ql)}`,
  });
  if (!res.ok) throw new Error("Overpass error");
  const data = await res.json();

  return (data.elements || [])
    .map((el) => {
      const elLat = el.lat ?? el.center?.lat;
      const elLon = el.lon ?? el.center?.lon;
      if (elLat == null || elLon == null) return null;
      const tags = el.tags || {};
      const name = tags.name || tags["name:en"] || tags["name:bn"] || tags.amenity || tags.shop || "Service Point";
      const addr = [tags["addr:housenumber"], tags["addr:street"], tags["addr:suburb"], tags["addr:city"]]
        .filter(Boolean)
        .join(", ");
      const phone = tags.phone || tags["contact:phone"] || "";
      return {
        id: `${el.type}-${el.id}`,
        name,
        address: addr,
        phone,
        lat: elLat,
        lon: elLon,
        distanceKm: haversineKm(lat, lon, elLat, elLon),
      };
    })
    .filter(Boolean)
    .sort((a, b) => Number(a.distanceKm) - Number(b.distanceKm));
}

async function geocodeArea(areaText) {
  const qs = new URLSearchParams({ q: `${areaText}, Bangladesh`, format: "json", limit: "1" });
  const res = await fetch(`${APP_CONFIG.map.geocoderUrl}?${qs.toString()}`, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error("Geocode error");
  const rows = await res.json();
  if (!rows.length) return null;
  return {
    lat: parseFloat(rows[0].lat),
    lon: parseFloat(rows[0].lon),
    label: rows[0].display_name.split(",").slice(0, 2).join(", "),
  };
}

export async function renderRoadside(container) {
  let activeCat = "hospital";
  let currentCoords = null; // No automatic location tracking on mount
  let currentLabel = "";
  let places = [];
  let loading = false;
  let errorMsg = "";
  let showPermAsk = false;

  async function fetchPlacesFor(coords) {
    loading = true;
    errorMsg = "";
    draw();
    try {
      places = await queryOverpass(coords.lat, coords.lon, activeCat);
    } catch {
      places = [];
      errorMsg = t("roadsideNoData");
    } finally {
      loading = false;
      draw();
    }
  }

  function draw() {
    const activeCatObj = ASSISTANCE_CATEGORIES.find((c) => c.key === activeCat) || ASSISTANCE_CATEGORIES[0];
    const gmapsQuery = encodeURIComponent(
      `${activeCatObj.gmaps}${currentLabel ? ` near ${currentLabel}` : " Bangladesh"}`
    );

    container.innerHTML = `
      <div class="page-enter" style="display:flex;flex-direction:column;gap:1.15rem;">
        <div>
          <h1>${t("roadsideTitle")}</h1>
          <p style="margin:0;">${t("roadsideSub")}</p>
        </div>

        <!-- 999 Emergency Priority Card -->
        <div class="emergency-hero" style="padding:1.15rem;">
          <div style="max-width:560px;">
            <div style="font-size:1.75rem;font-weight:800;line-height:1;">999</div>
            <p style="margin:0.35rem 0 0;font-size:0.86rem;opacity:0.95;">${t("roadside999Warn")}</p>
          </div>
          <a href="tel:999" class="call-cta-white">${icon("phone", 17)} ${t("callNow")} 999</a>
        </div>

        <!-- Location Controls & Area Search -->
        <section class="toolbar-card" style="margin-bottom:0;">
          <div style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;">
            <button type="button" class="btn btn-primary btn-sm" id="rs-find-nearby-btn">
              ${icon("compass", 15)} ${t("roadsideFindNearbyBtn")}
            </button>
            ${
              currentCoords
                ? `<button type="button" class="btn btn-secondary btn-sm" id="rs-disable-loc-btn">${icon("x", 14)} ${t("roadsideDisableLocBtn")}</button>`
                : ""
            }
            <a href="https://www.google.com/maps/search/?api=1&query=${gmapsQuery}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
              ${t("roadsideGoogleMaps")} ${icon("external", 13)}
            </a>
          </div>

          ${
            showPermAsk
              ? `
            <div class="map-permission-box">
              <span>${t("mapPermissionAsk")}</span>
              <button type="button" class="btn btn-primary btn-sm" id="rs-allow-loc-btn">${t("mapAllowLocBtn")}</button>
            </div>`
              : ""
          }

          <form id="rs-area-form" style="display:flex;gap:0.5rem;">
            <div class="search-input-wrap" style="flex:1;">
              ${icon("mapPin", 17)}
              <input type="search" id="rs-area-input" value="${currentLabel.replace(/"/g, "&quot;")}" placeholder="${t("roadsideAreaPlaceholder")}" />
            </div>
            <button type="submit" class="btn btn-secondary btn-sm">${t("roadsideSearchAreaBtn")}</button>
          </form>

          <!-- 8 Assistance Category Cards / Pills -->
          <div class="service-grid-4" id="rs-cat-grid">
            ${ASSISTANCE_CATEGORIES.map(
              (c) => `
              <button type="button" class="service-square-tile ${activeCat === c.key ? "tile-selected" : ""}" data-rscat="${c.key}">
                <span class="service-tile-icon ${c.key === "fire_station" ? "emergency" : "accent"}">${icon(c.icon, 22)}</span>
                <span class="service-tile-label">${state.lang === "bn" ? c.bn : c.en}</span>
              </button>`
            ).join("")}
          </div>
        </section>

        <!-- Results Area -->
        <section id="rs-results-section">
          ${
            loading
              ? `<div class="card" style="text-align:center;padding:2rem;">${t("roadsideFetching")}</div>`
              : errorMsg
              ? `<div class="card" style="text-align:center;padding:1.5rem;">
                  <p>${errorMsg}</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=${gmapsQuery}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                    ${t("roadsideGoogleMaps")} ${icon("external", 14)}
                  </a>
                </div>`
              : !currentCoords
              ? `<div class="card" style="text-align:center;padding:1.5rem;">
                  <p style="margin-bottom:0.75rem;">${state.lang === "bn" ? "নিকটস্থ সহায়তা দেখতে 'আমার আশেপাশে খুঁজুন' চাপুন অথবা এলাকার নাম লিখে খুঁজুন।" : "Click 'Find Nearby Help' or enter your area/district above to view nearby OpenStreetMap services."}</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=${gmapsQuery}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                    ${t("roadsideGoogleMaps")} ${icon("external", 14)}
                  </a>
                </div>`
              : places.length === 0
              ? `<div class="card" style="text-align:center;padding:1.5rem;">
                  <p>${t("roadsideNoData")}</p>
                  <a href="https://www.google.com/maps/search/?api=1&query=${gmapsQuery}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                    ${t("roadsideGoogleMaps")} ${icon("external", 14)}
                  </a>
                </div>`
              : `<div class="grid-2">
                  ${places
                    .map(
                      (p) => `
                    <article class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:0.75rem;">
                      <div>
                        <div class="chip-row" style="margin-bottom:0.35rem;">
                          <span class="badge badge-emerald">${state.lang === "bn" ? activeCatObj.bn : activeCatObj.en}</span>
                          <span class="badge badge-neutral">${p.distanceKm} km</span>
                        </div>
                        <h3>${p.name}</h3>
                        <p style="font-size:0.84rem;margin-bottom:0.3rem;">${p.address || currentLabel || "Bangladesh"}</p>
                        <div style="font-size:0.8rem;color:var(--text-muted);">
                          ${p.phone ? `<strong>${p.phone}</strong>` : t("roadsidePhoneUnverified")}
                        </div>
                      </div>
                      <div class="chip-row">
                        ${
                          p.phone
                            ? `<a href="tel:${p.phone}" class="btn btn-danger btn-sm">${icon("phone", 14)} ${t("callNow")}</a>`
                            : ""
                        }
                        <a href="https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lon}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                          ${icon("navigation", 14)} ${t("roadsideDirections")}
                        </a>
                      </div>
                    </article>`
                    )
                    .join("")}
                </div>`
          }
        </section>
      </div>
    `;

    document.getElementById("rs-find-nearby-btn")?.addEventListener("click", () => {
      showPermAsk = true;
      draw();
    });

    document.getElementById("rs-allow-loc-btn")?.addEventListener("click", () => {
      if (!navigator.geolocation) {
        errorMsg = t("mapLocDenied");
        showPermAsk = false;
        draw();
        return;
      }
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          showPermAsk = false;
          currentCoords = { lat: pos.coords.latitude, lon: pos.coords.longitude };
          currentLabel = t("mapMyLocation");
          fetchPlacesFor(currentCoords);
        },
        () => {
          showPermAsk = false;
          errorMsg = t("mapLocDenied");
          draw();
        },
        { enableHighAccuracy: true, timeout: 8000 }
      );
    });

    document.getElementById("rs-disable-loc-btn")?.addEventListener("click", () => {
      currentCoords = null;
      currentLabel = "";
      places = [];
      errorMsg = "";
      draw();
    });

    document.getElementById("rs-area-form")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const q = document.getElementById("rs-area-input").value.trim();
      if (!q) return;
      loading = true;
      errorMsg = "";
      draw();
      try {
        const res = await geocodeArea(q);
        if (!res) {
          loading = false;
          errorMsg = t("noResults");
          draw();
          return;
        }
        currentCoords = { lat: res.lat, lon: res.lon };
        currentLabel = res.label;
        await fetchPlacesFor(currentCoords);
      } catch {
        loading = false;
        errorMsg = t("roadsideNoData");
        draw();
      }
    });

    container.querySelectorAll("[data-rscat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.getAttribute("data-rscat");
        if (currentCoords) {
          fetchPlacesFor(currentCoords);
        } else {
          draw();
        }
      });
    });
  }

  draw();
}
