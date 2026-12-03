/**
 * Runtime Environment Overrides for Netlify / Static Hosting.
 * Uses local /api proxy on localhost and live Render backend when deployed online.
 */
const _isLocalEnv =
  typeof window !== "undefined" &&
  ["localhost", "127.0.0.1", ""].includes(window.location.hostname);

window.PATHSATHI_API_BASE = _isLocalEnv
  ? "/api"
  : "https://no-mamla.onrender.com/api";
