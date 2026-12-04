/** SPA Hash Router for PathSathi BD. */

import { renderAbout } from "./pages/about.js";
import { renderBookmarks } from "./pages/bookmarks.js";
import { renderDocTracker } from "./pages/docTracker.js";
import { renderDocumentsGuide } from "./pages/documentsGuide.js";
import { renderEmergency } from "./pages/emergency.js";
import { renderGarage } from "./pages/garage.js";
import { renderHome } from "./pages/home.js";
import { renderLawsHub } from "./pages/lawsHub.js";
import { renderLawsSection } from "./pages/lawsView.js";
import { renderLicenseGuide } from "./pages/licenseGuide.js";
import { renderMaintenance } from "./pages/maintenance.js";
import { renderMapPage } from "./pages/mapPage.js";
import { renderPenalties } from "./pages/penalties.js";
import { renderProfile } from "./pages/profile.js";
import { renderRoadside } from "./pages/roadside.js";
import { renderSigns } from "./pages/signs.js";
import { renderUniChat } from "./pages/unichat.js";
import { renderUpdates } from "./pages/updates.js";

export const ROUTES = {
  home: renderHome,
  laws: renderLawsHub,
  garage: renderGarage,
  unichat: renderUniChat,
  maintenance: renderMaintenance,
  "doc-tracker": renderDocTracker,
  updates: renderUpdates,
  roadside: renderRoadside,
  profile: renderProfile,
  map: renderMapPage,
  motorcycle: (c) => renderLawsSection(c, "motorcycle"),
  car: (c) => renderLawsSection(c, "car"),
  rules: (c) => renderLawsSection(c, "common", { showTrafficLights: true }),
  signs: renderSigns,
  license: renderLicenseGuide,
  documents: renderDocumentsGuide,
  penalties: renderPenalties,
  emergency: renderEmergency,
  bookmarks: renderBookmarks,
  about: renderAbout,
};

export function getRouteName() {
  const hash = (window.location.hash || "#home").replace(/^#\/?/, "").split("?")[0].trim();
  return ROUTES[hash] ? hash : "home";
}
