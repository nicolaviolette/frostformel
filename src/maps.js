// ===== Karte: Polarforschungsstation „Nordlicht“ =====
// Eigene, verwinkelte Station: 14 Räume, Eistunnel, mehrere Rundwege und Sackgassen, Rutschtunnel für Schummel-Pinguine.
const CELL = 10;
const RM = (id, name, x, y, w, h, f, extra = {}) => ({ id, name, x, y, w, h, f, ...extra });
const FLOORS = {
  ST: {
    name: 'Station Nordlicht', short: 'Station', w: 3600, h: 2450, bg: '#dfeaf2', ground: '#e9f2f8',
    rooms: [
      RM('gewaechs', 'Gewächshaus', 200, 200, 600, 450, 'green'),
      RM('kranken', 'Krankenstation', 1000, 520, 350, 340, 'tiles'),
      RM('kantine', 'Kantine', 1450, 150, 800, 650, 'wood'),
      RM('wetter', 'Wetterlabor', 2550, 200, 500, 450, 'metal'),
      RM('heiz', 'Heizzentrale', 100, 950, 500, 530, 'grate'),
      RM('bohr', 'Eisbohrturm', 850, 1050, 400, 400, 'grate'),
      RM('kommando', 'Kommandozentrale', 1650, 1000, 400, 350, 'carpet'),
      RM('wasser', 'Schmelzwasser-Anlage', 2400, 950, 350, 300, 'metal'),
      RM('obs', 'Polarlicht-Observatorium', 3000, 900, 500, 560, 'carpet'),
      RM('garage', 'Schneemobil-Garage', 100, 1750, 550, 550, 'concrete'),
      RM('gen', 'Generatorraum', 850, 1700, 350, 400, 'grate'),
      RM('lager', 'Lager', 1400, 1680, 600, 620, 'wood'),
      RM('kojen', 'Schlafkojen', 2200, 1700, 450, 500, 'wood'),
      RM('funk', 'Funkraum', 2850, 1800, 450, 450, 'metal'),
      // Eistunnel
      RM('t1', 'Eistunnel', 840, 360, 570, 120, 'ice'), RM('t2', 'Eistunnel', 2290, 330, 220, 120, 'ice'),
      RM('t3', 'Eistunnel', 1790, 840, 120, 120, 'ice'), RM('t4', 'Hauptgang', 350, 1520, 2800, 120, 'ice'),
      RM('t5', 'Eistunnel', 1800, 1390, 110, 130, 'ice'), RM('t6', 'Eistunnel', 2520, 1290, 110, 230, 'ice'),
      RM('t7', 'Eistunnel', 380, 1640, 120, 110, 'ice'), RM('t9', 'Eistunnel', 2900, 1640, 120, 160, 'ice'),
      RM('t10', 'Eistunnel', 350, 690, 120, 220, 'ice'), RM('t11', 'Eistunnel', 2650, 690, 110, 220, 'ice'),
      RM('t12', 'Eistunnel', 2960, 690, 120, 170, 'ice'), RM('t13', 'Eistunnel', 1060, 900, 110, 110, 'ice'),
      RM('t14', 'Eistunnel', 2090, 1100, 270, 110, 'ice'), RM('t15', 'Eistunnel', 2040, 1900, 120, 110, 'ice'),
      RM('t16', 'Eistunnel', 2690, 1950, 120, 110, 'ice'),
    ],
    doors: [
      { x: 800, y: 380, w: 40, h: 80 }, { x: 1410, y: 380, w: 40, h: 80 }, { x: 1140, y: 480, w: 80, h: 40 },
      { x: 2250, y: 350, w: 40, h: 80 }, { x: 2510, y: 350, w: 40, h: 80 },
      { x: 1810, y: 800, w: 80, h: 40 }, { x: 1810, y: 960, w: 80, h: 40 },
      { x: 400, y: 1480, w: 80, h: 40 }, { x: 1010, y: 1450, w: 80, h: 70 }, { x: 1810, y: 1350, w: 80, h: 40 },
      { x: 2530, y: 1250, w: 80, h: 40 }, { x: 3050, y: 1460, w: 90, h: 60 },
      { x: 980, y: 1640, w: 80, h: 60 }, { x: 1650, y: 1640, w: 110, h: 40 }, { x: 2380, y: 1640, w: 90, h: 60 },
      { x: 360, y: 650, w: 100, h: 40 }, { x: 360, y: 910, w: 100, h: 40 },
      { x: 2655, y: 650, w: 90, h: 40 }, { x: 2655, y: 910, w: 90, h: 40 },
      { x: 2965, y: 650, w: 75, h: 40 }, { x: 3005, y: 860, w: 70, h: 40 },
      { x: 1070, y: 860, w: 90, h: 40 }, { x: 1070, y: 1010, w: 90, h: 40 },
      { x: 2050, y: 1110, w: 40, h: 90 }, { x: 2360, y: 1110, w: 40, h: 90 },
      { x: 2000, y: 1910, w: 40, h: 90 }, { x: 2160, y: 1910, w: 40, h: 90 },
      { x: 2650, y: 1960, w: 40, h: 90 }, { x: 2810, y: 1960, w: 40, h: 90 },
    ],
    decor: [
      // Kantine
      { t: 'bell', x: 1800, y: 430, w: 100, h: 80, block: true },
      ...[[1560, 260], [2060, 260], [1560, 600], [2060, 600]].map(([x, y]) => ({ t: 'table', x, y, w: 90, h: 90, block: true, round: true })),
      { t: 'counter', x: 1500, y: 170, w: 200, h: 44, block: true, txt: 'Fischbuffet' },
      { t: 'plant', x: 2190, y: 170, w: 40, h: 40, block: true },
      // Gewächshaus
      ...[0, 1, 2].map(i => ({ t: 'plantbed', x: 250 + i * 170, y: 300, w: 120, h: 260, block: true })),
      { t: 'tank', x: 720, y: 220, w: 60, h: 60, block: true },
      // Krankenstation
      { t: 'bed', x: 1020, y: 560, w: 110, h: 60, block: true }, { t: 'bed', x: 1020, y: 680, w: 110, h: 60, block: true },
      { t: 'medscan', x: 1230, y: 660, w: 90, h: 120, block: true },
      // Wetterlabor
      { t: 'desk', x: 2580, y: 450, w: 110, h: 50, block: true }, { t: 'desk', x: 2730, y: 450, w: 110, h: 50, block: true },
      { t: 'globe', x: 2900, y: 400, w: 90, h: 90, block: true }, { t: 'console', x: 2580, y: 220, w: 160, h: 40, block: true },
      // Heizzentrale
      { t: 'boiler', x: 260, y: 1100, w: 180, h: 180, block: true, hot: true },
      { t: 'pipe', x: 120, y: 1350, w: 300, h: 26, block: true },
      // Eisbohrturm
      { t: 'drill', x: 960, y: 1160, w: 180, h: 180, block: true },
      { t: 'rack', x: 870, y: 1070, w: 40, h: 120, block: true },
      // Kommandozentrale
      { t: 'maptable', x: 1760, y: 1110, w: 180, h: 120, block: true },
      { t: 'console', x: 1670, y: 1020, w: 120, h: 34, block: true },
      // Schmelzwasser
      { t: 'tank', x: 2430, y: 980, w: 90, h: 90, block: true }, { t: 'tank', x: 2560, y: 980, w: 90, h: 90, block: true },
      { t: 'pipe', x: 2430, y: 1140, w: 200, h: 22, block: true },
      // Observatorium
      { t: 'telescope', x: 3170, y: 1080, w: 160, h: 160, block: true },
      { t: 'desk', x: 3030, y: 1350, w: 110, h: 50, block: true },
      // Garage
      { t: 'snowmobile', x: 170, y: 1830, w: 150, h: 80, block: true }, { t: 'snowmobile', x: 170, y: 2060, w: 150, h: 80, block: true },
      ...[[480, 2180], [540, 2180], [480, 2240]].map(([x, y]) => ({ t: 'barrel', x, y, w: 46, h: 46, block: true })),
      // Generatorraum
      { t: 'generator', x: 900, y: 1820, w: 150, h: 120, block: true },
      { t: 'fusebox', x: 1170, y: 1860, w: 26, h: 60 },
      // Lager
      ...[[1440, 1800], [1520, 1800], [1440, 1880], [1700, 2100], [1780, 2100], [1700, 2180], [1880, 1760]].map(([x, y]) => ({ t: 'crate', x, y, w: 70, h: 70, block: true })),
      { t: 'shelf', x: 1580, y: 2240, w: 260, h: 34, block: true, horiz: true },
      // Schlafkojen
      ...[0, 1, 2].map(i => ({ t: 'bunk', x: 2230 + i * 140, y: 1740, w: 100, h: 160, block: true })),
      { t: 'table', x: 2370, y: 2030, w: 90, h: 70, block: true },
      // Funkraum
      { t: 'radio', x: 2880, y: 1830, w: 200, h: 50, block: true }, { t: 'radio', x: 3160, y: 1950, w: 50, h: 180, block: true },
      { t: 'console', x: 2900, y: 2160, w: 160, h: 40, block: true },
      // Außen: Antenne, Fußspuren
      { t: 'antenna', x: 3380, y: 1700, w: 60, h: 60 }, { t: 'footprints', x: 700, y: 2330, w: 400, h: 60 },
    ],
    vents: [
      { id: 'v_heiz', x: 150, y: 1420 }, { id: 'v_garage', x: 600, y: 2250 }, { id: 'v_gen', x: 890, y: 2060 },
      { id: 'v_kranken', x: 1300, y: 820 }, { id: 'v_kommando', x: 1700, y: 1310 }, { id: 'v_bohr', x: 1210, y: 1090 },
      { id: 'v_wetter', x: 3000, y: 240 }, { id: 'v_obs', x: 3460, y: 1420 }, { id: 'v_wasser', x: 2700, y: 1210 },
      { id: 'v_kantine', x: 1490, y: 760 }, { id: 'v_kojen', x: 2610, y: 2160 }, { id: 'v_funk', x: 3260, y: 2210 },
      { id: 'v_gewaechs', x: 240, y: 610 }, { id: 'v_lager', x: 1960, y: 2260 },
    ],
  },
};
const VENT_NETS = [
  ['v_heiz', 'v_garage', 'v_gen'], ['v_kranken', 'v_kommando', 'v_bohr'], ['v_wetter', 'v_obs', 'v_wasser'],
  ['v_kantine', 'v_kojen', 'v_funk'], ['v_gewaechs', 'v_lager'],
];
const VENTS = {};
for (const [fk, F] of Object.entries(FLOORS)) for (const v of F.vents) VENTS[v.id] = { ...v, floor: fk };
for (const net of VENT_NETS) net.forEach(id => VENTS[id].net = net);
const TRANSITIONS = [];

// Aufgaben-Stationen: jede öffnet eine Mathe-Aufgabe zum gewählten Thema
const STATIONS = [
  { id: 'vorrat', floor: 'ST', x: 1760, y: 192, name: 'Vorräte zählen', room: 'Kantine' },
  { id: 'speise', floor: 'ST', x: 2200, y: 720, name: 'Speiseplan berechnen', room: 'Kantine' },
  { id: 'giessen', floor: 'ST', x: 520, y: 240, name: 'Pflanzen gießen', room: 'Gewächshaus' },
  { id: 'wachstum', floor: 'ST', x: 700, y: 600, name: 'Wachstum messen', room: 'Gewächshaus' },
  { id: 'fieber', floor: 'ST', x: 1300, y: 570, name: 'Fieber messen', room: 'Krankenstation' },
  { id: 'wetterdaten', floor: 'ST', x: 2800, y: 280, name: 'Wetterdaten auswerten', room: 'Wetterlabor' },
  { id: 'druck', floor: 'ST', x: 160, y: 1060, name: 'Druck regulieren', room: 'Heizzentrale' },
  { id: 'bohrtiefe', floor: 'ST', x: 1050, y: 1400, name: 'Bohrtiefe bestimmen', room: 'Eisbohrturm' },
  { id: 'kurs', floor: 'ST', x: 1850, y: 1290, name: 'Kurs berechnen', room: 'Kommandozentrale' },
  { id: 'filter', floor: 'ST', x: 2700, y: 1000, name: 'Filter wechseln', room: 'Schmelzwasser-Anlage' },
  { id: 'teleskop', floor: 'ST', x: 3250, y: 960, name: 'Teleskop ausrichten', room: 'Observatorium' },
  { id: 'tanken', floor: 'ST', x: 360, y: 1870, name: 'Schneemobil tanken', room: 'Schneemobil-Garage' },
  { id: 'kalibrieren', floor: 'ST', x: 1080, y: 1990, name: 'Generator kalibrieren', room: 'Generatorraum' },
  { id: 'kisten', floor: 'ST', x: 1620, y: 1740, name: 'Kisten sortieren', room: 'Lager' },
  { id: 'inventur', floor: 'ST', x: 1920, y: 2000, name: 'Inventur', room: 'Lager' },
  { id: 'wecker', floor: 'ST', x: 2600, y: 1760, name: 'Wecker stellen', room: 'Schlafkojen' },
  { id: 'funkspruch', floor: 'ST', x: 3000, y: 1960, name: 'Funkspruch entschlüsseln', room: 'Funkraum' },
  { id: 'thermo', floor: 'ST', x: 2200, y: 1532, name: 'Thermometer ablesen', room: 'Hauptgang' },
];
const STATION_BY_ID = Object.fromEntries(STATIONS.map(s => [s.id, s]));
const EMERGENCY = { floor: 'ST', x: 1850, y: 470 };
const FUSEBOX = { floor: 'ST', x: 1170, y: 1890, name: 'Sicherungskasten (Generatorraum)' };

// ===== Raster (Begehbarkeit / Sicht) =====
function inRect(px, py, r) { return px >= r.x && px < r.x + r.w && py >= r.y && py < r.y + r.h; }
for (const [fk, F] of Object.entries(FLOORS)) {
  F.key = fk; F.windows = F.windows || [];
  for (const d of F.doors) d.f = d.f || null;
  F.gw = Math.ceil(F.w / CELL); F.gh = Math.ceil(F.h / CELL);
  F.vis = new Uint8Array(F.gw * F.gh); F.walk = new Uint8Array(F.gw * F.gh); F.rid = new Int16Array(F.gw * F.gh).fill(-1);
  const walkAreas = [...F.rooms.filter(r => !r.nowalk), ...F.doors];
  const visAreas = [...F.rooms, ...F.doors, ...F.windows];
  const blocks = F.decor.filter(d => d.block);
  for (let cy = 0; cy < F.gh; cy++) for (let cx = 0; cx < F.gw; cx++) {
    const px = cx * CELL + CELL / 2, py = cy * CELL + CELL / 2;
    let v = 0; for (const r of visAreas) if (inRect(px, py, r)) { v = 1; break; }
    F.vis[cy * F.gw + cx] = v;
    for (let k = 0; k < F.rooms.length; k++) if (inRect(px, py, F.rooms[k])) { F.rid[cy * F.gw + cx] = k; break; }
    if (v) {
      let w = 0; for (const r of walkAreas) if (inRect(px, py, r)) { w = 1; break; }
      if (w) for (const r of blocks) if (inRect(px, py, r)) { w = 0; break; }
      F.walk[cy * F.gw + cx] = w;
    }
  }
  F.nc = 20; F.nw = Math.ceil(F.w / 20); F.nh = Math.ceil(F.h / 20);
  F.nav = new Uint8Array(F.nw * F.nh);
  for (let y = 0; y < F.nh; y++) for (let x = 0; x < F.nw; x++) F.nav[y * F.nw + x] = canStand(F, x * 20 + 10, y * 20 + 10, 15) ? 1 : 0;
}
function walkAt(F, x, y) { const cx = Math.floor(x / CELL), cy = Math.floor(y / CELL); if (cx < 0 || cy < 0 || cx >= F.gw || cy >= F.gh) return false; return F.walk[cy * F.gw + cx] === 1; }
function visAt(F, x, y) { const cx = Math.floor(x / CELL), cy = Math.floor(y / CELL); if (cx < 0 || cy < 0 || cx >= F.gw || cy >= F.gh) return false; return F.vis[cy * F.gw + cx] === 1; }
function canStand(F, x, y, r = 13) {
  if (!walkAt(F, x, y)) return false;
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; if (!walkAt(F, x + Math.cos(a) * r, y + Math.sin(a) * r)) return false; }
  return true;
}
function lineOfSight(F, ax, ay, bx, by) {
  const d = Math.hypot(bx - ax, by - ay), n = Math.ceil(d / 8);
  for (let i = 1; i < n; i++) { const t = i / n; if (!visAt(F, ax + (bx - ax) * t, ay + (by - ay) * t)) return false; }
  return true;
}
function roomAt(fk, x, y) {
  const F = FLOORS[fk]; for (const r of F.rooms) if (!r.nowalk && inRect(x, y, r)) return r.name;
  let best = null, bd = 90; // in Türen: nächstgelegener Raum
  for (const r of F.rooms) { if (r.nowalk) continue; const dx = Math.max(r.x - x, 0, x - r.x - r.w), dy = Math.max(r.y - y, 0, y - r.y - r.h), d = Math.hypot(dx, dy); if (d < bd) { bd = d; best = r; } }
  return best ? best.name : 'Eistunnel';
}
function nearestStand(F, x, y) {
  if (canStand(F, x, y)) return { x, y };
  for (let r = 10; r < 300; r += 10) for (let i = 0; i < 16; i++) {
    const a = i * Math.PI / 8, px = x + Math.cos(a) * r, py = y + Math.sin(a) * r;
    if (canStand(F, px, py)) return { x: px, y: py };
  }
  return { x, y };
}

// ===== Vorgerendertes Kartenbild (Boden, Wandfronten, Schatten, Möbel) =====
const WALLPAL = { ice: '#bfe0ef', wood: '#c9a27a', metal: '#dfe5ea', grate: '#9aa0a8', green: '#dfe9dc', tiles: '#f1f4f5', carpet: '#d9dee6', concrete: '#a7adb3' };
function wallColorOf(r) { return (r && (r.wall || WALLPAL[r.f])) || '#b9b8b0'; }
const FLOORPAL = {
  ice: '#cfe9f5', wood: '#b98a5a', metal: '#b8c2cb', grate: '#7d858e', green: '#6f9a55', snow: '#eef5fa',
  klinker: '#9a4b34', hall: '#8a6a4a', terrazzo: '#c9c3b6', stone: '#b4b0a8', cafe: '#c8a27a', mensa: '#b9c2b0', carpet: '#5b6f8a', forum: '#cfc6b4',
  museum: '#4a3f37', concrete: '#7a7c80', bunker: '#5d6157', office: '#9aa3ad', lino: '#a9b2a6', tiles: '#d9dde0', kitchen: '#c7cfd6',
  server: '#4b5058', gallery: '#7d8086',
};
function noise(g, r, n, colA, colB, size = 2) { for (let i = 0; i < n; i++) { g.fillStyle = Math.random() < .5 ? colA : colB; g.fillRect(r.x + Math.random() * r.w, r.y + Math.random() * r.h, size, size); } }
function paintFloor(g, r, f) {
  const base = FLOORPAL[f] || '#999';
  g.fillStyle = base; g.fillRect(r.x, r.y, r.w, r.h);
  g.save(); g.beginPath(); g.rect(r.x, r.y, r.w, r.h); g.clip();
  const A = r.w * r.h;
  if (f === 'ice') {
    const lg = g.createLinearGradient(r.x, r.y, r.x + r.w, r.y + r.h); lg.addColorStop(0, '#d8f0fa'); lg.addColorStop(1, '#bfe2f2'); g.fillStyle = lg; g.fillRect(r.x, r.y, r.w, r.h);
    g.strokeStyle = 'rgba(255,255,255,.65)'; g.lineWidth = 1.2;
    for (let i = 0; i < A / 9000; i++) { let x = r.x + Math.random() * r.w, y = r.y + Math.random() * r.h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (Math.random() - .5) * 40; y += (Math.random() - .5) * 40; g.lineTo(x, y); } g.stroke(); }
    noise(g, r, A / 260, 'rgba(255,255,255,.5)', 'rgba(120,180,210,.18)', 2);
  } else if (f === 'wood') {
    for (let y = r.y; y < r.y + r.h; y += 18) for (let x = r.x - ((y / 18) % 3) * 50; x < r.x + r.w; x += 150) { g.fillStyle = `hsl(30,${38 + Math.random() * 10}%,${42 + Math.random() * 8}%)`; g.fillRect(x, y, 148, 17); }
    g.fillStyle = 'rgba(0,0,0,.12)'; for (let y = r.y; y < r.y + r.h; y += 18) g.fillRect(r.x, y + 17, r.w, 1);
  } else if (f === 'metal') {
    for (let x = Math.floor(r.x / 60) * 60; x < r.x + r.w; x += 60) for (let y = Math.floor(r.y / 60) * 60; y < r.y + r.h; y += 60) { g.fillStyle = `rgba(255,255,255,${Math.random() * .12})`; g.fillRect(x + 1, y + 1, 58, 58); g.fillStyle = 'rgba(0,0,0,.25)'; for (const [dx, dy] of [[5, 5], [53, 5], [5, 53], [53, 53]]) g.fillRect(x + dx, y + dy, 2, 2); }
    g.strokeStyle = 'rgba(0,0,0,.12)'; for (let x = Math.floor(r.x / 60) * 60; x < r.x + r.w; x += 60) { g.beginPath(); g.moveTo(x, r.y); g.lineTo(x, r.y + r.h); g.stroke(); } for (let y = Math.floor(r.y / 60) * 60; y < r.y + r.h; y += 60) { g.beginPath(); g.moveTo(r.x, y); g.lineTo(r.x + r.w, y); g.stroke(); }
  } else if (f === 'grate') {
    g.strokeStyle = 'rgba(0,0,0,.28)'; g.lineWidth = 1; for (let x = Math.floor(r.x / 12) * 12; x < r.x + r.w; x += 12) { g.beginPath(); g.moveTo(x, r.y); g.lineTo(x, r.y + r.h); g.stroke(); }
    for (let y = Math.floor(r.y / 12) * 12; y < r.y + r.h; y += 12) { g.beginPath(); g.moveTo(r.x, y); g.lineTo(r.x + r.w, y); g.stroke(); }
    g.fillStyle = 'rgba(255,200,0,.6)'; for (let x = r.x; x < r.x + r.w; x += 40) { g.fillRect(x, r.y + 2, 20, 6); g.fillRect(x, r.y + r.h - 8, 20, 6); }
  } else if (f === 'green') {
    noise(g, r, A / 40, 'rgba(40,90,30,.35)', 'rgba(140,190,100,.3)', 3);
    g.fillStyle = 'rgba(190,170,130,.9)'; g.fillRect(r.x, r.y + r.h / 2 - 30, r.w, 60); noise(g, { x: r.x, y: r.y + r.h / 2 - 30, w: r.w, h: 60 }, r.w / 3, 'rgba(0,0,0,.08)', 'rgba(255,255,255,.15)', 2);
  } else if (f === 'terrazzo' || f === 'forum') {
    noise(g, r, A / 220, 'rgba(255,255,255,.22)', 'rgba(60,50,40,.16)', 2);
    noise(g, r, A / 1600, 'rgba(150,120,90,.25)', 'rgba(90,100,110,.2)', 3);
    g.strokeStyle = 'rgba(0,0,0,.08)'; g.lineWidth = 1;
    for (let x = Math.floor(r.x / 60) * 60; x < r.x + r.w; x += 60) { g.beginPath(); g.moveTo(x, r.y); g.lineTo(x, r.y + r.h); g.stroke(); }
    for (let y = Math.floor(r.y / 60) * 60; y < r.y + r.h; y += 60) { g.beginPath(); g.moveTo(r.x, y); g.lineTo(r.x + r.w, y); g.stroke(); }
  } else if (f === 'klinker') {
    const s = 34;
    for (let x = Math.floor(r.x / s) * s; x < r.x + r.w; x += s) for (let y = Math.floor(r.y / s) * s; y < r.y + r.h; y += s) {
      g.fillStyle = `hsl(${14 + Math.random() * 6},${42 + Math.random() * 10}%,${33 + Math.random() * 6}%)`; g.fillRect(x + 1, y + 1, s - 2, s - 2);
    }
    g.fillStyle = 'rgba(60,25,15,.55)';
    for (let x = Math.floor(r.x / s) * s; x < r.x + r.w; x += s) g.fillRect(x, r.y, 1.5, r.h);
    for (let y = Math.floor(r.y / s) * s; y < r.y + r.h; y += s) g.fillRect(r.x, y, r.w, 1.5);
    noise(g, r, A / 300, 'rgba(255,220,200,.08)', 'rgba(0,0,0,.08)', 2);
  } else if (f === 'stone') {
    for (let x = Math.floor(r.x / 80) * 80; x < r.x + r.w; x += 80) for (let y = Math.floor(r.y / 80) * 80; y < r.y + r.h; y += 80) { g.fillStyle = `rgba(${Math.random() < .5 ? '0,0,0' : '255,255,255'},${Math.random() * .07})`; g.fillRect(x + 1, y + 1, 78, 78); }
    noise(g, r, A / 400, 'rgba(255,255,255,.12)', 'rgba(0,0,0,.08)', 2);
  } else if (f === 'hall') {
    for (let y = r.y; y < r.y + r.h; y += 16) for (let x = r.x - (y / 16 % 2) * 60; x < r.x + r.w; x += 120) {
      g.fillStyle = `hsl(28,${35 + Math.random() * 10}%,${36 + Math.random() * 8}%)`; g.fillRect(x, y, 118, 15);
    }
  } else if (f === 'carpet') {
    noise(g, r, A / 30, 'rgba(255,255,255,.05)', 'rgba(0,0,0,.08)', 1);
  } else if (f === 'museum') {
    noise(g, r, A / 300, 'rgba(255,255,255,.05)', 'rgba(0,0,0,.1)', 2);
    for (let i = 0; i < 7; i++) { const gx = r.x + Math.random() * r.w, gy = r.y + Math.random() * r.h; const gr = g.createRadialGradient(gx, gy, 5, gx, gy, 160); gr.addColorStop(0, 'rgba(255,214,150,.16)'); gr.addColorStop(1, 'rgba(255,214,150,0)'); g.fillStyle = gr; g.fillRect(gx - 160, gy - 160, 320, 320); }
  } else if (f === 'office' || f === 'lino') {
    noise(g, r, A / 250, 'rgba(255,255,255,.09)', 'rgba(0,0,0,.06)', 2);
    if (f === 'lino') { const lg = g.createLinearGradient(r.x, 0, r.x + r.w, 0); lg.addColorStop(0, 'rgba(0,0,0,0)'); lg.addColorStop(.5, 'rgba(255,255,255,.12)'); lg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = lg; g.fillRect(r.x, r.y, r.w, r.h); }
  } else if (f === 'cafe') {
    for (let x = Math.floor(r.x / 40) * 40; x < r.x + r.w; x += 40) for (let y = Math.floor(r.y / 40) * 40; y < r.y + r.h; y += 40) if (((x + y) / 40) % 2 === 0) { g.fillStyle = 'rgba(70,40,20,.12)'; g.fillRect(x, y, 40, 40); }
  } else if (f === 'mensa' || f === 'tiles' || f === 'kitchen') {
    const s = f === 'mensa' ? 50 : 24; g.strokeStyle = 'rgba(0,0,0,.09)';
    for (let x = Math.floor(r.x / s) * s; x < r.x + r.w; x += s) { g.beginPath(); g.moveTo(x, r.y); g.lineTo(x, r.y + r.h); g.stroke(); }
    for (let y = Math.floor(r.y / s) * s; y < r.y + r.h; y += s) { g.beginPath(); g.moveTo(r.x, y); g.lineTo(r.x + r.w, y); g.stroke(); }
  } else if (f === 'bunker' || f === 'concrete' || f === 'server') {
    noise(g, r, A / 300, 'rgba(0,0,0,.12)', 'rgba(255,255,255,.05)', 3);
  } else if (f === 'gallery') {
    g.fillStyle = 'rgba(0,0,0,.15)'; for (let i = 0; i < Math.max(r.w, r.h); i += 26) { if (r.w > r.h) g.fillRect(r.x + i, r.y, 2, r.h); else g.fillRect(r.x, r.y + i, r.w, 2); }
    g.strokeStyle = '#3c3f44'; g.lineWidth = 3; g.beginPath();
    if (r.w > r.h) { g.moveTo(r.x, r.y + 3); g.lineTo(r.x + r.w, r.y + 3); g.moveTo(r.x, r.y + r.h - 3); g.lineTo(r.x + r.w, r.y + r.h - 3); } else { g.moveTo(r.x + 3, r.y); g.lineTo(r.x + 3, r.y + r.h); g.moveTo(r.x + r.w - 3, r.y); g.lineTo(r.x + r.w - 3, r.y + r.h); }
    g.stroke();
  }
  // Deckenleuchten als Lichtflecken
  if (['wood', 'metal', 'tiles', 'carpet', 'green', 'concrete', 'grate'].includes(f)) {
    const step = 160;
    for (let x = r.x + step / 2; x < r.x + r.w; x += step) for (let y = r.y + step / 2; y < r.y + r.h; y += step) {
      const gr = g.createRadialGradient(x, y, 4, x, y, 90); gr.addColorStop(0, 'rgba(255,250,235,.16)'); gr.addColorStop(1, 'rgba(255,250,235,0)'); g.fillStyle = gr; g.fillRect(x - 90, y - 90, 180, 180);
    }
  }
  g.restore();
}
function renderFloor(fk) {
  const F = FLOORS[fk];
  const c = document.createElement('canvas'); c.width = F.w; c.height = F.h;
  const g = c.getContext('2d');
  // Außen
  g.fillStyle = F.ground || F.bg; g.fillRect(0, 0, F.w, F.h);
  noise(g, { x: 0, y: 0, w: F.w, h: F.h }, F.w * F.h / 300, 'rgba(255,255,255,.9)', 'rgba(150,185,210,.25)', 3);
  for (let i = 0; i < 40; i++) { const x = Math.random() * F.w, y = Math.random() * F.h, gr = g.createRadialGradient(x, y, 10, x, y, 160); gr.addColorStop(0, 'rgba(160,195,220,.25)'); gr.addColorStop(1, 'rgba(160,195,220,0)'); g.fillStyle = gr; g.fillRect(x - 160, y - 160, 320, 320); }
  // Wandmasse (Sichtbeton)
  const wm = document.createElement('canvas'); wm.width = F.gw; wm.height = F.gh; const wg = wm.getContext('2d'); const id = wg.createImageData(F.gw, F.gh);
  for (let cy = 0; cy < F.gh; cy++) for (let cx = 0; cx < F.gw; cx++) {
    let near = false; if (!F.vis[cy * F.gw + cx]) for (let dy = -4; dy <= 4 && !near; dy++) for (let dx = -4; dx <= 4; dx++) { const nx = cx + dx, ny = cy + dy; if (nx >= 0 && ny >= 0 && nx < F.gw && ny < F.gh && F.vis[ny * F.gw + nx]) { near = true; break; } }
    const i = (cy * F.gw + cx) * 4; if (near) { id.data[i] = 74; id.data[i + 1] = 88; id.data[i + 2] = 104; id.data[i + 3] = 255; }
  }
  wg.putImageData(id, 0, 0); g.imageSmoothingEnabled = false; g.drawImage(wm, 0, 0, F.gw * CELL, F.gh * CELL); g.imageSmoothingEnabled = true;
  g.fillStyle = 'rgb(74,88,104)'; for (const r of F.solids || []) g.fillRect(r.x, r.y, r.w, r.h);
  for (const r of F.rooms) paintFloor(g, r, r.f);
  for (const d of F.doors) {
    const host = F.rooms.find(r => !r.nowalk && (inRect(d.x - 2, d.y + d.h / 2, r) || inRect(d.x + d.w + 2, d.y + d.h / 2, r) || inRect(d.x + d.w / 2, d.y - 2, r) || inRect(d.x + d.w / 2, d.y + d.h + 2, r)));
    paintFloor(g, d, host ? host.f : 'terrazzo');
    g.fillStyle = 'rgba(0,0,0,.18)'; if (d.w > d.h) { g.fillRect(d.x, d.y + d.h / 2 - 1, d.w, 2); } else g.fillRect(d.x + d.w / 2 - 1, d.y, 2, d.h);
  }
  // Umgebungsverdeckung: weicher Schatten der Wände auf dem Boden
  try {
    const sh = document.createElement('canvas'); sh.width = F.w; sh.height = F.h; const sg = sh.getContext('2d');
    sg.filter = 'blur(9px)'; sg.globalAlpha = 0.55;
    const inv = document.createElement('canvas'); inv.width = F.gw; inv.height = F.gh; const ig = inv.getContext('2d'); const iid = ig.createImageData(F.gw, F.gh);
    for (let i = 0; i < F.gw * F.gh; i++) { if (!F.vis[i]) { iid.data[i * 4 + 3] = 255; } }
    ig.putImageData(iid, 0, 0); sg.imageSmoothingEnabled = false; sg.drawImage(inv, 0, 0, F.gw * CELL, F.gh * CELL);
    // nur auf Bodenflächen anwenden
    const mask = document.createElement('canvas'); mask.width = F.w; mask.height = F.h; const mg = mask.getContext('2d');
    mg.drawImage(sh, 0, 0); mg.globalCompositeOperation = 'destination-out'; mg.imageSmoothingEnabled = false; mg.drawImage(inv, 0, 0, F.gw * CELL, F.gh * CELL);
    g.drawImage(mask, 0, 0);
  } catch (e) { }
  // Wandfronten: die zur Kamera (Süden) gewandte Seite der Wände
  for (let cx = 0; cx < F.gw; cx++) for (let cy = 1; cy < F.gh; cy++) {
    if (!F.vis[cy * F.gw + cx] || F.vis[(cy - 1) * F.gw + cx]) continue;
    let k = 0; while (k < 3 && cy - 1 - k >= 0 && !F.vis[(cy - 1 - k) * F.gw + cx]) k++;
    const hgt = k * CELL, y0 = cy * CELL - hgt;
    const room = F.rooms[F.rid[cy * F.gw + cx]] || F.rooms[F.rid[(cy + 1) * F.gw + cx]];
    const wcol = wallColorOf(room);
    const lg = g.createLinearGradient(0, y0, 0, cy * CELL); lg.addColorStop(0, U.shade(wcol, 0.12)); lg.addColorStop(.8, wcol); lg.addColorStop(1, U.shade(wcol, -0.35));
    g.fillStyle = lg; g.fillRect(cx * CELL, y0, CELL, hgt);
    if (room && room.f === 'klinker' && !room.wall) { g.fillStyle = 'rgba(0,0,0,.28)'; for (let i = 0; i < CELL; i += 5) g.fillRect(cx * CELL + i, y0, 2, hgt); }
  }
  // Fenster
  for (const w of F.windows) {
    g.fillStyle = 'rgba(150,205,235,.85)'; g.fillRect(w.x, w.y, w.w, w.h);
    g.fillStyle = '#4b5660'; const long = Math.max(w.w, w.h);
    for (let i = 0; i < long; i += 52) { if (w.w > w.h) g.fillRect(w.x + i, w.y, 3, w.h); else g.fillRect(w.x, w.y + i, w.w, 3); }
  }
  // Raumnamen
  g.textAlign = 'center'; g.textBaseline = 'middle';
  for (const r of F.rooms) {
    if (r.nowalk || r.f === 'ice') continue;
    const vert = r.h > r.w * 2.2 && r.w < 200;
    g.save(); g.translate(r.x + r.w / 2, r.f === 'hall' ? (r.y + r.h / 2) : r.y + r.h / 2); if (vert) g.rotate(-Math.PI / 2);
    const fs = Math.max(11, Math.min(24, (vert ? r.h : r.w) / 14));
    g.font = `800 ${fs}px system-ui, sans-serif`; g.fillStyle = ['museum', 'bunker', 'server', 'carpet'].includes(r.f) ? 'rgba(255,255,255,.16)' : 'rgba(0,0,0,.16)';
    if (r.f !== 'hall' && r.f !== 'office') g.fillText(r.name.toUpperCase(), 0, 0);
    g.restore();
  }
  for (const d of F.decor) drawDecor(g, d);
  for (const v of F.vents) drawVent(g, v.x, v.y);
  return c;
}
function drawVent(g, x, y) {
  g.fillStyle = '#2b2e33'; g.fillRect(x - 18, y - 12, 36, 24);
  g.strokeStyle = '#7a8088'; g.lineWidth = 2; g.strokeRect(x - 18, y - 12, 36, 24);
  g.beginPath(); for (let i = -12; i <= 12; i += 6) { g.moveTo(x + i, y - 9); g.lineTo(x + i, y + 9); } g.stroke();
}
function rr(g, x, y, w, h, r) { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); }
function shadowOn(g, b = 10, oy = 5) { g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = b; g.shadowOffsetY = oy; }
function shadowOff(g) { g.shadowColor = 'transparent'; g.shadowBlur = 0; g.shadowOffsetY = 0; }
function drawDecor(g, d) {
  const { x, y, w, h } = d;
  g.save();
  switch (d.t) {
    case 'seats': {
      // Klappsitze einer ansteigenden Reihe; höhere Reihen etwas heller
      const lift = Math.min(0.25, (d.tier || 1) * 0.03);
      shadowOn(g, 6, 3);
      g.fillStyle = U.shade('#5a3d28', lift); rr(g, x, d.flip ? y : y + 12, w, 12, 2); g.fill(); // Pultbrett
      shadowOff(g);
      g.fillStyle = U.shade('#2f4772', lift);
      for (let sx = x + 3; sx + 15 <= x + w; sx += 19) { rr(g, sx, d.flip ? y + 13 : y, 15, 11, 3); g.fill(); }
      g.fillStyle = 'rgba(255,255,255,.12)'; g.fillRect(x, d.flip ? y : y + 12, w, 2);
      break;
    }
    case 'board': {
      shadowOn(g, 6, 2);
      g.fillStyle = '#1f4434'; if (d.vert) g.fillRect(x, y, w + 4, h); else g.fillRect(x, y, w, h + 6);
      shadowOff(g); g.strokeStyle = '#a89a78'; g.lineWidth = 3; if (d.vert) g.strokeRect(x, y, w + 4, h); else g.strokeRect(x, y, w, h + 6);
      if (d.txt) { g.fillStyle = 'rgba(255,255,255,.9)'; g.font = 'italic 14px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(d.txt, x + w / 2, y + (h + 6) / 2 + 1); }
      break;
    }
    case 'pult': shadowOn(g); g.fillStyle = '#6b5136'; rr(g, x, y, w, h, 4); g.fill(); shadowOff(g); g.fillStyle = '#2a2a2a'; g.fillRect(x + w / 2 - 16, y + 5, 32, 18); g.fillStyle = '#7fb6ff'; g.fillRect(x + w / 2 - 13, y + 8, 26, 12); break;
    case 'pillar': shadowOn(g, 8, 4); g.fillStyle = '#7d8187'; g.fillRect(x, y, w, h); shadowOff(g); g.fillStyle = '#9ba0a6'; g.fillRect(x, y, w, 6); g.strokeStyle = '#4a4e53'; g.lineWidth = 2; g.strokeRect(x, y, w, h); break;
    case 'emergency': {
      shadowOn(g, 12, 6);
      g.fillStyle = '#5c4838'; g.beginPath(); g.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2); g.fill(); shadowOff(g);
      g.fillStyle = '#7d6550'; g.beginPath(); g.ellipse(x + w / 2, y + h / 2 - 3, w / 2 - 6, h / 2 - 6, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#b71c1c'; g.beginPath(); g.arc(x + w / 2, y + h / 2 - 4, 16, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#ef5350'; g.beginPath(); g.arc(x + w / 2, y + h / 2 - 6, 12, 0, Math.PI * 2); g.fill();
      g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.arc(x + w / 2 - 4, y + h / 2 - 10, 4, 0, Math.PI * 2); g.fill();
      break;
    }
    case 'pfoertner': {
      shadowOn(g, 12, 6); g.fillStyle = '#6d727b'; rr(g, x, y, w, h, 6); g.fill(); shadowOff(g);
      g.fillStyle = 'rgba(170,215,235,.9)'; g.fillRect(x + 8, y + 8, w - 16, 26); g.fillStyle = '#e8e2d2'; g.fillRect(x + 10, y + 40, w - 20, h - 52);
      g.fillStyle = '#333'; g.font = 'bold 13px system-ui'; g.textAlign = 'center'; g.fillText('PFÖRTNER', x + w / 2, y + h - 18);
      g.fillStyle = '#e0a800'; g.fillRect(x + w / 2 - 20, y - 8, 40, 12); g.fillStyle = '#222'; g.font = 'bold 9px system-ui'; g.fillText('⚡', x + w / 2, y + 1);
      break;
    }
    case 'bench': shadowOn(g, 6, 3); g.fillStyle = '#6b5640'; rr(g, x, y, w, h, 5); g.fill(); shadowOff(g); g.fillStyle = '#8b7155'; for (let i = x + 4; i < x + w - 4; i += 14) g.fillRect(i, y + 4, 10, h - 8); break;
    case 'plan': g.fillStyle = '#1f5fa8'; g.fillRect(x, y - 6, w, h + 6); g.fillStyle = '#fff'; g.font = 'bold 10px system-ui'; g.textAlign = 'center'; g.fillText('LAGEPLAN', x + w / 2, y + 2); break;
    case 'poster': shadowOn(g, 6, 3); g.fillStyle = '#f4efe2'; g.fillRect(x, y, w, h); shadowOff(g); g.fillStyle = '#c0392b'; g.fillRect(x, y, w, 4); g.fillStyle = '#333'; g.font = 'bold 10px system-ui'; g.textAlign = 'center'; g.fillText(d.txt || '', x + w / 2, y + 13); break;
    case 'plant': shadowOn(g, 8, 4); g.fillStyle = '#7a5434'; g.beginPath(); g.arc(x + w / 2, y + h / 2, w / 2 - 4, 0, 7); g.fill(); shadowOff(g); for (let i = 0; i < 7; i++) { g.fillStyle = i % 2 ? '#2f8f46' : '#3fa857'; g.beginPath(); g.arc(x + w / 2 + Math.cos(i) * w * .25, y + h / 2 + Math.sin(i) * h * .25, w * .26, 0, 7); g.fill(); } break;
    case 'mat': g.fillStyle = '#3a3a3a'; g.fillRect(x, y, w, h); g.strokeStyle = '#555'; for (let i = x + 6; i < x + w; i += 8) { g.beginPath(); g.moveTo(i, y + 4); g.lineTo(i, y + h - 4); g.stroke(); } break;
    case 'glassdoor': g.fillStyle = 'rgba(160,215,240,.9)'; g.fillRect(x, y, w, h); g.fillStyle = '#555'; if (d.vert) g.fillRect(x, y + h / 2 - 1, w, 2); else g.fillRect(x + w / 2 - 1, y, 2, h); break;
    case 'liftdoor': {
      g.fillStyle = d.closed ? '#6e737a' : '#a9b0b8'; g.fillRect(x, y, w, h); g.strokeStyle = '#3b3f45'; g.lineWidth = 2; g.strokeRect(x, y, w, h);
      g.beginPath(); if (d.vert) { g.moveTo(x, y + h / 2); g.lineTo(x + w, y + h / 2); } else { g.moveTo(x + w / 2, y); g.lineTo(x + w / 2, y + h); } g.stroke();
      g.fillStyle = d.closed ? '#999' : '#ffcf33'; g.font = 'bold 11px system-ui'; g.textAlign = 'center';
      if (d.vert) { g.save(); const right = x > 900 || (x > 1600); g.translate(right ? x - 24 : x + w + 24, y + h / 2); g.fillText(d.txt, 0, 4); g.restore(); } else g.fillText(d.txt, x + w / 2, y + h + 15);
      break;
    }
    case 'sign': g.fillStyle = 'rgba(0,0,0,.5)'; g.font = '12px system-ui'; g.textAlign = 'left'; g.fillText(d.txt, x, y); break;
    case 'counter': {
      shadowOn(g, 8, 4); g.fillStyle = '#5e4b3a'; rr(g, x, y, w, h, 4); g.fill(); shadowOff(g); g.fillStyle = '#ddd0b6'; g.fillRect(x + 4, y + 4, w - 8, h - 8);
      if (d.txt) { g.save(); g.fillStyle = '#5e4b3a'; g.font = 'bold 11px system-ui'; g.textAlign = 'center'; g.translate(x + w / 2, y + h / 2); if (h > w) g.rotate(-Math.PI / 2); g.fillText(d.txt, 0, 4); g.restore(); }
      break;
    }
    case 'table': shadowOn(g, 8, 4); g.fillStyle = '#ece2cd'; if (d.round) { g.beginPath(); g.arc(x + w / 2, y + h / 2, w / 2, 0, 7); g.fill(); } else { rr(g, x, y, w, h, 6); g.fill(); } shadowOff(g); g.strokeStyle = '#9a876a'; g.lineWidth = 2; g.stroke(); g.fillStyle = '#6b8fb5'; if (d.round) for (let i = 0; i < 3; i++) { const a = i * 2.1; g.beginPath(); g.arc(x + w / 2 + Math.cos(a) * (w / 2 + 9), y + h / 2 + Math.sin(a) * (h / 2 + 9), 7, 0, 7); g.fill(); } break;
    case 'readtable': shadowOn(g, 8, 4); g.fillStyle = '#b08a5e'; rr(g, x, y, w, h, 4); g.fill(); shadowOff(g); g.fillStyle = '#f0e6cf'; for (let i = 0; i < 4; i++) g.fillRect(x + 12 + i * 48, y + 10, 26, 16); g.fillStyle = '#ffe9a6'; g.beginPath(); g.arc(x + w - 14, y + h - 14, 7, 0, 7); g.fill(); break;
    case 'longtable': shadowOn(g, 8, 4); g.fillStyle = '#e1dacb'; rr(g, x, y, w, h, 4); g.fill(); shadowOff(g); g.strokeStyle = '#7a7466'; g.lineWidth = 2; g.stroke(); g.fillStyle = '#c0392b'; for (let i = x + 10; i < x + w - 10; i += 30) { g.fillRect(i, y - 9, 18, 7); g.fillRect(i, y + h + 2, 18, 7); } g.fillStyle = '#fff'; for (let i = x + 18; i < x + w - 18; i += 60) { g.beginPath(); g.arc(i, y + h / 2, 6, 0, 7); g.fill(); } break;
    case 'vitrine': {
      shadowOn(g, 10, 5); g.fillStyle = '#2d2620'; g.fillRect(x, y, w, h); shadowOff(g); g.fillStyle = 'rgba(170,225,255,.35)'; g.fillRect(x + 4, y + 4, w - 8, h - 8);
      g.fillStyle = '#e0a73a'; for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(x + 12 + (i * 37) % Math.max(10, w - 20), y + 14 + (i * 29) % Math.max(10, h - 24), 5, 0, 7); g.fill(); }
      if (d.txt) { g.fillStyle = '#e8d8b8'; g.font = '11px system-ui'; g.textAlign = 'center'; g.fillText(d.txt, x + w / 2, y + h + 14); }
      break;
    }
    case 'stairs': {
      shadowOn(g, 8, 4); g.fillStyle = '#5d6066'; g.fillRect(x, y, w, h); shadowOff(g);
      const n = Math.floor(h / 14);
      for (let i = 0; i < n; i++) { const t = d.down ? i / n : 1 - i / n; g.fillStyle = `rgb(${110 + t * 70},${112 + t * 70},${118 + t * 70})`; g.fillRect(x + 3, y + i * 14, w - 6, 12); }
      g.fillStyle = '#30343a'; g.fillRect(x, y, 4, h); g.fillRect(x + w - 4, y, 4, h);
      g.fillStyle = '#ffcf33'; g.font = 'bold 15px system-ui'; g.textAlign = 'center'; g.strokeStyle = 'rgba(0,0,0,.6)'; g.lineWidth = 3; g.strokeText(d.txt, x + w / 2, y + h / 2 + 5); g.fillText(d.txt, x + w / 2, y + h / 2 + 5);
      break;
    }
    case 'firestairs': g.fillStyle = '#6b5f5f'; g.fillRect(x, y, w, h); for (let i = 0; i < h; i += 14) { g.fillStyle = i % 28 ? '#7f7272' : '#8f8282'; g.fillRect(x + 6, y + i, w / 2 - 10, 12); g.fillRect(x + w / 2 + 4, y + i, w / 2 - 10, 12); } g.fillStyle = '#e74c3c'; g.font = 'bold 12px system-ui'; g.textAlign = 'center'; g.fillText(d.txt, x + w / 2, y + h / 2); break;
    case 'footprints': g.fillStyle = 'rgba(30,20,10,.5)'; for (let i = 0; i < 6; i++) { const fx = x + i * 26, fy = y + (i % 2) * 22 + 14; g.beginPath(); g.arc(fx, fy, 6, 0, 7); g.fill(); } break;
    case 'skeleton': {
      shadowOn(g, 14, 6); g.fillStyle = '#3a312a'; rr(g, x, y, w, h, 10); g.fill(); shadowOff(g); g.strokeStyle = '#6b5a48'; g.lineWidth = 3; g.stroke();
      drawSkeletonBig(g, x + w / 2, y + h / 2 + 10);
      g.fillStyle = '#e8d8b8'; g.font = '12px system-ui'; g.textAlign = 'center'; g.fillText('Saurierskelett (Abguss)', x + w / 2, y + h + 16);
      break;
    }
    case 'ammonites': g.fillStyle = '#6b5a48'; g.fillRect(x, y, w, h); g.strokeStyle = '#e0cfae'; g.lineWidth = 2; for (let i = 0; i < 5; i++) { g.beginPath(); for (let a = 0; a < 12; a += .3) { const r = a * .6; g.lineTo(x + 20 + i * 40 + Math.cos(a) * r, y + 8 + Math.sin(a) * r * .6); } g.stroke(); } break;
    case 'rock': shadowOn(g, 12, 6); g.fillStyle = '#7d7468'; g.beginPath(); g.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, .2, 0, 7); g.fill(); shadowOff(g); g.fillStyle = '#958b7d'; g.beginPath(); g.ellipse(x + w / 2 - 10, y + h / 2 - 10, w / 3, h / 4, .2, 0, 7); g.fill(); g.fillStyle = '#e8d8b8'; g.font = '11px system-ui'; g.textAlign = 'center'; g.fillText(d.txt, x + w / 2, y + h + 14); break;
    case 'shelf': {
      shadowOn(g, 8, 4); g.fillStyle = '#4b4336'; g.fillRect(x, y, w, h); shadowOff(g);
      const cols = ['#b03a2e', '#2e86c1', '#d4ac0d', '#28b463', '#884ea0', '#ca6f1e', '#ecf0f1'];
      let k = Math.floor(x * 3 + y * 7);
      if (d.horiz || w > h) for (let i = x + 3; i < x + w - 3; i += 6) { k = (k * 1103515245 + 12345) & 0x7fffffff; g.fillStyle = cols[k % cols.length]; g.fillRect(i, y + 3, 5, h - 6); }
      else for (let i = y + 3; i < y + h - 3; i += 6) { k = (k * 1103515245 + 12345) & 0x7fffffff; g.fillStyle = cols[k % cols.length]; g.fillRect(x + 3, i, w - 6, 5); }
      break;
    }
    case 'bunkerdoor': g.fillStyle = '#6e7a5a'; g.fillRect(x, y, w, h); g.fillStyle = '#c33'; g.fillRect(x + w / 2 - 4, y, 8, h); break;
    case 'workbench': shadowOn(g); g.fillStyle = '#6b5a48'; g.fillRect(x, y, w, h); shadowOff(g); g.fillStyle = '#ddd0b8'; for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(x + 30 + i * 50, y + h / 2, 7, 0, 7); g.fill(); } break;
    case 'boiler': if (d.hot) { const gr = g.createRadialGradient(x + w / 2, y + h / 2, 10, x + w / 2, y + h / 2, w); gr.addColorStop(0, 'rgba(255,140,40,.55)'); gr.addColorStop(1, 'rgba(255,140,40,0)'); g.fillStyle = gr; g.fillRect(x - w / 2, y - h / 2, w * 2, h * 2); } shadowOn(g); g.fillStyle = d.hot ? '#d9623b' : '#7c7f86'; g.beginPath(); g.arc(x + w / 2, y + h / 2, w / 2, 0, 7); g.fill(); shadowOff(g); g.strokeStyle = '#3b3f45'; g.lineWidth = 3; g.stroke(); break;
    case 'doorsign': g.fillStyle = '#f2f2f2'; g.fillRect(x - 13, y - 7, 26, 12); g.fillStyle = '#333'; g.font = 'bold 8px system-ui'; g.textAlign = 'center'; g.fillText(d.txt.slice(0, 5), x, y + 2); break;
    case 'desk': {
      shadowOn(g, 8, 4); g.fillStyle = '#cdbd9c'; rr(g, x, y, w, h, 3); g.fill(); shadowOff(g);
      g.fillStyle = '#222'; g.fillRect(x + 30, y + 6, 32, 16); g.fillStyle = '#4fa3e0'; g.fillRect(x + 32, y + 8, 28, 11);
      g.fillStyle = '#fff'; g.fillRect(x + 8, y + 22, 16, 12); g.fillStyle = '#333'; g.beginPath(); g.arc(x + 46, y + h + 12, 11, 0, 7); g.fill();
      break;
    }
    case 'printer': shadowOn(g); g.fillStyle = '#d6d8dc'; rr(g, x, y, w, h, 4); g.fill(); shadowOff(g); g.fillStyle = '#555'; g.fillRect(x + 8, y + 8, w - 16, 10); g.fillStyle = '#3c3'; g.fillRect(x + w - 14, y + h - 12, 5, 5); break;
    case 'rack': shadowOn(g); g.fillStyle = '#23262b'; g.fillRect(x, y, w, h); shadowOff(g); for (let i = y + 6; i < y + h; i += 12) { g.fillStyle = (i / 12) % 3 ? '#3cff7a' : '#2a90ff'; g.fillRect(x + 6, i, 4, 3); g.fillStyle = '#3a3e45'; g.fillRect(x + 14, i, w - 20, 6); } break;
    case 'hsign': {
      if (d.band) { g.fillStyle = '#7d8187'; g.fillRect(x, y, w, h); g.fillStyle = '#fff'; g.font = 'bold 11px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(d.txt, x + w / 2, y + h / 2 + 1); break; }
      g.fillStyle = '#f4f4f0'; g.fillRect(x, y, w, h); g.fillStyle = '#111'; g.font = `900 ${Math.round(h * .78)}px system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(d.txt, x + w / 2, y + h / 2 + 1);
      g.fillStyle = '#111'; g.fillRect(x, y + h - 3, w, 1);
      break;
    }
    case 'balustrade': {
      g.shadowColor = 'rgba(40,230,220,.9)'; g.shadowBlur = 18; g.fillStyle = 'rgba(70,215,215,.85)'; g.fillRect(x, y, w, h); shadowOff(g);
      g.fillStyle = 'rgba(180,250,250,.9)'; if (w > h) g.fillRect(x, y + 1, w, 2); else g.fillRect(x + 1, y, 2, h);
      break;
    }
    case 'doorleaf': g.fillStyle = '#5f6f7d'; g.fillRect(x, y, w, h); g.fillStyle = '#c9ced3'; g.fillRect(x + (w > h ? w - 8 : 1), y + (w > h ? 1 : h - 10), 3, 4); break;
    case 'sofa': shadowOn(g, 8, 4); g.fillStyle = '#2d4ea8'; rr(g, x, y, w, h, 8); g.fill(); shadowOff(g); g.fillStyle = '#3d63c9'; if (w > h) { g.fillRect(x + 6, y + 10, w / 2 - 9, h - 14); g.fillRect(x + w / 2 + 3, y + 10, w / 2 - 9, h - 14); } else { g.fillRect(x + 10, y + 6, w - 14, h / 2 - 9); g.fillRect(x + 10, y + h / 2 + 3, w - 14, h / 2 - 9); } break;
    case 'plantbed': shadowOn(g, 6, 3); g.fillStyle = '#6b4a2e'; rr(g, x, y, w, h, 6); g.fill(); shadowOff(g); g.fillStyle = '#4a3220'; g.fillRect(x + 6, y + 6, w - 12, h - 12);
      for (let yy = y + 18; yy < y + h - 10; yy += 26) for (let xx = x + 18; xx < x + w - 10; xx += 28) { g.fillStyle = (xx + yy) % 3 ? '#4caf50' : '#7bc96f'; g.beginPath(); g.arc(xx, yy, 10, 0, 7); g.fill(); g.fillStyle = '#e53935'; if ((xx * yy) % 7 === 0) { g.beginPath(); g.arc(xx + 3, yy - 2, 3, 0, 7); g.fill(); } } break;
    case 'tank': shadowOn(g, 10, 5); { const gr = g.createRadialGradient(x + w * .35, y + h * .35, 4, x + w / 2, y + h / 2, w / 2); gr.addColorStop(0, '#e3f4ff'); gr.addColorStop(1, '#6da9cf'); g.fillStyle = gr; } g.beginPath(); g.arc(x + w / 2, y + h / 2, w / 2, 0, 7); g.fill(); shadowOff(g); g.strokeStyle = '#3d6f8f'; g.lineWidth = 3; g.stroke(); break;
    case 'bed': shadowOn(g, 6, 3); g.fillStyle = '#c9d3dc'; rr(g, x, y, w, h, 6); g.fill(); shadowOff(g); g.fillStyle = '#fff'; rr(g, x + 6, y + 6, 26, h - 12, 6); g.fill(); g.fillStyle = '#7fb3d9'; rr(g, x + 36, y + 4, w - 40, h - 8, 4); g.fill(); break;
    case 'medscan': shadowOn(g); g.fillStyle = '#e8eef2'; rr(g, x, y, w, h, 12); g.fill(); shadowOff(g); g.fillStyle = '#5fd07f'; g.beginPath(); g.arc(x + w / 2, y + h / 2, w / 3, 0, 7); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.moveTo(x + w / 2 - 10, y + h / 2); g.lineTo(x + w / 2 + 10, y + h / 2); g.moveTo(x + w / 2, y + h / 2 - 10); g.lineTo(x + w / 2, y + h / 2 + 10); g.stroke(); break;
    case 'globe': shadowOn(g); g.fillStyle = '#3d7cc9'; g.beginPath(); g.arc(x + w / 2, y + h / 2, w / 2 - 4, 0, 7); g.fill(); shadowOff(g); g.fillStyle = '#6cc06a'; g.beginPath(); g.ellipse(x + w * .4, y + h * .4, 14, 9, .4, 0, 7); g.fill(); g.beginPath(); g.ellipse(x + w * .62, y + h * .66, 10, 12, -.3, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x + w / 2, y + 12, 18, 6, 0, 0, 7); g.fill(); break;
    case 'console': shadowOn(g, 6, 3); g.fillStyle = '#3b4652'; rr(g, x, y, w, h, 4); g.fill(); shadowOff(g); for (let i = x + 8; i < x + w - 18; i += 30) { g.fillStyle = '#7fd3ff'; g.fillRect(i, y + 6, 22, h - 16); } g.fillStyle = '#ffcf33'; g.fillRect(x + w - 14, y + h - 10, 6, 4); break;
    case 'pipe': g.fillStyle = '#8b939c'; g.fillRect(x, y, w, h); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(x, y + 3, w, 4); g.fillStyle = '#5d646c'; for (let i = x; i < x + w; i += 60) g.fillRect(i, y - 3, 8, h + 6); break;
    case 'drill': { shadowOn(g, 14, 6); g.fillStyle = '#596370'; g.beginPath(); g.arc(x + w / 2, y + h / 2, w / 2, 0, 7); g.fill(); shadowOff(g); g.strokeStyle = '#ffcf33'; g.lineWidth = 6; g.setLineDash([14, 10]); g.beginPath(); g.arc(x + w / 2, y + h / 2, w / 2 - 6, 0, 7); g.stroke(); g.setLineDash([]); g.fillStyle = '#9fd6f0'; g.beginPath(); g.arc(x + w / 2, y + h / 2, w / 5, 0, 7); g.fill(); g.fillStyle = '#2c3440'; g.beginPath(); g.arc(x + w / 2, y + h / 2, 10, 0, 7); g.fill(); break; }
    case 'maptable': shadowOn(g, 10, 5); g.fillStyle = '#2f3b48'; rr(g, x, y, w, h, 10); g.fill(); shadowOff(g); g.fillStyle = '#9fd6f0'; rr(g, x + 10, y + 10, w - 20, h - 20, 6); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x + w / 2, y + h / 2, w / 4, h / 4, .3, 0, 7); g.fill(); g.fillStyle = '#e2413b'; g.beginPath(); g.arc(x + w / 2 + 10, y + h / 2 - 4, 5, 0, 7); g.fill(); break;
    case 'telescope': shadowOn(g, 12, 6); g.fillStyle = '#3b3f58'; g.beginPath(); g.arc(x + w / 2, y + h / 2, w / 2, 0, 7); g.fill(); shadowOff(g); g.save(); g.translate(x + w / 2, y + h / 2); g.rotate(-0.6); g.fillStyle = '#d9dee6'; rr(g, -14, -70, 28, 90, 10); g.fill(); g.fillStyle = '#7d8ac9'; g.beginPath(); g.arc(0, -70, 14, 0, 7); g.fill(); g.restore(); break;
    case 'snowmobile': shadowOn(g, 8, 4); g.fillStyle = '#e2413b'; rr(g, x + 20, y + 10, w - 40, h - 20, 14); g.fill(); shadowOff(g); g.fillStyle = '#222'; g.fillRect(x, y + 6, w - 20, 10); g.fillRect(x, y + h - 16, w - 20, 10); g.fillStyle = '#9fd6f0'; rr(g, x + w - 50, y + 22, 18, h - 44, 4); g.fill(); g.fillStyle = '#333'; g.fillRect(x + w - 20, y + 4, 16, 6); g.fillRect(x + w - 20, y + h - 10, 16, 6); break;
    case 'barrel': shadowOn(g, 6, 3); g.fillStyle = '#2e6db4'; g.beginPath(); g.arc(x + w / 2, y + h / 2, w / 2, 0, 7); g.fill(); shadowOff(g); g.strokeStyle = '#1d4b80'; g.lineWidth = 3; g.beginPath(); g.arc(x + w / 2, y + h / 2, w / 2 - 6, 0, 7); g.stroke(); break;
    case 'generator': shadowOn(g, 10, 5); g.fillStyle = '#f0b429'; rr(g, x, y, w, h, 8); g.fill(); shadowOff(g); g.fillStyle = '#333'; for (let i = 0; i < 5; i++) g.fillRect(x + 12 + i * 26, y + 12, 16, h - 24); g.fillStyle = '#e2413b'; g.beginPath(); g.arc(x + w - 16, y + 16, 6, 0, 7); g.fill(); break;
    case 'fusebox': g.fillStyle = '#e0a800'; g.fillRect(x, y, w, h); g.fillStyle = '#222'; g.font = 'bold 14px system-ui'; g.textAlign = 'center'; g.fillText('⚡', x + w / 2, y + h / 2 + 5); break;
    case 'crate': shadowOn(g, 8, 4); g.fillStyle = '#b07a43'; g.fillRect(x, y, w, h); shadowOff(g); g.strokeStyle = '#7a5129'; g.lineWidth = 3; g.strokeRect(x + 2, y + 2, w - 4, h - 4); g.beginPath(); g.moveTo(x + 4, y + 4); g.lineTo(x + w - 4, y + h - 4); g.moveTo(x + w - 4, y + 4); g.lineTo(x + 4, y + h - 4); g.stroke(); break;
    case 'bunk': shadowOn(g, 8, 4); g.fillStyle = '#7a5a3a'; rr(g, x, y, w, h, 4); g.fill(); shadowOff(g); g.fillStyle = '#f4f1ea'; rr(g, x + 6, y + 6, w - 12, 30, 6); g.fill(); g.fillStyle = '#5a8fd8'; rr(g, x + 6, y + 40, w - 12, h - 46, 6); g.fill(); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(x + 6, y + 70, w - 12, 4); break;
    case 'radio': shadowOn(g, 8, 4); g.fillStyle = '#4a5562'; rr(g, x, y, w, h, 4); g.fill(); shadowOff(g); { const vert = h > w; for (let i = 0; i < (vert ? h : w) - 20; i += 24) { g.fillStyle = i % 48 ? '#5fd07f' : '#ffcf33'; if (vert) g.fillRect(x + 10, y + 10 + i, w - 20, 10); else g.fillRect(x + 10 + i, y + 10, 14, h - 20); } } break;
    case 'antenna': g.strokeStyle = '#6b7684'; g.lineWidth = 4; g.beginPath(); g.moveTo(x + w / 2, y + h); g.lineTo(x + w / 2, y - 40); g.moveTo(x, y + h); g.lineTo(x + w / 2, y); g.lineTo(x + w, y + h); g.stroke(); g.fillStyle = '#e2413b'; g.beginPath(); g.arc(x + w / 2, y - 42, 6, 0, 7); g.fill(); break;
    case 'bell': {
      shadowOn(g, 12, 6); g.fillStyle = '#7a5a3a'; g.beginPath(); g.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, 7); g.fill(); shadowOff(g);
      g.fillStyle = '#9b7652'; g.beginPath(); g.ellipse(x + w / 2, y + h / 2 - 3, w / 2 - 7, h / 2 - 7, 0, 0, 7); g.fill();
      const cx = x + w / 2, cy = y + h / 2 - 4; g.fillStyle = '#f2c21b'; g.beginPath(); g.moveTo(cx - 18, cy + 12); g.quadraticCurveTo(cx - 16, cy - 18, cx, cy - 18); g.quadraticCurveTo(cx + 16, cy - 18, cx + 18, cy + 12); g.closePath(); g.fill(); g.strokeStyle = '#9a7a00'; g.lineWidth = 2; g.stroke();
      g.fillStyle = '#9a7a00'; g.beginPath(); g.arc(cx, cy + 14, 4, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(cx - 7, cy - 6, 3, 7, .3, 0, 7); g.fill();
      break;
    }
    case 'wc': g.fillStyle = '#eef1f3'; for (let i = 0; i < 3; i++) { g.fillRect(x + i * (w / 3) + 6, y, w / 3 - 12, h); } g.fillStyle = '#8aa'; g.font = 'bold 11px system-ui'; g.textAlign = 'center'; g.fillText('WC', x + w / 2, y + h + 16); break;
  }
  g.restore();
}
function drawSkeletonBig(g, cx, cy) {
  g.strokeStyle = '#efe3c8'; g.fillStyle = '#efe3c8'; g.lineWidth = 5; g.lineCap = 'round';
  g.beginPath(); g.moveTo(cx - 160, cy + 10); g.quadraticCurveTo(cx - 60, cy - 40, cx + 70, cy - 40); g.stroke();
  for (let i = 0; i < 7; i++) { const rx = cx - 20 + i * 12; g.beginPath(); g.moveTo(rx, cy - 42); g.quadraticCurveTo(rx + 6, cy - 10, rx, cy + 5); g.stroke(); }
  g.beginPath(); g.ellipse(cx + 100, cy - 52, 32, 20, -.2, 0, 7); g.fill(); g.fillStyle = '#3a312a'; g.beginPath(); g.arc(cx + 108, cy - 58, 5, 0, 7); g.fill();
  g.beginPath(); g.moveTo(cx - 10, cy); g.lineTo(cx - 20, cy + 50); g.moveTo(cx + 40, cy - 10); g.lineTo(cx + 50, cy + 50); g.stroke();
  g.lineWidth = 3; g.beginPath(); g.moveTo(cx + 70, cy - 30); g.lineTo(cx + 80, cy - 14); g.stroke();
}
