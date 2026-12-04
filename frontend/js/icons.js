/** Crisp Lucide-style inline SVG icons & Official Road Sign SVG library. */

const LUCIDE = {
  home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  arrowLeft: '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
  bike: '<circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-3 11.5V14l-3-3 4-3 2 3h2"/>',
  car: '<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>',
  search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>',
  menu: '<line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="18" x2="20" y2="18"/>',
  bookmark: '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
  chevronDown: '<polyline points="6 9 12 15 18 9"/>',
  chevronRight: '<polyline points="9 18 15 12 9 6"/>',
  external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
  alert: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  fileText: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/>',
  signpost: '<path d="M12 3v3"/><path d="M18.5 13h-13L2 9.5 5.5 6h13L22 9.5Z"/><path d="M12 13v8"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/>',
  scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
  x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
  trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
  edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
  mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  navigation: '<polygon points="3 11 22 2 13 21 11 13 3 11"/>',
  maximize: '<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',
  minimize: '<path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>',
  rotateCw: '<path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/>',
  zoomIn: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/>',
  zoomOut: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="8" y1="11" x2="14" y2="11"/>',
  compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  palette: '<circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  shieldCheck: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/>',
  mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/>',
  wifi: '<path d="M12 20h.01"/><path d="M2 8.82a15 15 0 0 1 20 0"/><path d="M5 12.859a10 10 0 0 1 14 0"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/>',
  wifiOff: '<line x1="2" y1="2" x2="22" y2="22"/><path d="M8.5 16.429a5 5 0 0 1 7 0"/><path d="M3.27 6.96A10.744 10.744 0 0 1 12 4c3.3 0 6.32 1.12 8.73 2.96"/><path d="M6.8 11.12a10 10 0 0 1 10.4 0"/><path d="M12 20h.01"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
  fuel: '<line x1="3" y1="22" x2="15" y2="22"/><line x1="4" y1="9" x2="14" y2="9"/><path d="M14 22V4a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v18"/><path d="M14 13h2a2 2 0 0 1 2 2v2a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V9.83a2 2 0 0 0-.59-1.42L18 5"/>',
  hospital: '<path d="M12 6v4"/><path d="M14 14h-4"/><path d="M14 18h-4"/><path d="M14 8h-4"/><path d="M18 12h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2"/><path d="M18 22V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v18"/>',
  newspaper: '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
  image: '<rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
  volume2: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>',
  volumeX: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/>',
  layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
  play: '<polygon points="5 3 19 12 5 21 5 3"/>',
  square: '<rect width="14" height="14" x="5" y="5" rx="2"/>',
  cornerUpRight: '<polyline points="15 14 20 9 15 4"/><path d="M4 20v-7a4 4 0 0 1 4-4h12"/>',
  cornerUpLeft: '<polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>',
  arrowUp: '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
  locate: '<line x1="2" x2="5" y1="12" y2="12"/><line x1="19" x2="22" y1="12" y2="12"/><line x1="12" x2="12" y1="2" y2="5"/><line x1="12" x2="12" y1="19" y2="22"/><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="3"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>',
  moreVertical: '<circle cx="12" cy="5" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="12" cy="19" r="1.5"/>',
  messageCircle: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1Z"/>',
};

export function icon(name, size = 18, filled = false) {
  const paths = LUCIDE[name] || LUCIDE.info;
  const fill = filled ? "currentColor" : "none";
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

export function brandEmblem() {
  return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 2L4 5.5v6c0 5 3.4 9.6 8 10.5 4.6-.9 8-5.5 8-10.5v-6L12 2z"/>
    <path d="M9 15l3-6 3 6"/>
    <path d="M12 11v6"/>
  </svg>`;
}

export function signSvg(svgType) {
  const wrap = (inner) =>
    `<svg width="84" height="84" viewBox="0 0 100 100" aria-hidden="true">${inner}</svg>`;

  switch (svgType) {
    case "stop":
      return wrap(
        `<polygon points="31,8 69,8 92,31 92,69 69,92 31,92 8,69 8,31" fill="#dc2626" stroke="#ffffff" stroke-width="4"/>
         <text x="50" y="57" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="22">STOP</text>`
      );
    case "give_way":
      return wrap(
        `<polygon points="10,16 90,16 50,86" fill="#ffffff" stroke="#dc2626" stroke-width="10" stroke-linejoin="round"/>
         <text x="50" y="40" text-anchor="middle" fill="#0f172a" font-family="Inter,sans-serif" font-weight="700" font-size="10">YIELD</text>`
      );
    case "no_entry":
      return wrap(
        `<circle cx="50" cy="50" r="42" fill="#dc2626"/>
         <rect x="20" y="42" width="60" height="16" rx="3" fill="#ffffff"/>`
      );
    case "speed_40":
    case "speed_30": {
      const num = svgType === "speed_40" ? "40" : "30";
      return wrap(
        `<circle cx="50" cy="50" r="41" fill="#ffffff" stroke="#dc2626" stroke-width="10"/>
         <text x="50" y="61" text-anchor="middle" fill="#0f172a" font-family="Inter,sans-serif" font-weight="800" font-size="32">${num}</text>`
      );
    }
    case "no_overtaking":
      return wrap(
        `<circle cx="50" cy="50" r="41" fill="#ffffff" stroke="#dc2626" stroke-width="9"/>
         <rect x="24" y="42" width="20" height="18" rx="4" fill="#dc2626"/>
         <rect x="56" y="42" width="20" height="18" rx="4" fill="#0f172a"/>
         <line x1="22" y1="22" x2="78" y2="78" stroke="#dc2626" stroke-width="7"/>`
      );
    case "no_parking":
      return wrap(
        `<circle cx="50" cy="50" r="41" fill="#1d4ed8" stroke="#dc2626" stroke-width="10"/>
         <text x="50" y="62" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="38">P</text>
         <line x1="22" y1="22" x2="78" y2="78" stroke="#dc2626" stroke-width="8"/>`
      );
    case "no_uturn":
      return wrap(
        `<circle cx="50" cy="50" r="41" fill="#ffffff" stroke="#dc2626" stroke-width="9"/>
         <path d="M36 68V42a14 14 0 0 1 28 0v18" fill="none" stroke="#0f172a" stroke-width="7" stroke-linecap="round"/>
         <polygon points="56,56 72,56 64,68" fill="#0f172a"/>
         <line x1="22" y1="22" x2="78" y2="78" stroke="#dc2626" stroke-width="7"/>`
      );
    case "no_horn":
      return wrap(
        `<circle cx="50" cy="50" r="41" fill="#ffffff" stroke="#dc2626" stroke-width="9"/>
         <path d="M26 52h18l20-12v24L44 52z" fill="#0f172a"/>
         <line x1="22" y1="22" x2="78" y2="78" stroke="#dc2626" stroke-width="7"/>`
      );
    case "one_way":
      return wrap(
        `<rect x="14" y="10" width="72" height="80" rx="10" fill="#1d4ed8"/>
         <path d="M50 72V28" stroke="#ffffff" stroke-width="9" stroke-linecap="round"/>
         <polyline points="32,44 50,24 68,44" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`
      );
    case "sharp_curve":
      return wrap(
        `<polygon points="50,12 90,84 10,84" fill="#ffffff" stroke="#dc2626" stroke-width="9" stroke-linejoin="round"/>
         <path d="M40 72V54c0-9 18-9 18-18" fill="none" stroke="#0f172a" stroke-width="6" stroke-linecap="round"/>
         <polyline points="50,36 58,30 64,39" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`
      );
    case "pedestrian_ahead":
      return wrap(
        `<polygon points="50,12 90,84 10,84" fill="#ffffff" stroke="#dc2626" stroke-width="9" stroke-linejoin="round"/>
         <circle cx="50" cy="40" r="5" fill="#0f172a"/>
         <path d="M50 46v14l-8 14M50 60l8 14M40 54l10-4 10 4" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round" fill="none"/>`
      );
    case "school_ahead":
      return wrap(
        `<polygon points="50,12 90,84 10,84" fill="#ffffff" stroke="#dc2626" stroke-width="9" stroke-linejoin="round"/>
         <circle cx="42" cy="45" r="4.5" fill="#0f172a"/>
         <circle cx="59" cy="48" r="4" fill="#0f172a"/>
         <path d="M42 50v20M59 53v17M35 58h14M53 60h12" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round"/>`
      );
    case "railway":
      return wrap(
        `<polygon points="50,12 90,84 10,84" fill="#ffffff" stroke="#dc2626" stroke-width="9" stroke-linejoin="round"/>
         <path d="M32 68h36M38 48v24M50 48v24M62 48v24M32 56h36" stroke="#0f172a" stroke-width="4" stroke-linecap="round"/>`
      );
    case "speed_bump":
      return wrap(
        `<polygon points="50,12 90,84 10,84" fill="#ffffff" stroke="#dc2626" stroke-width="9" stroke-linejoin="round"/>
         <path d="M26 70h12c4-14 20-14 24 0h12" fill="#0f172a"/>`
      );
    case "roundabout":
      return wrap(
        `<polygon points="50,12 90,84 10,84" fill="#ffffff" stroke="#dc2626" stroke-width="9" stroke-linejoin="round"/>
         <circle cx="50" cy="58" r="14" fill="none" stroke="#0f172a" stroke-width="5" stroke-dasharray="16 6"/>`
      );
    case "hospital":
      return wrap(
        `<rect x="12" y="12" width="76" height="76" rx="12" fill="#1d4ed8"/>
         <rect x="43" y="25" width="14" height="50" rx="2" fill="#ffffff"/>
         <rect x="25" y="43" width="50" height="14" rx="2" fill="#ffffff"/>`
      );
    case "parking":
      return wrap(
        `<rect x="12" y="12" width="76" height="76" rx="12" fill="#1d4ed8"/>
         <text x="50" y="68" text-anchor="middle" fill="#ffffff" font-family="Inter,sans-serif" font-weight="800" font-size="52">P</text>`
      );
    default:
      return wrap(
        `<circle cx="50" cy="50" r="40" fill="#047857"/>
         <text x="50" y="58" text-anchor="middle" fill="#ffffff" font-weight="700" font-size="24">!</text>`
      );
  }
}
