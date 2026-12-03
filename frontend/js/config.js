/** Runtime configuration for PathSathi BD Frontend. */

const isLocalHost =
  typeof window !== "undefined" &&
  ["localhost", "127.0.0.1", ""].includes(window.location.hostname);

const metaApiBase =
  typeof document !== "undefined"
    ? document.querySelector('meta[name="api-base"]')?.getAttribute("content")?.trim() || ""
    : "";

const storedApiBase = (() => {
  try {
    return typeof localStorage !== "undefined" ? localStorage.getItem("pathsathi_api_base") || "" : "";
  } catch {
    return "";
  }
})();

const resolvedApiBase = (
  (typeof window !== "undefined" && window.PATHSATHI_API_BASE) ||
  metaApiBase ||
  storedApiBase ||
  "/api"
).replace(/\/+$/, "");

export const APP_CONFIG = {
  appName: "নো মামলা (No Mamla)",
  taglineEn: "Your Journey, Your Safety, Your Companion.",
  taglineBn: "আপনার যাত্রা, আপনার নিরাপত্তা, আপনার পথসাথী।",
  apiBase: resolvedApiBase,
  fallbackApiBase: isLocalHost ? "http://127.0.0.1:8000/api" : null,
  defaultVerifiedDate: "2026-12-01",
  map: {
    defaultCenter: [23.8103, 90.4125], // Dhaka, Bangladesh
    defaultZoom: 12,
    tileUrl: window.PATHSATHI_TILE_URL || "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    geocoderUrl: window.PATHSATHI_GEOCODER_URL || "https://nominatim.openstreetmap.org/search",
    routingUrl: window.PATHSATHI_ROUTING_URL || "https://router.project-osrm.org/route/v1/driving",
    overpassUrl: window.PATHSATHI_OVERPASS_URL || "https://overpass-api.de/api/interpreter",
  },
  supabase: {
    url: window.VITE_SUPABASE_URL || "https://cjburztjmykvbqrmfcbu.supabase.co",
    anonKey: window.VITE_SUPABASE_ANON_KEY || "sb_publishable_xC-d3MehAvFJ8iJS_Ey7Ig_XjXHeh57",
  },
};
