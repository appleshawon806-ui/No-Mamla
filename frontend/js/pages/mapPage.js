/** Dedicated Live Map Page (#map). */

import { renderLiveMap } from "../components/liveMap.js";

export async function renderMapPage(container) {
  container.innerHTML = `<div class="page-enter gnav-page-mount" id="dedicated-map-mount"></div>`;
  renderLiveMap(document.getElementById("dedicated-map-mount"));
}
