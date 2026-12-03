/**
 * Google Maps-Style Live GPS Navigation & BRTA Speedometer Interface
 * 100% Free & Open-Source: Leaflet.js + OSM + CartoDB Dark Matter + Nominatim + OSRM + Web Speech API
 */

import { api } from "../api.js";
import { APP_CONFIG } from "../config.js";
import { t } from "../i18n.js";
import { icon } from "../icons.js";
import { state } from "../state.js";

const OSM_STREET_TILE = "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";
const PINS_STORAGE_KEY = "pathsathi_community_pins";

const BD_GAZETTEER = [
  { nameBn: "মতিঝিল শাপলা চত্বর, ঢাকা", nameEn: "Motijheel Shapla Chattar, Dhaka", lat: 23.7279, lon: 90.4215 },
  { nameBn: "গুলশান ১ সার্কেল, ঢাকা", nameEn: "Gulshan 1 Circle, Dhaka", lat: 23.7806, lon: 90.4169 },
  { nameBn: "বনানী চেয়ারম্যান বাড়ি, ঢাকা", nameEn: "Banani Chairman Bari, Dhaka", lat: 23.7937, lon: 90.4066 },
  { nameBn: "ধানমন্ডি ২৭ (রাপা প্লাজা), ঢাকা", nameEn: "Dhanmondi 27, Dhaka", lat: 23.7545, lon: 90.3765 },
  { nameBn: "ফার্মগেট আনন্দ সিনেমা, ঢাকা", nameEn: "Farmgate, Dhaka", lat: 23.7561, lon: 90.3872 },
  { nameBn: "শাহবাগ মোড়, ঢাকা", nameEn: "Shahbagh Intersection, Dhaka", lat: 23.7389, lon: 90.3958 },
  { nameBn: "উত্তরা সেক্টর ৭ (আব্দুল্লাহপুর)", nameEn: "Uttara Sector 7, Dhaka", lat: 23.8759, lon: 90.3987 },
  { nameBn: "মিরপুর ১০ গোলচত্বর, ঢাকা", nameEn: "Mirpur 10 Roundabout, Dhaka", lat: 23.8069, lon: 90.3687 },
  { nameBn: "হাতিরঝিল পুলিশ প্লাজা", nameEn: "Hatirjheel Police Plaza, Dhaka", lat: 23.7712, lon: 90.4163 },
  { nameBn: "মহাখালী ফ্লাইওভার, ঢাকা", nameEn: "Mohakhali Flyover, Dhaka", lat: 23.7778, lon: 90.4027 },
  { nameBn: "বিজয় সরণি সিগন্যাল, ঢাকা", nameEn: "Bijoy Sarani Signal, Dhaka", lat: 23.7654, lon: 90.3895 },
  { nameBn: "হযরত শাহজালাল আন্তর্জাতিক বিমানবন্দর", nameEn: "Hazrat Shahjalal Airport, Dhaka", lat: 23.8433, lon: 90.3978 },
  { nameBn: "যাত্রাবাড়ী ফ্লাইওভার, ঢাকা", nameEn: "Jatrabari Flyover, Dhaka", lat: 23.7104, lon: 90.4351 },
  { nameBn: "সাভার বাস স্ট্যান্ড, ঢাকা", nameEn: "Savar Bus Stand, Dhaka", lat: 23.8482, lon: 90.2572 },
  { nameBn: "পদ্মা সেতু মাওয়া টোল প্লাজা", nameEn: "Padma Bridge Mawa Toll Plaza", lat: 23.4673, lon: 90.2644 },
  { nameBn: "চট্টগ্রাম জিইসি মোড়", nameEn: "GEC Circle, Chattogram", lat: 22.3592, lon: 91.8215 },
];

const DEFAULT_COMMUNITY_PINS = [
  {
    id: "seed-jam-1",
    type: "jam",
    lat: 23.7642,
    lon: 90.3891,
    createdAt: "Live report",
  },
  {
    id: "seed-police-1",
    type: "police",
    lat: 23.7918,
    lon: 90.4052,
    createdAt: "Live checkpost",
  },
];

let activeCleanup = null;

function escHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function haversineMeters(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatDistLabel(meters, isBn) {
  if (meters >= 1000) {
    const km = (meters / 1000).toFixed(1);
    return isBn ? `${km} কিমি` : `${km} km`;
  }
  const m = Math.max(20, Math.round(meters / 10) * 10);
  return isBn ? `${m} মি.` : `${m}m`;
}

function loadCommunityPins() {
  try {
    const raw = localStorage.getItem(PINS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Fallback to seeds
  }
  return [...DEFAULT_COMMUNITY_PINS];
}

function saveCommunityPins(pins) {
  try {
    localStorage.setItem(PINS_STORAGE_KEY, JSON.stringify(pins.slice(-24)));
  } catch {
    // Ignore storage quota errors
  }
}

function makePulseUserIcon() {
  if (!window.L) return null;
  return window.L.divIcon({
    className: "gps-user-marker-wrapper",
    html: `<div class="gps-user-pulse-pin"><span class="gps-pulse-ring"></span><span class="gps-core-dot"></span></div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

function makeDestinationIcon() {
  if (!window.L) return null;
  return window.L.divIcon({
    className: "gps-dest-marker-wrapper",
    html: `<div class="gps-dest-pin"><span>B</span></div>`,
    iconSize: [30, 36],
    iconAnchor: [15, 34],
    popupAnchor: [0, -32],
  });
}

function makeCommunityIcon(type) {
  if (!window.L) return null;
  const isJam = type === "jam";
  return window.L.divIcon({
    className: "community-pin-wrapper",
    html: `<div class="community-map-pin ${isJam ? "pin-jam" : "pin-police"}">${isJam ? "!" : "P"}</div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 28],
    popupAnchor: [0, -24],
  });
}

function formatOsrmStep(step, isBn) {
  const m = step.maneuver || {};
  const type = m.type || "continue";
  const mod = m.modifier || "";
  const road = step.name || (isBn ? "স্থানীয় সড়ক" : "Local Road");
  const distM = Math.round(step.distance || 0);
  const distTxt = formatDistLabel(distM, isBn);

  let iconType = "arrowUp";
  let text = isBn ? `${distTxt} পর সোজা যান` : `Continue ${distTxt}`;

  if (type === "arrive") {
    iconType = "flag";
    text = isBn ? "আপনি গন্তব্যে পৌঁছেছেন" : "Arrive at destination";
  } else if (type === "depart") {
    iconType = "arrowUp";
    text = isBn ? `${road} ধরে যাত্রা শুরু করুন` : `Head onto ${road}`;
  } else if (mod.includes("right")) {
    iconType = "cornerUpRight";
    text = isBn ? `${distTxt} পর ডানে ঘুরুন` : `Turn right in ${distTxt}`;
  } else if (mod.includes("left")) {
    iconType = "cornerUpLeft";
    text = isBn ? `${distTxt} পর বামে ঘুরুন` : `Turn left in ${distTxt}`;
  } else if (type === "roundabout" || type === "rotary") {
    iconType = "cornerUpRight";
    text = isBn ? `${distTxt} পর গোলচত্বর পার হন` : `Enter roundabout in ${distTxt}`;
  }

  const loc = Array.isArray(m.location) ? [m.location[1], m.location[0]] : null;
  return {
    iconType,
    instruction: text,
    roadName: road,
    distanceText: distTxt,
    location: loc,
  };
}

function buildFallbackRoute(start, end, isBn) {
  const straightMeters = Math.max(350, haversineMeters(start.lat, start.lon, end.lat, end.lon));
  const roadFactor = 1.24;
  const totalMeters = straightMeters * roadFactor;
  const totalKm = Math.max(0.4, totalMeters / 1000).toFixed(1);
  const estMin = Math.max(2, Math.round((totalMeters / 1000 / 26) * 60));

  const dLat = end.lat - start.lat;
  const dLon = end.lon - start.lon;
  const p1 = [start.lat + dLat * 0.25 + dLon * 0.08, start.lon + dLon * 0.22 - dLat * 0.06];
  const p2 = [start.lat + dLat * 0.56 - dLon * 0.06, start.lon + dLon * 0.58 + dLat * 0.07];
  const p3 = [start.lat + dLat * 0.82 + dLon * 0.04, start.lon + dLon * 0.84 - dLat * 0.03];
  const rawNodes = [[start.lat, start.lon], p1, p2, p3, [end.lat, end.lon]];

  // Densify points for smooth vehicle animation
  const coords = [];
  for (let i = 0; i < rawNodes.length - 1; i += 1) {
    const [aLat, aLon] = rawNodes[i];
    const [bLat, bLon] = rawNodes[i + 1];
    for (let s = 0; s < 14; s += 1) {
      const f = s / 14;
      coords.push([aLat + (bLat - aLat) * f, aLon + (bLon - aLon) * f]);
    }
  }
  coords.push([end.lat, end.lon]);

  const turn1Dist = Math.min(350, Math.max(150, Math.round((totalMeters * 0.22) / 50) * 50));
  const turn2Dist = Math.min(450, Math.max(200, Math.round((totalMeters * 0.34) / 50) * 50));

  const steps = [
    {
      iconType: "arrowUp",
      instruction: isBn ? `প্রধান সড়ক ধরে সোজা এগোন (${formatDistLabel(turn1Dist, true)})` : `Head straight for ${turn1Dist}m`,
      roadName: isBn ? "মূল সড়ক, ঢাকা" : "Main Avenue",
      distanceText: formatDistLabel(turn1Dist, isBn),
      location: rawNodes[0],
    },
    {
      iconType: "cornerUpRight",
      instruction: isBn ? `${turn1Dist} মি. পর ডানে ঘুরুন` : `Turn right in ${turn1Dist}m`,
      roadName: isBn ? "সংযোগ সড়ক" : "Connecting Road",
      distanceText: formatDistLabel(turn1Dist, isBn),
      location: rawNodes[1],
    },
    {
      iconType: "cornerUpLeft",
      instruction: isBn ? `${turn2Dist} মি. পর বামে মোড় নিন` : `Turn left in ${turn2Dist}m`,
      roadName: end.label || (isBn ? "গন্তব্য সড়ক" : "Destination Street"),
      distanceText: formatDistLabel(turn2Dist, isBn),
      location: rawNodes[2],
    },
    {
      iconType: "flag",
      instruction: isBn ? "আপনি গন্তব্যে পৌঁছেছেন" : "Arrive at destination",
      roadName: end.label || (isBn ? "গন্তব্য" : "Destination"),
      distanceText: formatDistLabel(80, isBn),
      location: rawNodes[4],
    },
  ];

  return {
    coords,
    distanceKm: totalKm,
    durationMin: estMin,
    steps,
    isEstimated: true,
  };
}

async function fetchOsrmRouteWithSteps(start, end, isBn) {
  const url = `${APP_CONFIG.map.routingUrl}/${start.lon},${start.lat};${end.lon},${end.lat}?overview=full&geometries=geojson&steps=true`;
  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 5000);
    const res = await fetch(url, { signal: ctrl.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error("OSRM status error");
    const data = await res.json();
    if (!data.routes || !data.routes.length) throw new Error("No OSRM routes");
    const route = data.routes[0];
    const coords = route.geometry.coordinates.map(([lon, lat]) => [lat, lon]);
    const rawSteps = route.legs?.[0]?.steps || [];
    const steps = rawSteps.length
      ? rawSteps.map((s) => formatOsrmStep(s, isBn))
      : buildFallbackRoute(start, end, isBn).steps;

    return {
      coords,
      distanceKm: Math.max(0.1, route.distance / 1000).toFixed(1),
      durationMin: Math.max(1, Math.round(route.duration / 60)),
      steps,
      isEstimated: false,
    };
  } catch {
    return buildFallbackRoute(start, end, isBn);
  }
}

async function searchBangladeshPlaces(query, isBn) {
  const qNorm = query.trim().toLowerCase();
  if (!qNorm) return [];

  const localHits = BD_GAZETTEER.filter(
    (p) => p.nameEn.toLowerCase().includes(qNorm) || p.nameBn.toLowerCase().includes(qNorm)
  )
    .slice(0, 5)
    .map((p) => ({
      lat: p.lat,
      lon: p.lon,
      label: isBn ? p.nameBn : p.nameEn,
      subtitle: "Bangladesh (Local Gazetteer)",
    }));

  try {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 3500);
    const qs = new URLSearchParams({
      q: query.trim(),
      format: "json",
      countrycodes: "bd",
      addressdetails: "1",
      limit: "6",
    });
    const res = await fetch(`${APP_CONFIG.map.geocoderUrl}?${qs.toString()}`, {
      headers: { Accept: "application/json" },
      signal: ctrl.signal,
    });
    clearTimeout(timer);
    if (res.ok) {
      const rows = await res.json();
      const apiHits = (rows || []).map((row) => {
        const parts = String(row.display_name || "").split(",").map((s) => s.trim());
        return {
          lat: parseFloat(row.lat),
          lon: parseFloat(row.lon),
          label: parts.slice(0, 2).join(", ") || row.display_name,
          subtitle: parts.slice(2, 4).join(", ") || "Bangladesh",
        };
      });
      // Merge unique hits preferring local concise names + live OSM results
      const merged = [...localHits];
      for (const hit of apiHits) {
        const dup = merged.some(
          (m) => haversineMeters(m.lat, m.lon, hit.lat, hit.lon) < 180
        );
        if (!dup) merged.push(hit);
      }
      return merged.slice(0, 6);
    }
  } catch {
    // Offline fallback uses local gazetteer cleanly
  }

  return localHits;
}

export function renderLiveMap(mountEl, initialDestQuery = "") {
  if (!mountEl) return;
  if (activeCleanup) {
    activeCleanup();
    activeCleanup = null;
  }

  const isBn = state.lang === "bn";
  const copy = {
    searchPlaceholder: isBn
      ? "গন্তব্য খুঁজুন (ঢাকা, অলিগলি, ল্যান্ডমার্ক)..."
      : "Search Bangladesh streets, areas, landmarks...",
    streetView: isBn ? "অলিগলি" : "Street View",
    darkView: isBn ? "ডার্ক ম্যাপ" : "Dark Matter",
    tapHint: isBn
      ? "ম্যাপের যেকোনো জায়গায় ট্যাপ করে রুট শুরু করুন"
      : "Tap anywhere on map or search above to route",
    startNav: isBn ? "নেভিগেশন শুরু" : "Start Navigation",
    stopNav: isBn ? "বন্ধ করুন" : "Stop Navigation",
    demoDrive: isBn ? "ডেমো ড্রাইভ" : "Demo Drive",
    stopDemo: isBn ? "ডেমো থামান" : "Stop Demo",
    clearBtn: isBn ? "মুছুন" : "Clear",
    bike: isBn ? "বাইক" : "Bike",
    car: isBn ? "কার/মাইক্রো" : "Car/Micro",
    city: isBn ? "সিটি" : "City",
    highway: isBn ? "হাইওয়ে" : "Highway",
    brtaLimit: isBn ? "বিআরটিএ সীমা" : "BRTA Limit",
    overspeed: isBn ? "অতিরিক্ত গতি!" : "OVERSPEED!",
    trafficJam: isBn ? "যানজট" : "Traffic Jam",
    policeCheckpost: isBn ? "পুলিশ চেকপোস্ট" : "Police Checkpost",
    pinPromptJam: isBn ? "ম্যাপে যানজট পিন যোগ হয়েছে" : "Traffic Jam pin dropped",
    pinPromptPolice: isBn ? "পুলিশ চেকপোস্ট পিন যোগ হয়েছে" : "Police Checkpost pin dropped",
    removePin: isBn ? "সরান" : "Remove",
    voiceOn: isBn ? "ভয়েস গাইড চালু" : "Voice guidance on",
    voiceMuted: isBn ? "ভয়েস মিউট" : "Voice muted",
  };

  // App state inside Map HUD
  let map = null;
  let activeTileLayer = null;
  let currentLayerKey = "dark";
  let userCoords = {
    lat: APP_CONFIG.map.defaultCenter[0],
    lon: APP_CONFIG.map.defaultCenter[1],
    label: isBn ? "বর্তমান অবস্থান (ঢাকা)" : "Current Location (Dhaka)",
  };
  let destCoords = null;
  let userMarker = null;
  let destMarker = null;
  let routeGlowLayer = null;
  let routeCoreLayer = null;
  let routeSteps = [];
  let currentStepIdx = 0;
  let activeRouteCoords = [];
  let isNavigating = false;
  let isDemoDriving = false;
  let isVoiceMuted = false;
  let vehicleMode = "bike"; // bike | car
  let roadMode = "city"; // city | highway
  let currentSpeedKmh = 0;
  let watchId = null;
  let demoIntervalId = null;
  let searchTimerId = null;
  let prevGpsSample = null;
  let communityPins = loadCommunityPins();
  const communityLayerGroup = window.L ? window.L.layerGroup() : null;

  const quickChips = BD_GAZETTEER.slice(0, 4);

  mountEl.innerHTML = `
    <div class="gnav-shell" id="live-map-card">
      <div id="leaflet-map-viewport" class="gnav-map-canvas" aria-label="${t("liveMapTitle")}"></div>

      <!-- TOP FLOATING HUD: Search + Layer Switcher + Turn-by-Turn Banner -->
      <div class="gnav-top-hud">
        <div class="gnav-top-bar-row">
          <form class="gnav-search-card" id="map-route-form" autocomplete="off">
            <span class="gnav-search-icon">${icon("search", 17)}</span>
            <input
              type="text"
              id="map-search-input"
              value="${escHtml(initialDestQuery)}"
              placeholder="${copy.searchPlaceholder}"
              aria-label="${copy.searchPlaceholder}"
            />
            <button type="button" class="gnav-icon-mini" id="map-search-clear" title="${copy.clearBtn}" style="display:none;">
              ${icon("x", 15)}
            </button>
            <div class="gnav-suggestions-list" id="map-search-suggestions" style="display:none;"></div>
          </form>

          <!-- Layer Switcher (OSM Street/Alley View vs CartoDB Dark Matter) -->
          <div class="gnav-layer-switcher" id="map-layer-switcher" role="group" aria-label="Map Layer">
            <button type="button" class="gnav-layer-btn" id="layer-btn-street" title="OpenStreetMap Street & Alley View">
              ${icon("layers", 14)} <span>${copy.streetView}</span>
            </button>
            <button type="button" class="gnav-layer-btn active" id="layer-btn-dark" title="CartoDB Dark Matter View">
              ${icon("moon", 14)} <span>${copy.darkView}</span>
            </button>
          </div>
        </div>

        <!-- Quick Bangladesh Landmarks Chips -->
        <div class="gnav-quick-chips" id="map-quick-places">
          ${quickChips
            .map(
              (p, i) => `
            <button type="button" class="gnav-chip-btn" data-place-idx="${i}">
              ${icon("mapPin", 12)} <span>${isBn ? p.nameBn.split(",")[0] : p.nameEn.split(",")[0]}</span>
            </button>`
            )
            .join("")}
        </div>

        <!-- Turn-by-Turn Navigation Direction Banner (appears when route is active) -->
        <div class="gnav-tbt-banner" id="map-tbt-banner" style="display:none;" role="region" aria-live="polite">
          <div class="gnav-tbt-arrow" id="tbt-maneuver-icon">${icon("arrowUp", 24)}</div>
          <div class="gnav-tbt-copy">
            <div class="gnav-tbt-primary" id="tbt-primary-text"></div>
            <div class="gnav-tbt-secondary" id="tbt-secondary-text"></div>
          </div>
          <div class="gnav-tbt-actions">
            <button type="button" class="gnav-icon-mini" id="tbt-prev-step" title="Prev">${icon("arrowLeft", 15)}</button>
            <button type="button" class="gnav-icon-mini" id="tbt-next-step" title="Next">${icon("chevronRight", 15)}</button>
            <button type="button" class="gnav-voice-btn active" id="map-voice-toggle-btn" title="${copy.voiceOn}" aria-label="${copy.voiceOn}">
              ${icon("volume2", 16)}
            </button>
          </div>
        </div>
      </div>

      <!-- BOTTOM FLOATING HUD: Speedometer (Left) + Map/Community Controls (Right) + Route Summary Sheet -->
      <div class="gnav-bottom-hud">
        <div class="gnav-bottom-float-row">
          <!-- Floating Digital Speedometer + BRTA Limit Widget -->
          <section class="gnav-speedometer-card" id="map-speedometer-card" aria-label="BRTA Digital Speedometer">
            <div class="speedo-top-row">
              <div class="speedo-readout">
                <span class="speedo-num" id="speedo-value">0</span>
                <span class="speedo-unit">km/h</span>
              </div>
              <span class="speedo-overspeed-badge" id="speedo-overspeed-badge" style="display:none;">
                ${icon("alert", 12)} ${copy.overspeed}
              </span>
            </div>

            <div class="speedo-limit-row">
              <span class="speedo-limit-pill" id="speedo-limit-badge">BRTA: 30 km/h</span>
            </div>

            <div class="speedo-toggles-row">
              <div class="speedo-seg" role="group" aria-label="Vehicle Type">
                <button type="button" class="speedo-seg-btn active" id="speedo-mode-bike">${copy.bike}</button>
                <button type="button" class="speedo-seg-btn" id="speedo-mode-car">${copy.car}</button>
              </div>
              <div class="speedo-seg" role="group" aria-label="Road Type">
                <button type="button" class="speedo-seg-btn active" id="speedo-road-city">${copy.city}</button>
                <button type="button" class="speedo-seg-btn" id="speedo-road-highway">${copy.highway}</button>
              </div>
            </div>
          </section>

          <!-- Floating Right Map & Community Action Controls -->
          <div class="gnav-right-controls">
            <button type="button" class="gnav-fab" id="map-locate-me-btn" title="${t("mapMyLocation")}" aria-label="${t("mapMyLocation")}">
              ${icon("locate", 18)}
            </button>
            <button type="button" class="gnav-fab" id="map-zoom-in" title="${t("mapZoomIn")}" aria-label="${t("mapZoomIn")}">
              ${icon("plus", 18)}
            </button>
            <button type="button" class="gnav-fab" id="map-zoom-out" title="${t("mapZoomOut")}" aria-label="${t("mapZoomOut")}">
              <span style="font-weight:800;font-size:1.1rem;line-height:1;">&minus;</span>
            </button>
            <button type="button" class="gnav-fab gnav-fab-jam" id="pin-traffic-jam-btn" title="${copy.trafficJam}" aria-label="${copy.trafficJam}">
              ${icon("alert", 17)}
            </button>
            <button type="button" class="gnav-fab gnav-fab-police" id="pin-police-checkpost-btn" title="${copy.policeCheckpost}" aria-label="${copy.policeCheckpost}">
              ${icon("shieldCheck", 17)}
            </button>
          </div>
        </div>

        <!-- Bottom Route Summary & Action Sheet -->
        <section class="gnav-bottom-sheet" id="map-bottom-sheet">
          <div class="gnav-sheet-meta">
            <div class="gnav-sheet-title" id="nav-dest-title">${copy.tapHint}</div>
            <div class="gnav-sheet-stats" id="nav-stats-row">
              <span class="gnav-stat-pill" id="nav-total-distance">0.0 km</span>
              <span class="gnav-stat-pill accent" id="nav-total-duration">0 min</span>
              <span class="gnav-pin-status" id="nav-status-label"></span>
            </div>
          </div>

          <div class="gnav-sheet-actions">
            <button type="button" class="btn btn-primary btn-sm" id="nav-start-stop-btn" disabled>
              ${icon("navigation", 14)} <span>${copy.startNav}</span>
            </button>
            <button type="button" class="gnav-demo-btn btn btn-sm" id="nav-demo-drive-btn">
              ${icon("play", 14)} <span>${copy.demoDrive}</span>
            </button>
            <button type="button" class="btn btn-secondary btn-sm" id="nav-clear-route-btn" style="display:none;">
              ${icon("x", 14)} <span>${copy.clearBtn}</span>
            </button>
            <a id="map-gmaps-link" href="https://www.google.com/maps/search/?api=1&query=Dhaka,Bangladesh" target="_blank" rel="noopener noreferrer" class="gnav-ext-link" title="${t("mapOpenGmaps")}">
              ${icon("external", 14)}
            </a>
          </div>
        </section>
      </div>
    </div>
  `;

  // DOM References
  const searchInput = document.getElementById("map-search-input");
  const searchClearBtn = document.getElementById("map-search-clear");
  const suggestionsEl = document.getElementById("map-search-suggestions");
  const tbtBanner = document.getElementById("map-tbt-banner");
  const tbtArrowEl = document.getElementById("tbt-maneuver-icon");
  const tbtPrimaryEl = document.getElementById("tbt-primary-text");
  const tbtSecondaryEl = document.getElementById("tbt-secondary-text");
  const voiceBtn = document.getElementById("map-voice-toggle-btn");
  const speedoCard = document.getElementById("map-speedometer-card");
  const speedoValueEl = document.getElementById("speedo-value");
  const speedoLimitEl = document.getElementById("speedo-limit-badge");
  const speedoOverspeedEl = document.getElementById("speedo-overspeed-badge");
  const destTitleEl = document.getElementById("nav-dest-title");
  const totalDistEl = document.getElementById("nav-total-distance");
  const totalDurEl = document.getElementById("nav-total-duration");
  const statusLabelEl = document.getElementById("nav-status-label");
  const startStopBtn = document.getElementById("nav-start-stop-btn");
  const demoDriveBtn = document.getElementById("nav-demo-drive-btn");
  const clearRouteBtn = document.getElementById("nav-clear-route-btn");
  const gmapsLink = document.getElementById("map-gmaps-link");

  function getActiveLimit() {
    if (vehicleMode === "bike") {
      return roadMode === "highway" ? 60 : 30;
    }
    return roadMode === "highway" ? 80 : 40;
  }

  function refreshSpeedometerUi() {
    const limit = getActiveLimit();
    const rounded = Math.max(0, Math.round(currentSpeedKmh));
    speedoValueEl.textContent = String(rounded);
    speedoLimitEl.textContent = `${copy.brtaLimit}: ${limit} km/h`;

    const over = rounded > limit;
    speedoCard.classList.toggle("overspeed-alert", over);
    speedoOverspeedEl.style.display = over ? "inline-flex" : "none";
  }

  function speakInstruction(text) {
    if (isVoiceMuted || !text || typeof window.speechSynthesis === "undefined") return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = isBn ? "bn-BD" : "en-US";
      utter.rate = 1.0;
      window.speechSynthesis.speak(utter);
    } catch {
      // Speech API optional
    }
  }

  function renderTurnStep(idx, shouldSpeak = false) {
    if (!routeSteps.length) {
      tbtBanner.style.display = "none";
      return;
    }
    currentStepIdx = Math.max(0, Math.min(idx, routeSteps.length - 1));
    const step = routeSteps[currentStepIdx];
    tbtBanner.style.display = "flex";
    tbtArrowEl.innerHTML = icon(step.iconType || "arrowUp", 22);
    tbtPrimaryEl.textContent = step.instruction;
    tbtSecondaryEl.textContent = `${step.roadName} • ${step.distanceText} (${currentStepIdx + 1}/${routeSteps.length})`;
    if (shouldSpeak) {
      speakInstruction(step.instruction);
    }
  }

  function updateGoogleMapsHref() {
    if (destCoords) {
      gmapsLink.href = `https://www.google.com/maps/dir/?api=1&origin=${userCoords.lat},${userCoords.lon}&destination=${destCoords.lat},${destCoords.lon}`;
    } else {
      const q = searchInput.value.trim() || "Dhaka, Bangladesh";
      gmapsLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
    }
  }

  function setMapLayer(layerKey) {
    if (!map || !window.L) return;
    currentLayerKey = layerKey;
    if (!activeTileLayer) {
      activeTileLayer = window.L.tileLayer(OSM_STREET_TILE, {
        maxZoom: 19,
        attribution: "&copy; OpenStreetMap contributors",
      });
      activeTileLayer.on("tileerror", () => {});
      activeTileLayer.addTo(map);
    }

    document.getElementById("leaflet-map-viewport")?.classList.toggle("dark-tiles", layerKey === "dark");
    document.getElementById("layer-btn-street")?.classList.toggle("active", layerKey === "street");
    document.getElementById("layer-btn-dark")?.classList.toggle("active", layerKey === "dark");
  }

  function renderCommunityMarkers() {
    if (!map || !window.L || !communityLayerGroup) return;
    communityLayerGroup.clearLayers();
    communityPins.forEach((pin) => {
      const label = pin.type === "jam" ? copy.trafficJam : copy.policeCheckpost;
      const m = window.L.marker([pin.lat, pin.lon], {
        icon: makeCommunityIcon(pin.type),
      });
      m.bindPopup(
        `<div style="min-width:140px;font-family:var(--font-sans);">
          <strong>${escHtml(label)}</strong>
          <div style="font-size:11px;opacity:0.75;margin:3px 0 6px;">${escHtml(pin.createdAt || "")}</div>
          <button type="button" data-remove-pin="${escHtml(pin.id)}" style="background:#dc2626;color:#fff;border:none;border-radius:6px;padding:3px 8px;font-size:11px;cursor:pointer;">${copy.removePin}</button>
        </div>`
      );
      communityLayerGroup.addLayer(m);
    });
  }

  // Initialize Leaflet Map
  if (window.L) {
    map = window.L.map("leaflet-map-viewport", { zoomControl: false }).setView(
      APP_CONFIG.map.defaultCenter,
      13
    );
    setMapLayer("dark");
    if (communityLayerGroup) communityLayerGroup.addTo(map);

    userMarker = window.L.marker([userCoords.lat, userCoords.lon], {
      icon: makePulseUserIcon(),
      zIndexOffset: 500,
    })
      .addTo(map)
      .bindPopup(userCoords.label);

    renderCommunityMarkers();

    // Fetch dynamic map alerts from Supabase cleanly without blocking initial render
    api.getMapAlerts().then((remotePins) => {
      if (Array.isArray(remotePins) && remotePins.length) {
        communityPins = remotePins;
        saveCommunityPins(communityPins);
        renderCommunityMarkers();
      }
    }).catch(() => {});

    // Remove popup click handler via popupopen
    map.on("popupopen", (ev) => {
      const el = ev.popup?.getElement();
      const rmBtn = el?.querySelector("[data-remove-pin]");
      if (rmBtn) {
        rmBtn.addEventListener("click", () => {
          const pinId = rmBtn.getAttribute("data-remove-pin");
          communityPins = communityPins.filter((p) => p.id !== pinId);
          saveCommunityPins(communityPins);
          renderCommunityMarkers();
          map.closePopup();
          api.deleteMapAlert(pinId).catch(() => {});
        });
      }
    });

    // Click/tap anywhere on map drops destination pin and calculates route immediately
    map.on("click", (ev) => {
      suggestionsEl.style.display = "none";
      const { lat, lng } = ev.latlng;
      const label = `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
      setDestinationAndRoute({ lat, lon: lng, label });
    });
  }

  async function setDestinationAndRoute(dest) {
    stopDemoDrive(false);
    destCoords = dest;
    searchInput.value = dest.label || `${dest.lat.toFixed(4)}, ${dest.lon.toFixed(4)}`;
    searchClearBtn.style.display = "inline-grid";
    destTitleEl.textContent = searchInput.value;
    statusLabelEl.textContent = t("mapLoadingRoute");
    updateGoogleMapsHref();

    if (map && window.L) {
      if (destMarker) map.removeLayer(destMarker);
      destMarker = window.L.marker([dest.lat, dest.lon], {
        icon: makeDestinationIcon(),
        zIndexOffset: 450,
      })
        .addTo(map)
        .bindPopup(dest.label || "Destination")
        .openPopup();
    }

    const route = await fetchOsrmRouteWithSteps(userCoords, destCoords, isBn);
    activeRouteCoords = route.coords;
    routeSteps = route.steps;

    if (map && window.L) {
      if (routeGlowLayer) map.removeLayer(routeGlowLayer);
      if (routeCoreLayer) map.removeLayer(routeCoreLayer);

      routeGlowLayer = window.L.polyline(route.coords, {
        color: "#06b6d4",
        weight: 11,
        opacity: 0.28,
        lineCap: "round",
      }).addTo(map);

      routeCoreLayer = window.L.polyline(route.coords, {
        color: "#10B981",
        weight: 5,
        opacity: 0.96,
        lineCap: "round",
      }).addTo(map);

      map.fitBounds(routeCoreLayer.getBounds(), { padding: [90, 60] });
    }

    totalDistEl.textContent = `${route.distanceKm} km`;
    totalDurEl.textContent = `~${route.durationMin} min`;
    statusLabelEl.textContent = route.isEstimated
      ? (isBn ? "অফলাইন/স্মার্ট রুট" : "Smart route")
      : "OSRM Live";
    startStopBtn.disabled = false;
    clearRouteBtn.style.display = "inline-flex";
    renderTurnStep(0, isNavigating);
  }

  function startGpsWatch() {
    if (!navigator.geolocation || watchId !== null) return;
    watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude, speed } = pos.coords;
        const now = Date.now();
        let computedKmh = 0;

        if (typeof speed === "number" && !Number.isNaN(speed) && speed >= 0) {
          computedKmh = speed * 3.6;
        } else if (prevGpsSample) {
          const dtSec = Math.max(1, (now - prevGpsSample.ts) / 1000);
          const distM = haversineMeters(prevGpsSample.lat, prevGpsSample.lon, latitude, longitude);
          if (distM > 2 && dtSec < 15) {
            computedKmh = (distM / dtSec) * 3.6;
          }
        }
        prevGpsSample = { lat: latitude, lon: longitude, ts: now };

        userCoords = { lat: latitude, lon: longitude, label: t("mapMyLocation") };
        if (userMarker && map) {
          userMarker.setLatLng([latitude, longitude]);
          if (isNavigating && !isDemoDriving) {
            map.panTo([latitude, longitude], { animate: true });
          }
        }
        if (!isDemoDriving) {
          currentSpeedKmh = Math.min(180, computedKmh);
          refreshSpeedometerUi();
        }
      },
      () => {
        // Silently keep default Dhaka reference when browser blocks geolocation
      },
      { enableHighAccuracy: true, maximumAge: 2000, timeout: 10000 }
    );
  }

  function startNavigation() {
    if (!activeRouteCoords.length) return;
    isNavigating = true;
    startStopBtn.innerHTML = `${icon("square", 14)} <span>${copy.stopNav}</span>`;
    startStopBtn.classList.add("btn-danger");
    startStopBtn.classList.remove("btn-primary");
    startGpsWatch();
    renderTurnStep(currentStepIdx, true);
  }

  function stopNavigation() {
    isNavigating = false;
    stopDemoDrive(false);
    startStopBtn.innerHTML = `${icon("navigation", 14)} <span>${copy.startNav}</span>`;
    startStopBtn.classList.remove("btn-danger");
    startStopBtn.classList.add("btn-primary");
    if (typeof window.speechSynthesis !== "undefined") {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
  }

  function stopDemoDrive(resetToDhaka = false) {
    if (demoIntervalId !== null) {
      clearInterval(demoIntervalId);
      demoIntervalId = null;
    }
    if (isDemoDriving) {
      isDemoDriving = false;
      currentSpeedKmh = 0;
      refreshSpeedometerUi();
      demoDriveBtn.innerHTML = `${icon("play", 14)} <span>${copy.demoDrive}</span>`;
      demoDriveBtn.classList.remove("active");
    }
    if (resetToDhaka) {
      userCoords = {
        lat: APP_CONFIG.map.defaultCenter[0],
        lon: APP_CONFIG.map.defaultCenter[1],
        label: isBn ? "বর্তমান অবস্থান (ঢাকা)" : "Current Location (Dhaka)",
      };
      userMarker?.setLatLng([userCoords.lat, userCoords.lon]);
    }
  }

  async function startDemoDrive() {
    if (isDemoDriving) {
      stopDemoDrive(false);
      return;
    }
    if (!activeRouteCoords.length) {
      const sample = BD_GAZETTEER[0]; // Motijheel
      await setDestinationAndRoute({
        lat: sample.lat,
        lon: sample.lon,
        label: isBn ? sample.nameBn : sample.nameEn,
      });
    }
    if (!activeRouteCoords.length) return;

    isDemoDriving = true;
    isNavigating = true;
    startStopBtn.innerHTML = `${icon("square", 14)} <span>${copy.stopNav}</span>`;
    startStopBtn.classList.add("btn-danger");
    startStopBtn.classList.remove("btn-primary");
    demoDriveBtn.innerHTML = `${icon("square", 14)} <span>${copy.stopDemo}</span>`;
    demoDriveBtn.classList.add("active");

    let pointIdx = 0;
    const totalPts = activeRouteCoords.length;
    // Speed profile designed to cruise, turn, exceed BRTA limit briefly, then arrive cleanly
    const activeLimit = getActiveLimit();
    const peakSpeed = activeLimit + 18;

    demoIntervalId = setInterval(() => {
      if (!isDemoDriving || pointIdx >= totalPts) {
        stopDemoDrive(false);
        renderTurnStep(routeSteps.length - 1, true);
        return;
      }

      const [lat, lon] = activeRouteCoords[pointIdx];
      userCoords = { lat, lon, label: "Demo Vehicle" };
      userMarker?.setLatLng([lat, lon]);
      map?.panTo([lat, lon], { animate: true, duration: 0.25 });

      const progress = pointIdx / Math.max(1, totalPts - 1);
      if (progress < 0.18) {
        currentSpeedKmh = Math.round(18 + progress * 80);
      } else if (progress < 0.55) {
        currentSpeedKmh = Math.round(peakSpeed - Math.sin(progress * 10) * 6);
      } else if (progress < 0.85) {
        currentSpeedKmh = Math.round(activeLimit - 6 + Math.cos(progress * 12) * 8);
      } else {
        currentSpeedKmh = Math.max(8, Math.round((1 - progress) * 140));
      }
      refreshSpeedometerUi();

      const targetStep = Math.min(
        routeSteps.length - 1,
        Math.floor(progress * routeSteps.length)
      );
      if (targetStep !== currentStepIdx) {
        renderTurnStep(targetStep, true);
      }

      pointIdx += 1;
    }, 240);
  }

  function clearAllRoute() {
    stopNavigation();
    stopDemoDrive(true);
    destCoords = null;
    activeRouteCoords = [];
    routeSteps = [];
    currentStepIdx = 0;
    searchInput.value = "";
    searchClearBtn.style.display = "none";
    suggestionsEl.style.display = "none";
    tbtBanner.style.display = "none";
    destTitleEl.textContent = copy.tapHint;
    totalDistEl.textContent = "0.0 km";
    totalDurEl.textContent = "0 min";
    statusLabelEl.textContent = "";
    startStopBtn.disabled = true;
    clearRouteBtn.style.display = "none";

    if (destMarker && map) map.removeLayer(destMarker);
    if (routeGlowLayer && map) map.removeLayer(routeGlowLayer);
    if (routeCoreLayer && map) map.removeLayer(routeCoreLayer);
    destMarker = routeGlowLayer = routeCoreLayer = null;
    updateGoogleMapsHref();
    map?.setView(APP_CONFIG.map.defaultCenter, 13);
  }

  async function dropCommunityPin(type) {
    const center = map ? map.getCenter() : { lat: userCoords.lat, lng: userCoords.lon };
    const jitter = () => (Math.random() - 0.5) * 0.002;
    const tempId = `pin-${Date.now()}-${Math.round(Math.random() * 999)}`;
    const pin = {
      id: tempId,
      type,
      lat: center.lat + jitter(),
      lon: center.lng + jitter(),
      createdAt: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };
    communityPins.push(pin);
    saveCommunityPins(communityPins);
    renderCommunityMarkers();
    statusLabelEl.textContent = type === "jam" ? copy.pinPromptJam : copy.pinPromptPolice;

    const saved = await api.createMapAlert({ type, lat: pin.lat, lon: pin.lon }).catch(() => null);
    if (saved && saved.id) {
      communityPins = communityPins.map((p) => (p.id === tempId ? saved : p));
      saveCommunityPins(communityPins);
      renderCommunityMarkers();
    }
  }

  // Event Bindings
  document.getElementById("layer-btn-street")?.addEventListener("click", () => setMapLayer("street"));
  document.getElementById("layer-btn-dark")?.addEventListener("click", () => setMapLayer("dark"));
  document.getElementById("map-zoom-in")?.addEventListener("click", () => map?.zoomIn());
  document.getElementById("map-zoom-out")?.addEventListener("click", () => map?.zoomOut());

  document.getElementById("map-locate-me-btn")?.addEventListener("click", () => {
    startGpsWatch();
    map?.setView([userCoords.lat, userCoords.lon], 15, { animate: true });
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          userCoords = {
            lat: pos.coords.latitude,
            lon: pos.coords.longitude,
            label: t("mapMyLocation"),
          };
          userMarker?.setLatLng([userCoords.lat, userCoords.lon]);
          map?.setView([userCoords.lat, userCoords.lon], 15, { animate: true });
        },
        () => {},
        { enableHighAccuracy: true, timeout: 6000 }
      );
    }
  });

  document.getElementById("pin-traffic-jam-btn")?.addEventListener("click", () => dropCommunityPin("jam"));
  document.getElementById("pin-police-checkpost-btn")?.addEventListener("click", () => dropCommunityPin("police"));

  // Vehicle & Road Speedometer Toggles
  document.getElementById("speedo-mode-bike")?.addEventListener("click", () => {
    vehicleMode = "bike";
    document.getElementById("speedo-mode-bike")?.classList.add("active");
    document.getElementById("speedo-mode-car")?.classList.remove("active");
    refreshSpeedometerUi();
  });

  document.getElementById("speedo-mode-car")?.addEventListener("click", () => {
    vehicleMode = "car";
    document.getElementById("speedo-mode-car")?.classList.add("active");
    document.getElementById("speedo-mode-bike")?.classList.remove("active");
    refreshSpeedometerUi();
  });

  document.getElementById("speedo-road-city")?.addEventListener("click", () => {
    roadMode = "city";
    document.getElementById("speedo-road-city")?.classList.add("active");
    document.getElementById("speedo-road-highway")?.classList.remove("active");
    refreshSpeedometerUi();
  });

  document.getElementById("speedo-road-highway")?.addEventListener("click", () => {
    roadMode = "highway";
    document.getElementById("speedo-road-highway")?.classList.add("active");
    document.getElementById("speedo-road-city")?.classList.remove("active");
    refreshSpeedometerUi();
  });

  // Turn-by-turn & Voice Controls
  document.getElementById("tbt-prev-step")?.addEventListener("click", () => renderTurnStep(currentStepIdx - 1, true));
  document.getElementById("tbt-next-step")?.addEventListener("click", () => renderTurnStep(currentStepIdx + 1, true));

  voiceBtn?.addEventListener("click", () => {
    isVoiceMuted = !isVoiceMuted;
    voiceBtn.classList.toggle("active", !isVoiceMuted);
    voiceBtn.innerHTML = icon(isVoiceMuted ? "volumeX" : "volume2", 16);
    voiceBtn.title = isVoiceMuted ? copy.voiceMuted : copy.voiceOn;
    if (isVoiceMuted && typeof window.speechSynthesis !== "undefined") {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
  });

  // Start / Stop Navigation & Demo Drive
  startStopBtn?.addEventListener("click", () => {
    if (isNavigating) stopNavigation();
    else startNavigation();
  });

  demoDriveBtn?.addEventListener("click", startDemoDrive);
  clearRouteBtn?.addEventListener("click", clearAllRoute);

  // Quick Landmark Chips
  mountEl.querySelectorAll("[data-place-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = quickChips[Number(btn.getAttribute("data-place-idx"))];
      if (!p) return;
      suggestionsEl.style.display = "none";
      setDestinationAndRoute({
        lat: p.lat,
        lon: p.lon,
        label: isBn ? p.nameBn : p.nameEn,
      });
    });
  });

  // Bangladesh Location Search & Autocomplete (Nominatim + Gazetteer)
  function renderSuggestions(items) {
    if (!items.length) {
      suggestionsEl.style.display = "none";
      suggestionsEl.innerHTML = "";
      return;
    }
    suggestionsEl.style.display = "flex";
    suggestionsEl.innerHTML = items
      .map(
        (item, idx) => `
      <button type="button" class="gnav-suggestion-item" data-sug-idx="${idx}">
        <span class="gnav-sug-pin">${icon("mapPin", 14)}</span>
        <span class="gnav-sug-text">
          <strong>${escHtml(item.label)}</strong>
          <small>${escHtml(item.subtitle)}</small>
        </span>
      </button>`
      )
      .join("");

    suggestionsEl.querySelectorAll("[data-sug-idx]").forEach((el) => {
      el.addEventListener("click", () => {
        const picked = items[Number(el.getAttribute("data-sug-idx"))];
        if (!picked) return;
        suggestionsEl.style.display = "none";
        setDestinationAndRoute(picked);
      });
    });
  }

  searchInput?.addEventListener("input", () => {
    const q = searchInput.value.trim();
    searchClearBtn.style.display = q ? "inline-grid" : "none";
    if (searchTimerId) clearTimeout(searchTimerId);
    if (!q) {
      suggestionsEl.style.display = "none";
      return;
    }
    searchTimerId = setTimeout(async () => {
      const hits = await searchBangladeshPlaces(q, isBn);
      renderSuggestions(hits);
    }, 220);
  });

  searchClearBtn?.addEventListener("click", () => {
    clearAllRoute();
    searchInput.focus();
  });

  document.getElementById("map-route-form")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const q = searchInput.value.trim();
    if (!q) return;
    suggestionsEl.style.display = "none";
    const hits = await searchBangladeshPlaces(q, isBn);
    if (hits.length) {
      setDestinationAndRoute(hits[0]);
    } else {
      statusLabelEl.textContent = t("noResults");
    }
  });

  refreshSpeedometerUi();
  if (initialDestQuery.trim()) {
    document.getElementById("map-route-form")?.dispatchEvent(new Event("submit"));
  }

  const cleanup = () => {
    if (watchId !== null && navigator.geolocation) {
      navigator.geolocation.clearWatch(watchId);
      watchId = null;
    }
    if (demoIntervalId !== null) {
      clearInterval(demoIntervalId);
      demoIntervalId = null;
    }
    if (searchTimerId !== null) {
      clearTimeout(searchTimerId);
      searchTimerId = null;
    }
    if (typeof window.speechSynthesis !== "undefined") {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore
      }
    }
    if (map) {
      try {
        map.remove();
      } catch {
        // Ignore
      }
      map = null;
    }
  };

  window.addEventListener("hashchange", cleanup, { once: true });
  activeCleanup = cleanup;
}
