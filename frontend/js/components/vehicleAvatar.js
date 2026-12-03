/** Interactive 3D Vehicle Avatar (Three.js + OrbitControls with Canvas 3D Fallback). */

import { state } from "../state.js";

function buildThreeMotorcycle(THREE, colorHex) {
  const group = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    metalness: 0.55,
    roughness: 0.25,
  });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.3, roughness: 0.65 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.18 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85 });
  const glowHead = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  const glowTail = new THREE.MeshBasicMaterial({ color: 0xef4444 });

  const makeWheel = (x) => {
    const wg = new THREE.Group();
    const tire = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.11, 14, 28), tireMat);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.12, 20), chromeMat);
    rim.rotation.x = Math.PI / 2;
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.18, 14), darkMat);
    hub.rotation.x = Math.PI / 2;
    wg.add(tire, rim, hub);
    wg.position.set(x, 0.53, 0);
    return wg;
  };

  group.add(makeWheel(-0.92), makeWheel(0.92));

  // Engine & frame core
  const engine = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.45, 0.34), darkMat);
  engine.position.set(0.02, 0.66, 0);
  group.add(engine);

  const swingarm = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.09, 0.26), chromeMat);
  swingarm.position.set(-0.5, 0.56, 0);
  swingarm.rotation.z = -0.1;
  group.add(swingarm);

  // Fuel tank & fairing (colored)
  const tank = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.32, 0.38), bodyMat);
  tank.position.set(0.22, 1.06, 0);
  tank.rotation.z = -0.18;
  tank.userData.isPaint = true;
  group.add(tank);

  const cowl = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.34, 0.36), bodyMat);
  cowl.position.set(0.66, 1.04, 0);
  cowl.rotation.z = -0.45;
  cowl.userData.isPaint = true;
  group.add(cowl);

  const frontFender = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.08, 0.22), bodyMat);
  frontFender.position.set(0.88, 0.94, 0);
  frontFender.rotation.z = -0.25;
  frontFender.userData.isPaint = true;
  group.add(frontFender);

  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.14, 0.32), bodyMat);
  tail.position.set(-0.58, 1.08, 0);
  tail.rotation.z = 0.22;
  tail.userData.isPaint = true;
  group.add(tail);

  // Seat
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.12, 0.32), darkMat);
  seat.position.set(-0.26, 0.98, 0);
  seat.rotation.z = 0.08;
  group.add(seat);

  // Front forks & handlebars
  [-0.14, 0.14].forEach((z) => {
    const fork = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.84, 12), chromeMat);
    fork.position.set(0.72, 0.92, z);
    fork.rotation.z = 0.42;
    group.add(fork);
  });

  const handlebar = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.72, 12), darkMat);
  handlebar.rotation.x = Math.PI / 2;
  handlebar.position.set(0.55, 1.28, 0);
  group.add(handlebar);

  // Exhaust
  const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.82, 12), chromeMat);
  exhaust.rotation.z = Math.PI / 2 - 0.14;
  exhaust.position.set(-0.46, 0.54, 0.22);
  group.add(exhaust);

  // Lights
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 0.22), glowHead);
  head.position.set(0.86, 1.08, 0);
  const tailLight = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, 0.18), glowTail);
  tailLight.position.set(-0.88, 1.15, 0);
  group.add(head, tailLight);

  return { group, bodyMat };
}

function buildThreeCar(THREE, colorHex) {
  const group = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    metalness: 0.6,
    roughness: 0.22,
  });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.85, roughness: 0.1 });
  const tireMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.85 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 });
  const headMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  const tailMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });

  // Lower body
  const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.45, 0.48, 1.12), bodyMat);
  chassis.position.set(0, 0.52, 0);
  chassis.userData.isPaint = true;
  group.add(chassis);

  // Cabin
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.42, 0.96), glassMat);
  cabin.position.set(-0.08, 0.94, 0);
  group.add(cabin);

  const roof = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.07, 0.94), bodyMat);
  roof.position.set(-0.1, 1.16, 0);
  roof.userData.isPaint = true;
  group.add(roof);

  // Wheels
  [
    [-0.76, 0.58],
    [0.76, 0.58],
    [-0.76, -0.58],
    [0.76, -0.58],
  ].forEach(([x, z]) => {
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.18, 22), tireMat);
    tire.rotation.x = Math.PI / 2;
    tire.position.set(x, 0.27, z);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.2, 16), rimMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.set(x, 0.27, z);
    group.add(tire, rim);
  });

  // Lights
  [-0.38, 0.38].forEach((z) => {
    const hl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.11, 0.22), headMat);
    hl.position.set(1.23, 0.56, z);
    const tl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.11, 0.22), tailMat);
    tl.position.set(-1.23, 0.58, z);
    group.add(hl, tl);
  });

  return { group, bodyMat };
}

function mountCanvasFallback(stageEl, kind, initialColor, controlsApi) {
  const canvas = document.createElement("canvas");
  stageEl.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  let yaw = 0.55;
  let pitch = 0.28;
  let zoom = 1;
  let autoRotate = true;
  let color = initialColor || "#047857";
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let rafId = 0;
  let disposed = false;

  const resize = () => {
    const rect = stageEl.getBoundingClientRect();
    canvas.width = Math.max(120, Math.floor((rect.width || 160) * (window.devicePixelRatio || 1)));
    canvas.height = Math.max(96, Math.floor((rect.height || 112) * (window.devicePixelRatio || 1)));
  };
  resize();

  const project = (x, y, z, w, h) => {
    const cy = Math.cos(yaw), sy = Math.sin(yaw);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const x1 = x * cy - z * sy;
    const z1 = x * sy + z * cy;
    const y2 = y * cp - z1 * sp;
    const z2 = y * sp + z1 * cp;
    const scale = (Math.min(w, h) * 0.95 * zoom) / (3.4 + z2 * 0.35);
    return [w / 2 + x1 * scale, h / 2 - y2 * scale + h * 0.08, z2];
  };

  const drawBox = (cx, cy, cz, sx, sy, sz, fill, w, h) => {
    const hx = sx / 2, hy = sy / 2, hz = sz / 2;
    const pts = [
      [-hx, -hy, -hz], [hx, -hy, -hz], [hx, hy, -hz], [-hx, hy, -hz],
      [-hx, -hy, hz], [hx, -hy, hz], [hx, hy, hz], [-hx, hy, hz],
    ].map(([vx, vy, vz]) => project(cx + vx, cy + vy, cz + vz, w, h));

    const faces = [
      [0, 1, 2, 3], [4, 5, 6, 7], [0, 1, 5, 4],
      [2, 3, 7, 6], [0, 3, 7, 4], [1, 2, 6, 5],
    ];
    faces.sort((a, b) => {
      const za = a.reduce((s, i) => s + pts[i][2], 0);
      const zb = b.reduce((s, i) => s + pts[i][2], 0);
      return zb - za;
    });
    ctx.fillStyle = fill;
    ctx.strokeStyle = "rgba(15,23,42,0.35)";
    ctx.lineWidth = 1.2;
    faces.forEach((f) => {
      ctx.beginPath();
      f.forEach((idx, k) => (k === 0 ? ctx.moveTo(pts[idx][0], pts[idx][1]) : ctx.lineTo(pts[idx][0], pts[idx][1])));
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });
  };

  const render = () => {
    if (disposed) return;
    if (autoRotate && !dragging) yaw += 0.01;
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Ground ellipse
    const isDark = state.theme === "dark" || document.documentElement.getAttribute("data-theme") === "dark";
    ctx.save();
    ctx.fillStyle = isDark ? "rgba(16,185,129,0.12)" : "rgba(4,120,87,0.1)";
    ctx.beginPath();
    ctx.ellipse(w / 2, h * 0.72, w * 0.28 * zoom, h * 0.09 * zoom, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (kind === "car") {
      drawBox(-0.72, -0.25, 0.52, 0.38, 0.38, 0.16, "#111827", w, h);
      drawBox(0.72, -0.25, 0.52, 0.38, 0.38, 0.16, "#111827", w, h);
      drawBox(-0.72, -0.25, -0.52, 0.38, 0.38, 0.16, "#111827", w, h);
      drawBox(0.72, -0.25, -0.52, 0.38, 0.38, 0.16, "#111827", w, h);
      drawBox(0, 0.02, 0, 2.2, 0.42, 1.02, color, w, h);
      drawBox(-0.08, 0.42, 0, 1.15, 0.36, 0.86, "#1e293b", w, h);
      drawBox(-0.1, 0.62, 0, 0.98, 0.06, 0.84, color, w, h);
    } else {
      drawBox(-0.82, -0.2, 0, 0.55, 0.55, 0.18, "#111827", w, h);
      drawBox(0.82, -0.2, 0, 0.55, 0.55, 0.18, "#111827", w, h);
      drawBox(0.02, 0.04, 0, 0.64, 0.42, 0.34, "#334155", w, h);
      drawBox(-0.36, 0.34, 0, 0.65, 0.14, 0.3, "#1e293b", w, h);
      drawBox(0.24, 0.42, 0, 0.68, 0.3, 0.38, color, w, h);
      drawBox(0.64, 0.4, 0, 0.34, 0.32, 0.34, color, w, h);
      drawBox(0.55, 0.64, 0, 0.1, 0.08, 0.68, "#94a3b8", w, h);
    }
    rafId = requestAnimationFrame(render);
  };
  render();

  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    yaw += (e.clientX - lastX) * 0.012;
    pitch = Math.max(-0.2, Math.min(1.1, pitch + (e.clientY - lastY) * 0.008));
    lastX = e.clientX;
    lastY = e.clientY;
  });
  canvas.addEventListener("pointerup", () => { dragging = false; });
  canvas.addEventListener("wheel", (e) => {
    e.preventDefault();
    zoom = Math.max(0.65, Math.min(1.6, zoom - e.deltaY * 0.001));
  }, { passive: false });

  controlsApi.setColor = (hex) => { color = hex; };
  controlsApi.setAutoRotate = (v) => { autoRotate = v; };
  controlsApi.reset = () => { yaw = 0.55; pitch = 0.28; zoom = 1; };
  controlsApi.dispose = () => {
    disposed = true;
    cancelAnimationFrame(rafId);
  };
}

export async function mountVehicleAvatar(stageEl, vehicle) {
  if (!stageEl) return { dispose() {} };
  stageEl.querySelectorAll("canvas").forEach((c) => c.remove());

  const kind = vehicle?.vehicleKind === "car" ? "car" : "motorcycle";
  const initialColor = vehicle?.color || "#047857";
  const controlsApi = {
    setColor() {},
    setAutoRotate() {},
    reset() {},
    dispose() {},
  };

  try {
    const [THREE, { OrbitControls }] = await Promise.all([
      import("three"),
      import("three/addons/controls/OrbitControls.js"),
    ]);
    if (!stageEl.isConnected) return controlsApi;

    const width = Math.max(120, stageEl.clientWidth || 160);
    const height = Math.max(96, stageEl.clientHeight || 112);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(2.35, 1.55, 2.55);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    stageEl.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    const key = new THREE.DirectionalLight(0xffffff, 1.35);
    key.position.set(4, 6, 4);
    const rim = new THREE.DirectionalLight(0x10b981, 0.55);
    rim.position.set(-4, 2, -3);
    scene.add(ambient, key, rim);

    // Subtle ground ring
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.15, 1.35, 48),
      new THREE.MeshBasicMaterial({ color: 0x10b981, transparent: true, opacity: 0.24, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.02;
    scene.add(ring);

    const built = kind === "car"
      ? buildThreeCar(THREE, initialColor)
      : buildThreeMotorcycle(THREE, initialColor);
    scene.add(built.group);

    const orbit = new OrbitControls(camera, renderer.domElement);
    orbit.enableDamping = true;
    orbit.enablePan = false;
    orbit.minDistance = 2.0;
    orbit.maxDistance = 5.2;
    orbit.maxPolarAngle = Math.PI / 2 - 0.04;
    orbit.target.set(0, 0.72, 0);
    orbit.autoRotate = true;
    orbit.autoRotateSpeed = 1.8;

    let rafId = 0;
    let disposed = false;
    const animate = () => {
      if (disposed) return;
      orbit.update();
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    const ro = new ResizeObserver(() => {
      if (disposed || !stageEl.isConnected) return;
      const w = Math.max(120, stageEl.clientWidth);
      const h = Math.max(96, stageEl.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(stageEl);

    controlsApi.setColor = (hex) => {
      built.bodyMat.color.set(hex);
    };
    controlsApi.setAutoRotate = (v) => {
      orbit.autoRotate = v;
    };
    controlsApi.reset = () => {
      camera.position.set(2.5, 1.75, 2.7);
      orbit.target.set(0, 0.72, 0);
      orbit.update();
    };
    controlsApi.dispose = () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      orbit.dispose();
      renderer.dispose();
    };
    return controlsApi;
  } catch {
    mountCanvasFallback(stageEl, kind, initialColor, controlsApi);
    return controlsApi;
  }
}
