/** Camera Capture & Interactive Drag/Zoom/Rotate Photo Cropper Popup Modal. */

import { t } from "../i18n.js";
import { icon } from "../icons.js";

export function openCameraModal(onCaptured, onFallbackFile) {
  const root = document.getElementById("vehicle-modal-root");
  if (!root) return;

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    if (typeof onFallbackFile === "function") onFallbackFile();
    return;
  }

  let stream = null;

  function stopStream() {
    if (stream) {
      stream.getTracks().forEach((tr) => tr.stop());
      stream = null;
    }
  }

  function close() {
    stopStream();
    root.innerHTML = "";
  }

  root.innerHTML = `
    <div class="modal-backdrop" id="camera-modal-backdrop" role="dialog" aria-modal="true" aria-label="${t("profileTakePhotoBtn")}">
      <div class="modal-panel" style="max-width:460px;">
        <div style="padding:1rem 1.2rem;border-bottom:1px solid var(--border-color);display:flex;align-items:center;justify-content:space-between;">
          <strong>${icon("camera", 16)} ${t("profileTakePhotoBtn")}</strong>
          <button type="button" class="icon-btn" id="close-camera-modal" aria-label="${t("close")}">${icon("x", 18)}</button>
        </div>
        <div class="modal-body" style="display:flex;flex-direction:column;align-items:center;gap:0.9rem;">
          <div class="camera-preview-box">
            <video id="camera-video-el" autoplay playsinline muted style="width:100%;height:100%;object-fit:cover;transform:scaleX(-1);"></video>
            <div id="camera-status-overlay" class="camera-status-overlay">${t("cameraStarting")}</div>
          </div>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:0.55rem;width:100%;">
            <button type="button" class="btn btn-primary" id="capture-snap-btn" disabled>
              ${icon("camera", 16)} ${t("cameraCaptureBtn")}
            </button>
            <button type="button" class="btn btn-secondary" id="camera-fallback-btn">
              ${t("profileSelectPhotoBtn")}
            </button>
          </div>
        </div>
      </div>
    </div>
  `;

  const videoEl = document.getElementById("camera-video-el");
  const statusEl = document.getElementById("camera-status-overlay");
  const snapBtn = document.getElementById("capture-snap-btn");

  document.getElementById("close-camera-modal")?.addEventListener("click", close);
  document.getElementById("camera-modal-backdrop")?.addEventListener("click", (e) => {
    if (e.target.id === "camera-modal-backdrop") close();
  });
  document.getElementById("camera-fallback-btn")?.addEventListener("click", () => {
    close();
    if (typeof onFallbackFile === "function") onFallbackFile();
  });

  navigator.mediaDevices
    .getUserMedia({ video: { facingMode: "user", width: { ideal: 720 }, height: { ideal: 720 } }, audio: false })
    .then((mediaStream) => {
      if (!document.getElementById("camera-video-el")) {
        mediaStream.getTracks().forEach((tr) => tr.stop());
        return;
      }
      stream = mediaStream;
      videoEl.srcObject = stream;
      videoEl.onloadedmetadata = () => {
        statusEl.style.display = "none";
        snapBtn.disabled = false;
      };
    })
    .catch(() => {
      if (statusEl) {
        statusEl.textContent = t("cameraUnavailable");
      }
    });

  snapBtn?.addEventListener("click", () => {
    if (!videoEl.videoWidth) return;
    const c = document.createElement("canvas");
    c.width = videoEl.videoWidth;
    c.height = videoEl.videoHeight;
    const ctx = c.getContext("2d");
    // Mirror horizontally to match front-facing preview
    ctx.translate(c.width, 0);
    ctx.scale(-1, 1);
    ctx.drawImage(videoEl, 0, 0, c.width, c.height);
    const dataUrl = c.toDataURL("image/jpeg", 0.92);
    close();
    onCaptured(dataUrl);
  });
}

export function openPhotoCropModal(imageSrc, onCropped) {
  const root = document.getElementById("vehicle-modal-root");
  if (!root || !imageSrc) return;

  const SIZE = 260;
  let zoom = 1;
  let offsetX = 0;
  let offsetY = 0;
  let rotationDeg = 0;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;

  const img = new Image();

  function close() {
    root.innerHTML = "";
  }

  root.innerHTML = `
    <div class="modal-backdrop" id="crop-modal-backdrop" role="dialog" aria-modal="true" aria-label="${t("cropModalTitle")}">
      <div class="modal-panel" style="max-width:440px;">
        <div style="padding:1rem 1.2rem;border-bottom:1px solid var(--border-color);display:flex;align-items:center;justify-content:space-between;">
          <strong>${t("cropModalTitle")}</strong>
          <button type="button" class="icon-btn" id="close-crop-modal" aria-label="${t("close")}">${icon("x", 18)}</button>
        </div>
        <div class="modal-body" style="display:flex;flex-direction:column;align-items:center;gap:0.9rem;">
          <p style="margin:0;font-size:0.82rem;text-align:center;">${t("cropInstructions")}</p>

          <div class="crop-stage">
            <canvas id="crop-preview-canvas" width="${SIZE}" height="${SIZE}"></canvas>
            <div class="crop-circle-guide" aria-hidden="true"></div>
          </div>

          <div class="crop-controls-row">
            <span style="font-size:0.78rem;font-weight:700;color:var(--text-secondary);">${t("cropZoomLabel")}</span>
            <input type="range" id="crop-zoom-slider" min="1" max="3" step="0.05" value="1" style="flex:1;accent-color:var(--brand-primary);" />
            <button type="button" class="btn btn-secondary btn-sm" id="crop-rotate-btn" title="${t("cropRotateBtn")}">
              ${icon("rotateCw", 14)} 90°
            </button>
            <button type="button" class="btn btn-secondary btn-sm" id="crop-reset-btn">
              ${t("resetView")}
            </button>
          </div>

          <div style="display:flex;justify-content:flex-end;gap:0.5rem;width:100%;padding-top:0.5rem;border-top:1px solid var(--border-color);">
            <button type="button" class="btn btn-secondary" id="crop-cancel-btn">${t("cancelEditBtn")}</button>
            <button type="button" class="btn btn-primary" id="crop-save-btn">${icon("check", 16)} ${t("cropSaveBtn")}</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const canvas = document.getElementById("crop-preview-canvas");
  const ctx = canvas.getContext("2d");
  const zoomSlider = document.getElementById("crop-zoom-slider");

  function drawToCanvas(targetCtx, outSize) {
    if (!img.naturalWidth || !img.naturalHeight) return;
    targetCtx.clearRect(0, 0, outSize, outSize);
    targetCtx.fillStyle = "#0f172a";
    targetCtx.fillRect(0, 0, outSize, outSize);

    const swapped = rotationDeg % 180 !== 0;
    const iw = swapped ? img.naturalHeight : img.naturalWidth;
    const ih = swapped ? img.naturalWidth : img.naturalHeight;
    const baseScale = Math.max(outSize / iw, outSize / ih);
    const ratio = outSize / SIZE;
    const scale = baseScale * zoom;

    targetCtx.save();
    targetCtx.translate(outSize / 2 + offsetX * ratio, outSize / 2 + offsetY * ratio);
    targetCtx.rotate((rotationDeg * Math.PI) / 180);
    targetCtx.scale(scale, scale);
    targetCtx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
    targetCtx.restore();
  }

  function render() {
    drawToCanvas(ctx, SIZE);
  }

  img.onload = render;
  img.src = imageSrc;

  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    offsetX += e.clientX - lastX;
    offsetY += e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    render();
  });

  canvas.addEventListener("pointerup", () => {
    dragging = false;
  });

  canvas.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      zoom = Math.max(1, Math.min(3, zoom - e.deltaY * 0.0015));
      zoomSlider.value = zoom.toFixed(2);
      render();
    },
    { passive: false }
  );

  zoomSlider.addEventListener("input", () => {
    zoom = parseFloat(zoomSlider.value);
    render();
  });

  document.getElementById("crop-rotate-btn")?.addEventListener("click", () => {
    rotationDeg = (rotationDeg + 90) % 360;
    render();
  });

  document.getElementById("crop-reset-btn")?.addEventListener("click", () => {
    zoom = 1;
    offsetX = 0;
    offsetY = 0;
    rotationDeg = 0;
    zoomSlider.value = "1";
    render();
  });

  document.getElementById("close-crop-modal")?.addEventListener("click", close);
  document.getElementById("crop-cancel-btn")?.addEventListener("click", close);
  document.getElementById("crop-modal-backdrop")?.addEventListener("click", (e) => {
    if (e.target.id === "crop-modal-backdrop") close();
  });

  document.getElementById("crop-save-btn")?.addEventListener("click", () => {
    const outCanvas = document.createElement("canvas");
    outCanvas.width = 240;
    outCanvas.height = 240;
    const outCtx = outCanvas.getContext("2d");
    drawToCanvas(outCtx, 240);
    const resultDataUrl = outCanvas.toDataURL("image/jpeg", 0.88);
    close();
    onCropped(resultDataUrl);
  });
}
