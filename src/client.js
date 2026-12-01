// ===== Client: Eingabe, Darstellung, Oberfläche, Netzwerk-Glue =====
const $ = id => document.getElementById(id);
let mode = 'menu';           // 'menu' | 'host' | 'client'
let myId = null, V = null;   // V = aktuelle Sicht (Snapshot)
let peer = null, hostConn = null; const conns = {};
const me = { x: 0, y: 0, floor: 'ST', facing: 1, moving: false, inVent: null, epoch: -1, anim: 0 };
const R = {};                // Render-Positionen anderer Spieler
const localDone = new Set(); // optimistisch erledigte Aufgaben
let floorImg = {}, hostTimer = null, lastPosSend = 0, lastSnapSend = 0;
let profile = { name: '', color: 'blau', species: 'muetze' };
try { Object.assign(profile, JSON.parse(localStorage.getItem('frostformel-profile') || '{}')); } catch (e) { }
if (!profile.name) profile.name = U.pick(BOT_NAMES) + U.randi(1, 99);
if (!ACCESSORIES.some(a => a.id === profile.species)) profile.species = 'muetze';
const saveProfile = () => { try { localStorage.setItem('frostformel-profile', JSON.stringify(profile)); } catch (e) { } };

// ---------- Audio ----------
let AC = null;
function beep(freqs, dur = 0.12, type = 'square', vol = 0.06) {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    let t = AC.currentTime;
    for (const f of [].concat(freqs)) {
      const o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(AC.destination); o.start(t); o.stop(t + dur); t += dur * 0.8;
    }
  } catch (e) { }
}
const SFX = {
  task: () => beep([660, 880, 1320], 0.09, 'triangle'), kill: () => beep([220, 110, 70], 0.18, 'sawtooth', 0.08),
  alarm: () => beep([880, 660, 880, 660], 0.16, 'square', 0.07), vote: () => beep(520, 0.06), lift: () => beep([440, 550], 0.1, 'sine'),
  bad: () => beep([200, 150], 0.12, 'square', 0.05),
};

// ---------- Menü ----------
function swatch(c, active, onclick) { const b = document.createElement('button'); b.className = 'sw' + (active ? ' on' : ''); b.style.background = c.hex; b.title = c.name; b.onclick = onclick; return b; }
function dinoCanvas(color, species, size = 70, opt = {}) {
  const c = document.createElement('canvas'); c.width = size * 2; c.height = size * 2; c.style.width = size + 'px'; c.style.height = size + 'px';
  const g = c.getContext('2d'); g.scale(2, 2); drawDino(g, size / 2 - 2, size * 0.86, COLOR_HEX[color] || color, species, 1, 0, { scale: size / 62, ...opt }); return c;
}
function buildMenu() {
  $('pname').value = profile.name;
  $('pname').oninput = e => { profile.name = e.target.value.trim().slice(0, 16) || 'Pinguin'; saveProfile(); };
  const sw = $('colors'); sw.innerHTML = '';
  COLORS.forEach(c => sw.appendChild(swatch(c, c.id === profile.color, () => { profile.color = c.id; saveProfile(); buildMenu(); })));
  const sp = $('species'); sp.innerHTML = '';
  ACCESSORIES.forEach(s => {
    const b = document.createElement('button'); b.className = 'spc' + (s.id === profile.species ? ' on' : '');
    b.appendChild(dinoCanvas(profile.color, s.id, 64)); const l = document.createElement('span'); l.textContent = s.name; b.appendChild(l);
    b.onclick = () => { profile.species = s.id; saveProfile(); buildMenu(); }; sp.appendChild(b);
  });
  const lc = $('logoDino'), g = lc.getContext('2d'); g.clearRect(0, 0, lc.width, lc.height);
  const ids = ['muetze', 'schal', 'brille', 'ohren', 'fliege', 'kopfhoerer']; const cols = ['blau', 'rot', 'gelb', 'lila', 'cyan', 'orange'];
  ids.forEach((s, i) => drawDino(g, 36 + i * 58, 108, COLOR_HEX[cols[i]] || '#4a7bd0', s, i % 2 ? -1 : 1, i, { scale: 1.25 }));
  const room = new URLSearchParams(location.search).get('room'); if (room && !$('joinCode').value) $('joinCode').value = room.toUpperCase();
}
function show(id) { for (const s of ['menu', 'lobby', 'game']) $(s).classList.toggle('hidden', s !== id); }
function toast(txt, ms = 2600) { const t = $('toast'); t.textContent = txt; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), ms); }

// ---------- Start: Solo / Host / Join ----------
function startHosting(online) {
  S = newState(); myId = 'host'; mode = 'host';
  addPlayer(myId, profile);
  if (!online) S.code = null;
  stopTicker(); let last = now();
  hostTimer = startTicker(() => { const t = now(); hostLoop(t - last); last = t; });
  V = buildSnap(myId); show('lobby'); renderLobby(true);
}
async function hostOnline() {
  $('btnHost').disabled = true; $('btnHost').textContent = 'Verbinde …';
  try { await Net.loadLib(); } catch (e) { alert(e.message); resetMenuBtns(); return; }
  const tryCode = (attempt) => {
    const code = U.code(5); peer = Net.makePeer(PEER_PREFIX + code);
    peer.on('open', () => { startHosting(true); S.code = code; renderLobby(true); resetMenuBtns(); });
    peer.on('connection', conn => {
      conn.on('open', () => { conns[conn.peer] = conn; });
      conn.on('data', d => onClientMsg(conn.peer, d, conn));
      conn.on('close', () => onClientLeft(conn.peer));
      conn.on('error', () => onClientLeft(conn.peer));
    });
    peer.on('error', e => {
      if (e.type === 'unavailable-id' && attempt < 3) { peer.destroy(); tryCode(attempt + 1); }
      else if (mode !== 'host') { alert('Online-Raum konnte nicht erstellt werden: ' + e.type); resetMenuBtns(); }
      else console.warn('Peer-Fehler', e);
    });
    peer.on('disconnected', () => { try { peer.reconnect(); } catch (e) { } });
  };
  tryCode(0);
}
async function joinRoom(code) {
  code = code.trim().toUpperCase(); if (code.length < 4) { toast('Bitte Raum-Code eingeben'); return; }
  $('btnJoin').disabled = true; $('btnJoin').textContent = '…';
  try { await Net.loadLib(); } catch (e) { alert(e.message); resetMenuBtns(); return; }
  peer = Net.makePeer();
  peer.on('open', id => {
    myId = id; mode = 'client';
    hostConn = Net.connect(peer, PEER_PREFIX + code);
    hostConn.on('open', () => { hostConn.send({ t: 'hello', prof: profile }); });
    hostConn.on('data', onHostMsg);
    hostConn.on('close', () => { if (mode === 'client') { alert('Verbindung zum Host verloren.'); leave(); } });
  });
  peer.on('error', e => { alert(e.type === 'peer-unavailable' ? 'Raum „' + code + '“ nicht gefunden.' : 'Verbindungsfehler: ' + e.type); leave(); });
}
function resetMenuBtns() { $('btnHost').disabled = false; $('btnHost').textContent = '🌐 Online-Raum erstellen'; $('btnJoin').disabled = false; $('btnJoin').textContent = 'Beitreten'; }
// Takt des Hosts in einem Worker, damit das Spiel auch weiterläuft, wenn der Host-Tab im Hintergrund ist
function startTicker(fn) {
  try {
    const w = new Worker(URL.createObjectURL(new Blob(['setInterval(function(){postMessage(0)},33)'], { type: 'text/javascript' })));
    w.onmessage = fn; return { stop: () => w.terminate() };
  } catch (e) { const id = setInterval(fn, 33); return { stop: () => clearInterval(id) }; }
}
function stopTicker() { if (hostTimer) hostTimer.stop(); hostTimer = null; }
function leave() {
  stopTicker();
  try { peer && peer.destroy(); } catch (e) { }
  peer = null; hostConn = null; for (const k in conns) delete conns[k];
  mode = 'menu'; V = null; S = null; me.epoch = -1; closeModal(); hideOverlays(); resetMenuBtns(); show('menu'); buildMenu();
}

// ---------- Host-Seite ----------
function onClientMsg(id, d, conn) {
  if (!d || typeof d !== 'object') return;
  if (d.t === 'hello') {
    if (S.phase !== 'lobby') { conn.send({ t: 'reject', reason: 'Das Spiel läuft bereits – warte auf die nächste Runde.' }); setTimeout(() => conn.close(), 500); return; }
    if (Object.keys(S.players).length >= 12) { conn.send({ t: 'reject', reason: 'Der Raum ist voll (max. 12 Pinguine).' }); return; }
    conns[id] = conn; addPlayer(id, d.prof || {}).lastSeen = now(); if (S.settings.total < Object.keys(S.players).length) S.settings.total = Object.keys(S.players).length;
    return;
  }
  const p = S.players[id]; if (!p) return;
  p.lastSeen = now();
  if (d.t === 'pos') {
    if (d.epoch !== p.epoch || !['play', 'reveal'].includes(S.phase) || p.isBot) return;
    if (!FLOORS[d.floor]) return;
    p.x = +d.x || 0; p.y = +d.y || 0; p.floor = d.floor; p.facing = d.facing; p.moving = !!d.moving; p.inVent = (p.role === 'imp' && VENTS[d.inVent]) ? d.inVent : null;
  } else if (d.t === 'act' && d.a && ['kill', 'report', 'emergency', 'task', 'fix', 'sab', 'vote', 'chat', 'answer', 'charge'].includes(d.a.k)) hostAction(id, d.a);
}
function onClientLeft(id) {
  delete conns[id]; if (!S || !S.players[id]) return;
  const p = S.players[id];
  if (S.phase === 'lobby') delete S.players[id];
  else { p.isBot = true; p.ai = newAI(); p.name = p.name + ' (Bot)'; if (S.meeting) S.meeting.chat.push({ id: 'sys', name: 'System', color: 'weiss', text: p.name.replace(' (Bot)', '') + ' hat das Spiel verlassen – ein Bot übernimmt.' }); }
}
function hostLoop(dt) {
  if (!S) return;
  const p = S.players[myId];
  if (p && p.epoch === me.epoch && ['play', 'reveal'].includes(S.phase)) { p.x = me.x; p.y = me.y; p.floor = me.floor; p.facing = me.facing; p.moving = me.moving; p.inVent = me.inVent; }
  hostTick(dt);
  const t = now();
  for (const id of Object.keys(conns)) { const q = S.players[id]; if (q && !q.isBot && q.lastSeen && t - q.lastSeen > 15) { try { conns[id].close(); } catch (e) { } onClientLeft(id); } }
  if (t - lastSnapSend > (S.phase === 'lobby' ? 0.25 : 0.066)) {
    lastSnapSend = t;
    for (const [id, c] of Object.entries(conns)) { if (S.players[id]) { try { c.send(buildSnap(id)); } catch (e) { } } }
  }
  V = buildSnap(myId);
}

// ---------- Client-Seite ----------
function onHostMsg(d) {
  if (!d) return;
  if (d.t === 'snap') V = d;
  else if (d.t === 'reject') { alert(d.reason); leave(); }
}
function act(a) {
  if (mode === 'host') hostAction(myId, a);
  else if (hostConn) hostConn.send({ t: 'act', a });
}

// ---------- Lobby ----------
const SETTING_DEFS = [
  { k: 'grade', label: 'Klasse', opts: [5, 6, 7, 8, 9, 10, 11, 12, 13].map(n => [n, 'Klasse ' + n + (n === 11 ? ' (Einführungsphase)' : n >= 12 ? ' (Studienstufe)' : '')]) },
  { k: 'topic', label: 'Thema', dyn: s => [['mix', 'Alle Themen der Klasse (gemischt)'], ...T.topicsFor(s.grade, false).map(t => [t.id, t.name])] },
  { k: 'review', label: 'Auch Themen früherer Klassen', opts: [[false, 'Nein'], [true, 'Ja (Wiederholung)']], only: s => s.topic === 'mix' },
  { k: 'tasks', label: 'Aufgaben pro Pinguin', opts: [[4, 4], [6, 6], [8, 8], [10, 10]] },
  { k: 'total', label: 'Pinguine insgesamt (Rest = Bots)', opts: [4, 5, 6, 7, 8, 9, 10, 11, 12].map(n => [n, n]), game: true },
  { k: 'imps', label: 'Schummel-Pinguine', opts: [[1, 1], [2, 2], [3, 3]], game: true },
  { k: 'killCd', label: 'Einfrier-Abklingzeit', opts: [[20, '20 s'], [30, '30 s'], [40, '40 s'], [50, '50 s']], game: true },
  { k: 'meet', game: true, label: 'Besprechungszeit', opts: [[45, '45 s'], [75, '75 s'], [100, '100 s'], [130, '130 s']] },
  { k: 'speed', game: true, label: 'Lauftempo', opts: [[0.8, 'gemütlich'], [1, 'normal'], [1.25, 'flott']] },
  { k: 'confirm', game: true, label: 'Rolle beim Rauswählen zeigen', opts: [[true, 'Ja'], [false, 'Nein']] },
];
let lobbySig = '';
function renderLobby(force) {
  if (!V) return;
  const sig = JSON.stringify([V.code, V.settings, V.players.map(p => [p.id, p.name, p.color, p.species])]);
  if (!force && sig === lobbySig) return; lobbySig = sig;
  const isHost = mode === 'host';
  const info = $('roomInfo');
  if (V.code) {
    const link = location.origin + location.pathname + '?room=' + V.code;
    info.innerHTML = `<div class="codebox">Raum-Code <b>${U.esc(V.code)}</b></div><div class="linkrow"><input readonly value="${U.esc(link)}" id="invLink"><button id="btnCopy">Link kopieren</button></div>`;
    $('btnCopy').onclick = () => { const i = $('invLink'); i.select(); try { navigator.clipboard.writeText(i.value); } catch (e) { document.execCommand('copy'); } toast('Einladungslink kopiert!'); };
  } else info.innerHTML = S && S.practice ? '<div class="codebox">🧭 Übungsmodus: allein, ohne Schummel-Pinguin, alle Stationen</div>' : '<div class="codebox">Einzelspieler-Runde mit Bots</div>';
  const pl = $('plist'); pl.innerHTML = '';
  V.players.forEach(p => {
    const d = document.createElement('div'); d.className = 'pl'; d.appendChild(dinoCanvas(p.color, p.species, 46));
    const n = document.createElement('span'); n.textContent = p.name + (p.id === myId ? ' (du)' : '') + (p.id === 'host' ? ' 👑' : ''); d.appendChild(n); pl.appendChild(d);
  });
  const humans = V.players.length;
  const bots = Math.max(0, V.settings.total - humans);
  const note = document.createElement('div'); note.className = 'botnote'; note.textContent = S && S.practice ? 'Keine Bots im Übungsmodus' : bots ? `+ ${bots} Bot-Pinguin${bots > 1 ? 'e' : ''} beim Start` : 'Keine Bots'; pl.appendChild(note);
  const box = $('settingsBox'); box.innerHTML = '';
  SETTING_DEFS.forEach(sd => {
    if (sd.game && S && S.practice) return; if (sd.only && !sd.only(V.settings)) return;
    const row = document.createElement('label'); row.className = 'set';
    const l = document.createElement('span'); l.textContent = sd.label; row.appendChild(l);
    const sel = document.createElement('select'); sel.disabled = !isHost;
    (sd.dyn ? sd.dyn(V.settings) : sd.opts).forEach(([v, t]) => { const o = document.createElement('option'); o.value = String(v); o.textContent = t; if (String(V.settings[sd.k]) === String(v)) o.selected = true; sel.appendChild(o); });
    sel.onchange = () => { let v = sel.value; if (sd.k === 'confirm' || sd.k === 'review') v = v === 'true'; else if (sd.k !== 'topic') v = +v; S.settings[sd.k] = v; if (sd.k === 'grade') S.settings.topic = 'mix'; V = buildSnap(myId); renderLobby(true); };
    row.appendChild(sel); box.appendChild(row);
  });
  $('btnStart').classList.toggle('hidden', !isHost);
  $('waitHost').classList.toggle('hidden', isHost);
}

// ---------- Eingabe ----------
const keys = {}; const joy = { on: false, x: 0, y: 0, id: null };
addEventListener('keydown', e => {
  if (e.code === 'Escape') { closeModal(); $('sabMenu').classList.add('hidden'); if (mapOn) toggleMap(); return; }
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
  keys[e.code] = true;
  if (!V || mode === 'menu') return;
  if (e.code === 'Escape') closeModal();
  if (modalOpen()) return;
  if (['KeyE', 'Space', 'Enter'].includes(e.code)) { e.preventDefault(); doUse(); }
  if (e.code === 'KeyR') doReport();
  if (e.code === 'KeyQ') doKill();
  if (e.code === 'KeyV') doVent();
  if (e.code === 'KeyM' || e.code === 'Tab') { e.preventDefault(); toggleMap(); }
  if (me.inVent && (e.code === 'ArrowLeft' || e.code === 'KeyA')) ventMove(-1);
  if (me.inVent && (e.code === 'ArrowRight' || e.code === 'KeyD')) ventMove(1);
});
addEventListener('keyup', e => { keys[e.code] = false; });
addEventListener('blur', () => { for (const k in keys) keys[k] = false; });
function setupJoystick() {
  const zone = $('joyzone'), base = $('joy'), knob = $('joyKnob');
  zone.addEventListener('pointerdown', e => { joy.on = true; joy.id = e.pointerId; joy.ox = e.clientX; joy.oy = e.clientY; base.style.left = (e.clientX - 60) + 'px'; base.style.top = (e.clientY - 60) + 'px'; base.classList.add('on'); zone.setPointerCapture(e.pointerId); });
  zone.addEventListener('pointermove', e => { if (!joy.on || e.pointerId !== joy.id) return; let dx = e.clientX - joy.ox, dy = e.clientY - joy.oy; const d = Math.hypot(dx, dy); if (d > 50) { dx *= 50 / d; dy *= 50 / d; } joy.x = dx / 50; joy.y = dy / 50; knob.style.transform = `translate(${dx}px,${dy}px)`; });
  const end = () => { joy.on = false; joy.x = joy.y = 0; knob.style.transform = ''; base.classList.remove('on'); };
  zone.addEventListener('pointerup', end); zone.addEventListener('pointercancel', end);
}

// ---------- Bewegung ----------
function myP() { return V && V.players.find(p => p.id === myId); }
function syncEpoch() {
  if (!V || !V.you) return;
  if (V.you.epoch !== me.epoch) {
    me.x = V.you.x; me.y = V.you.y; me.floor = V.you.floor; me.inVent = V.you.inVent || null; me.epoch = V.you.epoch;
  }
}
function moveMe(dt) {
  me.moving = false;
  if (!V || V.phase !== 'play' || modalOpen() || me.inVent) return;
  let vx = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0);
  let vy = (keys.KeyS || keys.ArrowDown ? 1 : 0) - (keys.KeyW || keys.ArrowUp ? 1 : 0);
  if (joy.on) { vx = joy.x; vy = joy.y; }
  const l = Math.hypot(vx, vy); if (l < 0.15) return; if (l > 1) { vx /= l; vy /= l; }
  const alive = V.you && V.you.alive;
  const sp = SPEED * (V.settings.speed || 1) * (alive ? 1 : 1.2);
  const F = FLOORS[me.floor];
  let rest = Math.min(dt, 0.1);
  while (rest > 0) {
    const st = Math.min(rest, 0.02); rest -= st;
    const nx = me.x + vx * sp * st, ny = me.y + vy * sp * st;
    if (!alive) { me.x = U.clamp(nx, 20, F.w - 20); me.y = U.clamp(ny, 20, F.h - 20); }
    else { if (canStand(F, nx, me.y)) me.x = nx; if (canStand(F, me.x, ny)) me.y = ny; }
  }
  if (Math.abs(vx) > 0.1) me.facing = vx > 0 ? 1 : -1;
  me.moving = true; me.anim += dt;
}
let lastPing = 0;
function sendPos() {
  if (mode !== 'client' || !hostConn || !V) return;
  const t = now();
  if (t - lastPing > 2) { lastPing = t; try { hostConn.send({ t: 'ping' }); } catch (e) { } }
  if (!['play', 'reveal'].includes(V.phase)) return;
  if (t - lastPosSend < 0.05) return; lastPosSend = t;
  hostConn.send({ t: 'pos', x: Math.round(me.x), y: Math.round(me.y), floor: me.floor, facing: me.facing, moving: me.moving, inVent: me.inVent, epoch: me.epoch });
}

// ---------- Interaktionen ----------
function interactions() {
  const out = { use: null, report: null, kill: null, vent: null };
  if (!V || V.phase !== 'play' || !V.you || me.inVent) { if (me.inVent) out.vent = { exit: true }; return out; }
  const alive = V.you.alive, imp = V.you.role === 'imp', f = me.floor;
  const d = (x, y) => U.dist(me.x, me.y, x, y);
  // Aufgaben
  for (const tk of V.you.tasks) {
    if (tk.done || localDone.has(tk.s)) continue; const st = STATION_BY_ID[tk.s];
    if (st.floor === f && d(st.x, st.y) < USE_RANGE) { out.use = imp ? (alive && V.you.killLeft > 0 ? { kind: 'charge', st, tk, label: st.name + ' (Frost-Energie sammeln)' } : null) : { kind: 'task', st, tk, label: st.name }; if (out.use) break; }
  }
  if (!out.use && alive && V.sab.lights && f === FUSEBOX.floor && d(FUSEBOX.x, FUSEBOX.y) < 90) out.use = { kind: 'fix', label: 'Sicherungskasten reparieren' };
  if (!out.use && alive && f === EMERGENCY.floor && d(EMERGENCY.x, EMERGENCY.y) < 110) out.use = { kind: 'emergency', label: V.you.emergencyUsed ? 'Notfall-Glocke (schon benutzt)' : V.emergencyLeft > 0 ? `Notfall-Glocke (${Math.ceil(V.emergencyLeft)} s)` : V.sab.lights ? 'Notfall-Glocke (Stromausfall!)' : 'Notfall-Glocke läuten' };
  if (alive) {
    let bd = REPORT_RANGE; for (const b of V.bodies) if (b.floor === f && d(b.x, b.y) < bd) { bd = d(b.x, b.y); out.report = b; }
  }
  if (alive && imp) {
    let kd = KILL_RANGE; for (const p of V.players) { if (p.id === myId || !p.alive || p.imp || p.inVent || p.floor !== f) continue; const r = R[p.id] || p; const dd = d(r.x, r.y); if (dd < kd) { kd = dd; out.kill = p; } }
    for (const v of Object.values(VENTS)) if (v.floor === f && d(v.x, v.y) < 60) { out.vent = { v }; break; }
  }
  return out;
}
let IA = { use: null, report: null, kill: null, vent: null };
function doUse() {
  const u = IA.use; if (!u) return;
  if (u.kind === 'task') openTask(u.st, u.tk);
  else if (u.kind === 'charge') openQuiz(u.st.name + ' · Frost-Energie', () => { act({ k: 'charge' }); toast('❄️ Frost-Energie gesammelt: Einfrieren 8 s früher bereit'); });
  else if (u.kind === 'fix') openMini('fuses', 0, 'Sicherungskasten', () => act({ k: 'fix' }));
  else if (u.kind === 'emergency') { if (!V.you.emergencyUsed && V.emergencyLeft <= 0 && !V.sab.lights) act({ k: 'emergency' }); else SFX.bad(); }
  else if (u.kind === 'trans') {
    me.floor = u.tr.to; const p = nearestStand(FLOORS[me.floor], u.tr.tx, u.tr.ty); me.x = p.x; me.y = p.y; SFX.lift(); fade();
    if (mode === 'host') hostLoop(0);
  }
}
function doReport() { if (IA.report) act({ k: 'report', body: IA.report.id }); }
function doKill() { if (IA.kill && V.you.killLeft <= 0) { act({ k: 'kill', target: IA.kill.id }); SFX.kill(); } }
function doVent() {
  if (me.inVent) { const v = VENTS[me.inVent]; me.inVent = null; const p = nearestStand(FLOORS[v.floor], v.x, v.y + 28); me.x = p.x; me.y = p.y; return; }
  if (IA.vent && IA.vent.v) { me.inVent = IA.vent.v.id; me.x = IA.vent.v.x; me.y = IA.vent.v.y; beep(180, .08, 'sine'); }
}
function ventMove(dir) {
  const v = VENTS[me.inVent]; const i = v.net.indexOf(v.id); const nv = VENTS[v.net[(i + dir + v.net.length) % v.net.length]];
  me.inVent = nv.id; me.floor = nv.floor; me.x = nv.x; me.y = nv.y; beep(240, .05, 'sine'); fade();
}
function fade() { const f = $('fade'); f.classList.remove('go'); void f.offsetWidth; f.classList.add('go'); }

// ---------- Aufgaben-Modal ----------
let modalCtx = null;
function modalOpen() { return !$('modal').classList.contains('hidden'); }
function openMini(game, diff, title, onDone, variant) {
  const body = $('mbody'); body.innerHTML = '';
  const dn = ['leicht', 'mittel', 'schwer'][diff];
  $('mtitle').textContent = title + (game !== 'fuses' ? ` · ${dn}` : '');
  $('modal').classList.remove('hidden');
  let fin = false;
  modalCtx = { game };
  MINIGAMES[game].create(body, diff, () => { if (fin) return; fin = true; SFX.task(); onDone(); setTimeout(closeModal, 900); }, variant);
}
// Aufgabenpool aus Klasse und Thema der Runde
function quizPool() {
  const st = V.settings; if (st.topic && st.topic !== 'mix' && T.byId[st.topic]) return [st.topic];
  return T.topicsFor(st.grade, st.review).map(t => t.id);
}
function openQuiz(title, onSolved) {
  const body = $('mbody'); body.innerHTML = '';
  $('mtitle').textContent = title; $('modal').classList.remove('hidden');
  const pool = quizPool(), topic = U.pick(pool); let fin = false; modalCtx = { game: 'quiz' };
  renderQuiz(body, () => T.make(topic), (q, ok) => { act({ k: 'answer', topic: q.topic, ok }); if (!ok) SFX.bad(); },
    () => { if (fin) return; fin = true; SFX.task(); onSolved(); setTimeout(closeModal, 1100); });
}
function openTask(st, tk) {
  openQuiz(st.name, () => { localDone.add(tk.s); act({ k: 'task', s: tk.s }); toast('✅ ' + st.name + ' erledigt!'); });
}
function closeModal() { $('modal').classList.add('hidden'); $('mbody').innerHTML = ''; modalCtx = null; }

// ---------- Darstellung ----------
const cv = $('cv'), ctx = cv.getContext('2d');
const fogC = document.createElement('canvas'), fctx = fogC.getContext('2d');
let W = 0, H = 0, DPR = 1, scale = 1, rays = null, visR = 0;
function resize() {
  DPR = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight;
  cv.width = W * DPR; cv.height = H * DPR; fogC.width = cv.width; fogC.height = cv.height;
  scale = Math.max(W < 700 ? 0.6 : 0.5, Math.min(W / 1150, H / 720));
}
addEventListener('resize', resize);
const NR = 200;
function computeRays(F, x, y, r) {
  const out = new Float32Array(NR);
  for (let i = 0; i < NR; i++) {
    const a = i / NR * Math.PI * 2, dx = Math.cos(a), dy = Math.sin(a); let d = 0;
    while (d < r) { d += 7; if (!visAt(F, x + dx * d, y + dy * d)) { d += 10; break; } }
    out[i] = Math.min(d, r);
  }
  return out;
}
function seen(x, y) {
  if (!rays) return true;
  const dx = x - me.x, dy = y - me.y, d = Math.hypot(dx, dy); if (d > visR) return false;
  let a = Math.atan2(dy, dx); if (a < 0) a += Math.PI * 2;
  return d <= rays[Math.round(a / (Math.PI * 2) * NR) % NR] + 14;
}
function updateVision() {
  const F = FLOORS[me.floor], alive = V.you ? V.you.alive : true, imp = V.you && V.you.role === 'imp';
  visR = imp ? VIS_IMP : V.sab.lights ? VIS_DARK : VIS_CREW;
  rays = alive && !me.inVent ? computeRays(F, me.x, me.y, visR) : (me.inVent ? computeRays(F, me.x, me.y, 200) : null);
  if (me.inVent) visR = 200;
}
function gatherEntities(dt) {
  const alive = V.you ? V.you.alive : true;
  // Dinos
  const list = [];
  for (const p of V.players) {
    if (p.floor !== me.floor && p.id !== myId) continue;
    let r = R[p.id];
    if (p.id === myId) { r = R[myId] || (R[myId] = {}); r.floor = me.floor; r.x = me.x; r.y = me.y; r.facing = me.facing; r.moving = me.moving; r.anim = me.anim; }
    else {
      if (!r || r.floor !== p.floor || U.dist(r.x, r.y, p.x, p.y) > 260) r = R[p.id] = { x: p.x, y: p.y, floor: p.floor, anim: 0 };
      const k = Math.min(1, dt * 14); r.x += (p.x - r.x) * k; r.y += (p.y - r.y) * k; r.facing = p.facing; r.moving = p.moving; if (p.moving) r.anim += dt;
    }
    if (p.id === myId && me.inVent) continue;
    if (p.id !== myId && p.inVent) continue;
    if (!p.alive && alive) continue;
    if (p.id !== myId && !seen(r.x, r.y)) continue;
    list.push([p, r]);
  }
  list.sort((a, b) => a[1].y - b[1].y);
  return list;
}
let view3d = false;
function render(dt) {
  if (!V || !['reveal', 'play', 'meeting', 'result', 'eject', 'end'].includes(V.phase)) return;
  updateVision();
  const list = gatherEntities(dt);
  const use3d = view3d && R3.ok;
  cv.classList.toggle('hidden', use3d); $('gl').classList.toggle('hidden', !use3d); $('ov').classList.toggle('hidden', !use3d);
  if (use3d) { render3d(dt, list); return; }
  const F = FLOORS[me.floor]; if (!floorImg[me.floor]) floorImg[me.floor] = renderFloor(me.floor);
  const alive = V.you ? V.you.alive : true, imp = V.you && V.you.role === 'imp';
  const s = scale * DPR;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = F.bg; ctx.fillRect(0, 0, cv.width, cv.height);
  const camX = me.x, camY = me.y - 20;
  ctx.setTransform(s, 0, 0, s, cv.width / 2 - camX * s, cv.height / 2 - camY * s);
  const vw = W / scale, vh = H / scale;
  const sx = U.clamp(camX - vw / 2, 0, F.w), sy = U.clamp(camY - vh / 2, 0, F.h);
  const sw = Math.min(F.w - sx, vw + 2), sh = Math.min(F.h - sy, vh + 2);
  if (sw > 0 && sh > 0) ctx.drawImage(floorImg[me.floor], sx, sy, sw, sh, sx, sy, sw, sh);
  // Schächte (Impostosaurier sehen sie leuchten)
  if (imp && alive) for (const v of Object.values(VENTS)) if (v.floor === me.floor) { ctx.strokeStyle = 'rgba(255,60,60,.7)'; ctx.lineWidth = 3; ctx.strokeRect(v.x - 21, v.y - 15, 42, 30); }
  // Fossilien
  for (const b of V.bodies) if (b.floor === me.floor && seen(b.x, b.y)) drawFossil(ctx, b.x, b.y, COLOR_HEX[b.color]);
  for (const [p, r] of list) {
    drawDino(ctx, r.x, r.y, COLOR_HEX[p.color], p.species, r.facing, r.anim, { moving: r.moving, ghost: !p.alive });
    ctx.font = 'bold 13px system-ui, sans-serif'; ctx.textAlign = 'center';
    const ny = r.y - (p.species === 'bronto' ? 68 : 52);
    ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(0,0,0,.7)'; ctx.strokeText(p.name, r.x, ny);
    ctx.fillStyle = p.imp && imp ? '#ff4d4d' : '#fff'; ctx.fillText(p.name, r.x, ny);
  }
  // Nebel
  if (rays) {
    fctx.setTransform(1, 0, 0, 1, 0, 0); fctx.globalCompositeOperation = 'source-over'; fctx.clearRect(0, 0, fogC.width, fogC.height);
    fctx.fillStyle = 'rgba(5,7,12,0.9)'; fctx.fillRect(0, 0, fogC.width, fogC.height);
    fctx.setTransform(s, 0, 0, s, cv.width / 2 - camX * s, cv.height / 2 - camY * s);
    fctx.globalCompositeOperation = 'destination-out';
    const gr = fctx.createRadialGradient(me.x, me.y, visR * 0.55, me.x, me.y, visR);
    gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    fctx.fillStyle = gr; fctx.beginPath();
    for (let i = 0; i < NR; i++) { const a = i / NR * Math.PI * 2; const px = me.x + Math.cos(a) * rays[i], py = me.y + Math.sin(a) * rays[i]; i ? fctx.lineTo(px, py) : fctx.moveTo(px, py); }
    fctx.closePath(); fctx.fill();
    ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(fogC, 0, 0); ctx.restore();
  }
  // Aufgaben-Markierungen (durch den Nebel sichtbar)
  const tt = performance.now() / 1000;
  if (V.you && V.phase === 'play') {
    if (V.you.role === 'crew' && !(V.sab.commsLeft > 0)) for (const tk of V.you.tasks) {
      if (tk.done || localDone.has(tk.s)) continue; const st = STATION_BY_ID[tk.s]; if (st.floor !== me.floor) continue;
      marker(st.x, st.y - 10 + Math.sin(tt * 4) * 4, '#ffd84d', '!');
    }
    if (V.sab.lights && me.floor === FUSEBOX.floor) marker(FUSEBOX.x, FUSEBOX.y - 14 + Math.sin(tt * 6) * 4, '#ff5a5a', '⚡');
  }
  // Interaktionsring
  const u = IA.use; if (u && u.kind === 'task') { ctx.strokeStyle = '#ffd84d'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(u.st.x, u.st.y, 26 + Math.sin(tt * 6) * 3, 0, 7); ctx.stroke(); }
}
function marker(x, y, col, txt) {
  ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, 12, 0, 7); ctx.fill(); ctx.strokeStyle = 'rgba(0,0,0,.6)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#1b1b1b'; ctx.font = 'bold 15px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, x, y + 1); ctx.textBaseline = 'alphabetic';
}

// ---------- Minikarte ----------
let mapOn = false;
function toggleMap() { mapOn = !mapOn; $('mapwrap').classList.toggle('hidden', !mapOn); }
function drawMinimap() {
  if (!mapOn || !V) return;
  const mc = $('minimap'), F = FLOORS[me.floor]; if (!floorImg[me.floor]) floorImg[me.floor] = renderFloor(me.floor);
  const mw = Math.min(560, innerWidth - 40), k = mw / F.w; mc.width = mw * 2; mc.height = F.h * k * 2; mc.style.width = mw + 'px';
  const g = mc.getContext('2d'); g.scale(2 * k, 2 * k); g.globalAlpha = .9; g.drawImage(floorImg[me.floor], 0, 0); g.globalAlpha = 1;
  if (V.you && V.you.role === 'crew' && !(V.sab.commsLeft > 0)) for (const tk of V.you.tasks) { if (tk.done || localDone.has(tk.s)) continue; const st = STATION_BY_ID[tk.s]; if (st.floor !== me.floor) continue; g.fillStyle = '#ffd84d'; g.beginPath(); g.arc(st.x, st.y + 10, 9 / k * 0.35, 0, 7); g.fill(); }
  for (const tr of TRANSITIONS) if (tr.floor === me.floor) { g.fillStyle = '#4dc3ff'; g.fillRect(tr.x - 14, tr.y - 14, 28, 28); }
  g.fillStyle = COLOR_HEX[profile.color] || '#fff'; g.strokeStyle = '#fff'; g.lineWidth = 3 / k * 0.3; g.beginPath(); g.arc(me.x, me.y, 8 / k * 0.35, 0, 7); g.fill(); g.stroke();
  $('mapTitle').textContent = F.name + ' · gelb = deine Aufgaben';
}

// ---------- HUD ----------
let hudSig = '', lastBanner = '';
function updateHUD() {
  if (!V || !V.you) return;
  const you = V.you, imp = you.role === 'imp';
  $('progbar').style.width = (V.prog.total ? 100 * V.prog.done / V.prog.total : 0) + '%';
  const comms = V.sab.commsLeft > 0 && !imp;
  const sig = JSON.stringify([you.tasks, [...localDone], imp, you.alive, comms, you.stats && you.stats.ok, you.stats && you.stats.wrong]);
  if (sig !== hudSig) {
    hudSig = sig; const tl = $('tasklist'); tl.innerHTML = '';
    const open = you.tasks.filter(t => !(t.done || localDone.has(t.s))).length;
    $('taskToggle').textContent = (imp ? 'Tarn-Aufgaben' : `Aufgaben: ${open} offen`) + ' ▾';
    const head = document.createElement('div'); head.className = 'thead';
    head.textContent = (S && S.explore) ? '🧭 Übungsmodus – alle Stationen:' : imp ? '🧊 Schummel-Pinguin – Tarn-Aufgaben:' : (you.alive ? 'Deine Aufgaben:' : '❄️ Frostgeist – Aufgaben weiter lösen:');
    tl.appendChild(head);
    if (imp) { const d = document.createElement('div'); d.className = 'impnote'; d.textContent = 'Friere die Crew ein, ohne erwischt zu werden. Rechnen an Stationen lädt Frost-Energie (Einfrieren früher bereit). Lüftungsschächte: V · Sabotage: Knopf (mit Rechenaufgabe)'; tl.appendChild(d); }
    if (comms) { const d = document.createElement('div'); d.className = 'impnote'; d.textContent = '📡 Funkstörung! Aufgabenliste nicht verfügbar …'; tl.appendChild(d); }
    if (you.stats && you.stats.ok + you.stats.wrong > 0) { const d = document.createElement('div'); d.className = 'qstat'; d.textContent = `✓ ${you.stats.ok} richtig · ✗ ${you.stats.wrong} falsch`; tl.appendChild(d); }
    if (!comms) for (const tk of you.tasks) {
      const st = STATION_BY_ID[tk.s], done = tk.done || localDone.has(tk.s);
      const d = document.createElement('div'); d.className = 'task' + (done ? ' done' : '');
      d.textContent = `${st.room}: ${st.name}`; tl.appendChild(d);
    }
  }
  $('roomLabel').textContent = roomAt(me.floor, me.x, me.y);
  let banner = '';
  if (V.sab.lights) banner = '❄️ Schneesturm-Stromausfall! Sicherungskasten im Generatorraum reparieren';
  if (V.sab.commsLeft > 0) banner += (banner ? ' · ' : '') + `📡 Funkstörung – Aufgabenliste weg (${Math.ceil(V.sab.commsLeft)} s)`;
  if (banner !== lastBanner) { if (banner && !lastBanner) SFX.alarm(); lastBanner = banner; }
  $('banner').textContent = banner; $('banner').classList.toggle('hidden', !banner);
  // Knöpfe
  const ia = IA, setB = (id, on, txt) => { const b = $(id); b.classList.toggle('off', !on); if (txt != null) b.querySelector('small').textContent = txt; };
  setB('bUse', !!ia.use);
  setB('bReport', !!ia.report);
  $('bKill').classList.toggle('hidden', !imp || !you.alive);
  setB('bKill', !!ia.kill && you.killLeft <= 0, you.killLeft > 0 ? Math.ceil(you.killLeft) + ' s' : 'Q');
  $('bVent').classList.toggle('hidden', !imp || !you.alive);
  setB('bVent', !!ia.vent);
  $('bSab').classList.toggle('hidden', !imp || !you.alive);
  setB('bSab', V.sab.cdLeft <= 0 && !V.sab.lights, V.sab.cdLeft > 0 ? Math.ceil(V.sab.cdLeft) + ' s' : '');
  $('ventNav').classList.toggle('hidden', !me.inVent);
  $('prompt').textContent = me.inVent ? 'Im Schacht · ◀ ▶ wechseln · V aussteigen' : ia.use ? '[E] ' + ia.use.label : ia.report ? '[R] Eingefrorenen Pinguin melden!' : '';
}

// ---------- Overlays: Rollen, Besprechung, Auswurf, Ende ----------
let lastPhase = null, lastAlive = true, meetSig = '', chatCount = 0, selVote = null;
function hideOverlays() { for (const id of ['reveal', 'meeting', 'ejectOv', 'endOv', 'deathOv']) $(id).classList.add('hidden'); }
function syncPhase() {
  if (!V) return;
  const ph = V.phase;
  if (ph !== lastPhase) {
    const prev = lastPhase; lastPhase = ph;
    if (ph === 'lobby') { hideOverlays(); closeModal(); show('lobby'); localDone.clear(); hudSig = ''; renderLobby(true); }
    else { show('game'); }
    if (ph === 'reveal') { hideOverlays(); closeModal(); localDone.clear(); hudSig = ''; showReveal(); lastAlive = true; }
    if (ph === 'play') { hideOverlays(); }
    if (ph === 'meeting') { closeModal(); hideOverlays(); $('meeting').classList.remove('hidden'); meetSig = ''; chatCount = 0; selVote = null; $('mchatlog').innerHTML = ''; SFX.alarm(); me.inVent = null; }
    if (ph === 'eject') { hideOverlays(); showEject(); }
    if (ph === 'end') { hideOverlays(); closeModal(); showEnd(); }
    void prev;
  }
  if (ph === 'lobby') renderLobby(false);
  if (ph === 'meeting' || ph === 'result') updateMeeting();
  if (V.you && lastAlive && !V.you.alive && ph === 'play') { closeModal(); SFX.kill(); const d = $('deathOv'); d.classList.remove('hidden'); d.innerHTML = '<div class="big">🧊 Du wurdest eingefroren!</div><div>Du bist jetzt ein Frostgeist. Du kannst durch Wände schweben ' + (V.you.role === 'crew' ? 'und weiter Aufgaben lösen – jede zählt für die Crew!' : '.') + '</div>'; setTimeout(() => d.classList.add('hidden'), 3800); }
  if (V.you) lastAlive = V.you.alive;
}
function showReveal() {
  const r = $('reveal'); r.classList.remove('hidden'); r.innerHTML = '';
  const imp = V.you.role === 'imp';
  const nImp = Object.keys(V.players).length && V.players.filter(p => p.imp).length;
  const box = document.createElement('div'); box.className = 'revbox ' + (imp ? 'imp' : 'crew');
  box.innerHTML = `<div class="role">${imp ? 'SCHUMMEL-PINGUIN' : 'CREW-PINGUIN'}</div>`;
  const row = document.createElement('div'); row.className = 'revdinos';
  const mine = V.players.find(p => p.id === myId); row.appendChild(dinoCanvas(mine.color, mine.species, 110));
  if (imp) V.players.filter(p => p.imp && p.id !== myId).forEach(p => row.appendChild(dinoCanvas(p.color, p.species, 90)));
  box.appendChild(row);
  const txt = document.createElement('div'); txt.className = 'revtxt';
  const impCount = Math.max(1, Math.min(V.settings.imps, Math.floor((V.players.length - 1) / 3)));
  txt.textContent = imp ? (nImp > 1 ? 'Deine Komplizen: ' + V.players.filter(p => p.imp && p.id !== myId).map(p => p.name).join(', ') + '. ' : '') + 'Friere die Crew ein, ohne erwischt zu werden! Rechnen an Stationen lädt deine Frost-Energie auf.'
    : `Unter euch ${impCount === 1 ? 'ist 1 Schummel-Pinguin' : 'sind ' + impCount + ' Schummel-Pinguine'}. Löst die Mathe-Aufgaben an den Stationen und findet sie!`;
  box.appendChild(txt); r.appendChild(box);
}
function updateMeeting() {
  const m = V.meeting; if (!m) return;
  $('meeting').classList.remove('hidden');
  const res = m.result;
  $('mhead').innerHTML = m.body ? `🧊 <b>${U.esc(m.callerName)}</b> hat <b>${U.esc(m.body.name)}</b> eingefroren gefunden · Fundort: ${U.esc(m.body.room)}` : `🚨 <b>${U.esc(m.callerName)}</b> hat eine Notfall-Besprechung einberufen`;
  $('mtimer').textContent = res ? 'Ergebnis' : `Abstimmung endet in ${Math.ceil(m.left)} s`;
  const youAlive = V.you && V.you.alive, myVote = m.myVote;
  const sig = JSON.stringify([m.voted, myVote, res, selVote, V.players.map(p => p.alive)]);
  if (sig !== meetSig) {
    meetSig = sig; const grid = $('mgrid'); grid.innerHTML = '';
    for (const p of V.players) {
      const c = document.createElement('div'); c.className = 'card' + (p.alive ? '' : ' dead') + (selVote === p.id ? ' sel' : '') + (myVote === p.id ? ' myvote' : '');
      c.appendChild(dinoCanvas(p.color, p.species, 46, { ghost: false }));
      const info = document.createElement('div'); info.className = 'cinfo';
      const nm = document.createElement('div'); nm.className = 'cname'; nm.textContent = p.name + (p.id === myId ? ' (du)' : ''); if (p.imp && V.you.role === 'imp') nm.style.color = '#ff6b6b';
      info.appendChild(nm);
      const sub = document.createElement('div'); sub.className = 'csub';
      if (!p.alive) sub.textContent = '🧊 eingefroren';
      else if (res) { const voters = Object.entries(res.votes).filter(([, t]) => t === p.id).map(([v]) => v); voters.forEach(v => { const vp = V.players.find(q => q.id === v); if (vp) { const dot = document.createElement('span'); dot.className = 'vdot'; dot.style.background = COLOR_HEX[vp.color]; dot.title = vp.name; sub.appendChild(dot); } }); }
      else if (m.voted.includes(p.id)) sub.textContent = '✔ hat abgestimmt';
      info.appendChild(sub); c.appendChild(info);
      if (selVote === p.id && !res) { const b = document.createElement('button'); b.className = 'confirm'; b.textContent = 'Stimme abgeben'; b.onclick = e => { e.stopPropagation(); act({ k: 'vote', target: p.id }); selVote = null; SFX.vote(); }; c.appendChild(b); }
      if (youAlive && p.alive && myVote === undefined && !res) c.onclick = () => { selVote = selVote === p.id ? null : p.id; meetSig = ''; };
      grid.appendChild(c);
    }
    const sk = $('mskip');
    if (res) { const n = Object.values(res.votes).filter(t => t === 'skip').length; sk.textContent = `Übersprungen: ${n}`; sk.disabled = true; }
    else { sk.textContent = myVote === 'skip' ? 'Übersprungen ✔' : myVote ? 'Du hast abgestimmt' : 'Abstimmung überspringen'; sk.disabled = !youAlive || myVote !== undefined; }
  }
  if (m.chat.length !== chatCount) {
    const log = $('mchatlog');
    for (let i = chatCount; i < m.chat.length; i++) {
      const c = m.chat[i]; const d = document.createElement('div'); d.className = 'cmsg';
      const dot = document.createElement('span'); dot.className = 'vdot'; dot.style.background = COLOR_HEX[c.color] || '#999'; d.appendChild(dot);
      const b = document.createElement('b'); b.textContent = c.name + ': '; d.appendChild(b); d.appendChild(document.createTextNode(c.text)); log.appendChild(d);
    }
    chatCount = m.chat.length; log.scrollTop = log.scrollHeight;
  }
  $('mchatin').disabled = !youAlive || !!res;
  $('mchatin').placeholder = youAlive ? 'Nachricht … (Enter)' : 'Frostgeister schweigen ❄️';
}
function showEject() {
  const e = V.eject; const ov = $('ejectOv'); ov.classList.remove('hidden');
  let txt;
  if (!e || !e.id) txt = 'Niemand treibt davon. (Übersprungen / Gleichstand)';
  else txt = `${e.name} treibt auf einer Eisscholle davon. 🌊` + (e.wasImp === undefined ? '' : e.wasImp ? ` ${e.name} war ein Schummel-Pinguin.` : ` ${e.name} war kein Schummel-Pinguin.`);
  if (e && e.wasImp !== undefined || (e && !e.id)) txt += `\n${e.impsLeft} Schummel-Pinguin${e.impsLeft === 1 ? ' ist' : 'e sind'} noch übrig.`;
  const el = $('ejectTxt'); el.textContent = ''; let i = 0;
  clearInterval(el._t); el._t = setInterval(() => { el.textContent = txt.slice(0, ++i); if (i >= txt.length) clearInterval(el._t); }, 40);
  const c = $('ejectCv'), g = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
  const stars = Array.from({ length: 140 }, () => [Math.random() * c.width, Math.random() * c.height, Math.random() * 2 + .5]);
  const t0 = performance.now();
  const loop = () => {
    if (ov.classList.contains('hidden')) return;
    const t = (performance.now() - t0) / 1000;
    const W2 = c.width, H2 = c.height, sea = H2 * 0.5;
    const sky = g.createLinearGradient(0, 0, 0, sea); sky.addColorStop(0, '#060c1f'); sky.addColorStop(1, '#16305a'); g.fillStyle = sky; g.fillRect(0, 0, W2, sea);
    stars.forEach(s => { if (s[1] < sea) { g.fillStyle = `rgba(255,255,255,${.4 + .6 * Math.abs(Math.sin(t * 2 + s[0]))})`; g.fillRect(s[0], s[1], s[2], s[2]); } });
    // Polarlicht
    for (let k = 0; k < 3; k++) { g.beginPath(); for (let x = 0; x <= W2; x += 20) { const y = H2 * (0.16 + k * 0.06) + Math.sin(x / 170 + t * 0.8 + k) * 34; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.strokeStyle = ['rgba(90,255,170,.35)', 'rgba(120,200,255,.25)', 'rgba(190,120,255,.22)'][k]; g.lineWidth = 34 - k * 8; g.stroke(); }
    const sg = g.createLinearGradient(0, sea, 0, H2); sg.addColorStop(0, '#1b4a73'); sg.addColorStop(1, '#0a1c33'); g.fillStyle = sg; g.fillRect(0, sea, W2, H2 - sea);
    g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 2; for (let k = 0; k < 7; k++) { g.beginPath(); const yy = sea + 20 + k * 30; for (let x = 0; x <= W2; x += 16) { const y = yy + Math.sin(x / 40 + t * 2 + k) * 3; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); }
    if (e && e.id) {
      const x = W2 * 0.2 + t * W2 * 0.12, y = sea + 26 + Math.sin(t * 1.6) * 6, sc = Math.max(0.45, 1.6 - t * 0.18);
      g.save(); g.translate(x, y); g.scale(sc, sc); g.rotate(Math.sin(t * 1.3) * 0.06);
      g.fillStyle = '#eaf6ff'; g.beginPath(); g.moveTo(-90, 0); g.lineTo(-70, -16); g.lineTo(60, -20); g.lineTo(95, -4); g.lineTo(80, 10); g.lineTo(-80, 12); g.closePath(); g.fill(); g.fillStyle = '#b8dcf0'; g.fillRect(-80, 2, 160, 10);
      drawDino(g, 0, -16, COLOR_HEX[e.color], e.species, 1, t, { scale: 1.6 }); g.restore();
    }
    requestAnimationFrame(loop);
  };
  loop();
}
// Auswertung: richtig/falsch pro Person und pro Thema
function statsTable(list) {
  const wrap = document.createElement('div'); wrap.className = 'stats';
  if (!list || !list.length) return wrap;
  let html = '<div class="label">📊 Auswertung Mathe</div><table><tr><th>Name</th><th>✓ richtig</th><th>✗ falsch</th><th>Quote</th></tr>';
  for (const p of list) { const n = p.ok + p.wrong; html += `<tr${p.id === myId ? ' class="me"' : ''}><td>${U.esc(p.name)}</td><td>${p.ok}</td><td>${p.wrong}</td><td>${n ? Math.round(100 * p.ok / n) + ' %' : '–'}</td></tr>`; }
  html += '</table>';
  const mine = list.find(p => p.id === myId);
  if (mine && Object.keys(mine.topics || {}).length) {
    html += '<div class="label">Deine Themen</div><table><tr><th>Thema</th><th>✓</th><th>✗</th></tr>';
    for (const [id, v] of Object.entries(mine.topics).sort((a, b) => (b[1].wrong - b[1].ok) - (a[1].wrong - a[1].ok))) html += `<tr><td>${U.esc(T.byId[id] ? T.byId[id].name : id)}${v.wrong > v.ok ? ' <span class="hint">→ nochmal üben</span>' : ''}</td><td>${v.ok}</td><td>${v.wrong}</td></tr>`;
    html += '</table>';
  }
  wrap.innerHTML = html; return wrap;
}
function showEnd() {
  const w = V.winner; const ov = $('endOv'); ov.classList.remove('hidden'); ov.innerHTML = '';
  const crewWin = w && w.side === 'crew'; const mine = V.you && V.you.role;
  const won = (crewWin && mine === 'crew') || (!crewWin && mine === 'imp');
  const box = document.createElement('div'); box.className = 'endbox ' + (crewWin ? 'crew' : 'imp');
  box.innerHTML = w && w.practice ? `<div class="role">ÜBUNG GESCHAFFT!</div><div class="revtxt">${U.esc(w.reason)} 🎉</div>` : `<div class="role">${crewWin ? 'DIE CREW GEWINNT!' : 'DIE SCHUMMEL-PINGUINE GEWINNEN!'}</div><div class="revtxt">${U.esc(w ? w.reason : '')} ${won ? '🎉 Du hast gewonnen!' : '😢 Diesmal nicht.'}</div>`;
  const row = document.createElement('div'); row.className = 'endlist';
  V.players.forEach(p => { const d = document.createElement('div'); d.className = 'pl' + (p.imp ? ' impl' : ''); d.appendChild(dinoCanvas(p.color, p.species, 50, {})); const n = document.createElement('span'); n.textContent = p.name + (p.imp ? ' · Schummel-Pinguin' : ''); d.appendChild(n); row.appendChild(d); });
  box.appendChild(row);
  box.appendChild(statsTable(V.stats));
  if (mode === 'host') { const b = document.createElement('button'); b.className = 'big'; b.textContent = 'Zurück zur Lobby'; b.onclick = () => { backToLobby(); V = buildSnap(myId); }; box.appendChild(b); }
  else { const d = document.createElement('div'); d.className = 'revtxt'; d.textContent = 'Warte auf den Host …'; box.appendChild(d); }
  const lb = document.createElement('button'); lb.className = 'ghostbtn'; lb.textContent = 'Spiel verlassen'; lb.onclick = leave; box.appendChild(lb);
  ov.appendChild(box);
}

// ---------- Hauptschleife ----------
let lastFrame = performance.now();
function frame() {
  const t = performance.now(), dt = Math.min(0.1, (t - lastFrame) / 1000); lastFrame = t;
  if (V && mode !== 'menu') {
    syncEpoch();
    syncPhase();
    moveMe(dt);
    if (mode === 'host' && S && S.players[myId] && S.players[myId].epoch === me.epoch && ['play', 'reveal'].includes(S.phase)) { const p = S.players[myId]; p.x = me.x; p.y = me.y; p.floor = me.floor; p.facing = me.facing; p.moving = me.moving; p.inVent = me.inVent; }
    sendPos();
    IA = interactions();
    if (V.phase !== 'lobby') { render(dt); updateHUD(); drawMinimap(); }
    if (modalOpen() && V.phase === 'play' && modalCtx && modalCtx.game === 'fuses' && !V.sab.lights) closeModal();
  }
  requestAnimationFrame(frame);
}

// ---------- Verdrahtung ----------
function wire() {
  buildMenu(); resize(); setupJoystick();
  $('btnSolo').onclick = () => startHosting(false);
  $('btnExplore').onclick = () => { startHosting(false); S.practice = true; V = buildSnap(myId); renderLobby(true); };
  const setView = (v3) => {
    if (v3 && !r3Init()) { toast('3D wird von diesem Browser nicht unterstützt – 2D bleibt aktiv.'); v3 = false; }
    view3d = v3; profile.view = v3 ? '3d' : '2d'; saveProfile();
    $('btnView').textContent = v3 ? '2D' : '3D';
    $('v2d').classList.toggle('on', !v3); $('v3d').classList.toggle('on', v3);
  };
  $('v2d').onclick = () => setView(false); $('v3d').onclick = () => setView(true);
  $('btnView').onclick = () => setView(!view3d);
  setView(profile.view === '3d');
  $('btnQuit').onclick = () => { const b = $('btnQuit'); if (b._armed) { b._armed = false; leave(); return; } b._armed = true; toast('Nochmal auf ✕ tippen, um zum Menü zurückzukehren'); setTimeout(() => b._armed = false, 3000); };
  $('btnHost').onclick = hostOnline;
  $('btnJoin').onclick = () => joinRoom($('joinCode').value);
  $('joinCode').addEventListener('keydown', e => { if (e.key === 'Enter') joinRoom($('joinCode').value); });
  $('btnStart').onclick = () => { if (mode !== 'host') return; if (S.practice) { startExplore(); toast('🧭 Übungsmodus: Lauf zu den gelben ! und löse die Aufgaben. Kein Schummel-Pinguin unterwegs.', 5000); } else startGame(); V = buildSnap(myId); };
  $('btnLeave').onclick = leave;
  $('mclose').onclick = closeModal;
  $('bUse').onclick = doUse; $('bReport').onclick = doReport; $('bKill').onclick = doKill; $('bVent').onclick = doVent;
  $('bSab').onclick = () => { if (V.sab.cdLeft <= 0 && !V.sab.lights) $('sabMenu').classList.toggle('hidden'); };
  const sab = (kind, name) => { $('sabMenu').classList.add('hidden'); openQuiz('Sabotage: ' + name, () => act({ k: 'sab', kind })); };
  $('sabLights').onclick = () => sab('lights', 'Schneesturm-Stromausfall');
  $('sabComms').onclick = () => sab('comms', 'Funkstörung');
  $('ventL').onclick = () => ventMove(-1); $('ventR').onclick = () => ventMove(1);
  $('btnMap').onclick = toggleMap; $('mapwrap').onclick = toggleMap;
  $('mskip').onclick = () => { if (V.meeting && V.meeting.myVote === undefined) { act({ k: 'vote', target: 'skip' }); SFX.vote(); } };
  $('mchatin').addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter' && e.target.value.trim()) { act({ k: 'chat', text: e.target.value }); e.target.value = ''; } });
  $('taskToggle').onclick = () => $('taskPanel').classList.toggle('collapsed');
  if (innerWidth < 700) $('taskPanel').classList.add('collapsed');
  $('btnMenuHelp').onclick = () => $('help').classList.toggle('hidden');
  if (new URLSearchParams(location.search).get('room')) $('joinCode').focus();
  requestAnimationFrame(frame);
}
addEventListener('pagehide', () => { try { peer && peer.destroy(); } catch (e) { } });
wire();
