// ===== Pinguin-Grafik (prozedural gezeichnet) =====
// drawDino/drawFossil heißen aus Kompatibilitätsgründen weiter so: sie zeichnen Pinguine bzw. eingefrorene Pinguine.
const ACCESSORIES = [
  { id: 'muetze', name: 'Bommelmütze' }, { id: 'schal', name: 'Schal' }, { id: 'brille', name: 'Brille' },
  { id: 'ohren', name: 'Ohrenschützer' }, { id: 'fliege', name: 'Fliege' }, { id: 'kopfhoerer', name: 'Kopfhörer' },
];
function drawDino(g, x, y, hex, acc, facing, phase, opt = {}) {
  const f = facing < 0 ? -1 : 1, s = opt.scale || 1;
  g.save(); g.translate(x, y); g.scale(s * f, s);
  if (opt.alpha != null) g.globalAlpha = opt.alpha;
  const dark = U.shade(hex, -0.45), line = 'rgba(15,20,30,.9)', light = U.shade(hex, 0.25);
  const mv = opt.moving ? 1 : 0, sw = Math.sin(phase * 11) * mv;
  if (!opt.ghost) { g.fillStyle = 'rgba(0,0,0,.22)'; g.beginPath(); g.ellipse(0, 1, 15, 4.5, 0, 0, 7); g.fill(); }
  if (opt.ghost) { g.globalAlpha = (opt.alpha ?? 1) * 0.5; g.translate(0, -7 + Math.sin(phase * 3) * 3); }
  g.lineWidth = 2; g.strokeStyle = line; g.lineJoin = 'round';
  // Füße
  if (!opt.ghost) { g.fillStyle = '#f39a1e'; g.beginPath(); g.ellipse(-5 + sw * 3, -1, 6, 3, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(6 - sw * 3, -1, 6, 3, 0, 0, 7); g.fill(); g.stroke(); }
  g.rotate(sw * 0.06); // Watschelgang
  // Körper
  g.fillStyle = hex; g.beginPath(); g.ellipse(0, -21, 13.5, 19, 0, 0, 7); g.fill(); g.stroke();
  g.fillStyle = light; g.beginPath(); g.ellipse(-5, -27, 4, 9, -0.3, 0, 7); g.fill(); // Glanz
  // Bauch
  g.fillStyle = '#fbfbf6'; g.beginPath(); g.ellipse(4.5, -17, 8, 13, 0.05, 0, 7); g.fill();
  g.fillStyle = 'rgba(0,0,0,.06)'; g.beginPath(); g.ellipse(6, -12, 5, 7, 0, 0, 7); g.fill();
  // Flügel
  g.fillStyle = dark; g.save(); g.translate(-6, -22); g.rotate(0.35 + (opt.moving ? Math.sin(phase * 11) * 0.35 : 0)); g.beginPath(); g.ellipse(0, 7, 4, 10, 0, 0, 7); g.fill(); g.stroke(); g.restore();
  // Gesicht
  g.fillStyle = '#fff'; g.beginPath(); g.ellipse(6, -31, 5.6, 5.2, 0, 0, 7); g.fill();
  g.fillStyle = '#111'; g.beginPath(); g.arc(7.5, -31, 2.3, 0, 7); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(8.2, -31.8, 0.8, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,120,140,.5)'; g.beginPath(); g.ellipse(5, -24.5, 3, 1.8, 0, 0, 7); g.fill();
  g.fillStyle = '#f7a21b'; g.beginPath(); g.moveTo(10, -29.5); g.lineTo(19, -26.5); g.lineTo(10, -24); g.closePath(); g.fill(); g.lineWidth = 1.5; g.stroke();
  // Accessoires
  const accCol = U.shade(hex, 0.55), accDark = U.shade(hex, -0.2);
  g.lineWidth = 1.8;
  if (acc === 'muetze') {
    g.fillStyle = accDark; g.beginPath(); g.moveTo(-12, -33); g.quadraticCurveTo(0, -52, 12, -33); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#fff'; g.fillRect(-12.5, -35, 25, 5); g.strokeRect(-12.5, -35, 25, 5);
    g.beginPath(); g.arc(0, -46, 4.5, 0, 7); g.fill(); g.stroke();
  } else if (acc === 'schal') {
    g.fillStyle = '#e2413b'; g.beginPath(); g.ellipse(1, -19.5, 13, 4, 0, 0, 7); g.fill(); g.stroke();
    g.fillRect(-9, -19, 6, 13); g.strokeRect(-9, -19, 6, 13); g.fillStyle = '#fff'; g.fillRect(-9, -14, 6, 2.5); g.fillRect(-9, -9, 6, 2.5);
  } else if (acc === 'brille') {
    g.strokeStyle = '#222'; g.lineWidth = 2; g.beginPath(); g.arc(6.5, -31, 5.5, 0, 7); g.stroke(); g.beginPath(); g.moveTo(1, -31); g.lineTo(-6, -33); g.stroke();
  } else if (acc === 'ohren') {
    g.strokeStyle = '#333'; g.lineWidth = 2.2; g.beginPath(); g.arc(0, -32, 13, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
    g.fillStyle = '#ff8fc8'; g.beginPath(); g.arc(-2, -30, 5.5, 0, 7); g.fill(); g.lineWidth = 1.5; g.stroke();
  } else if (acc === 'fliege') {
    g.fillStyle = '#e2413b'; g.beginPath(); g.moveTo(5, -21); g.lineTo(-1, -25); g.lineTo(-1, -17); g.closePath(); g.moveTo(5, -21); g.lineTo(11, -25); g.lineTo(11, -17); g.closePath(); g.fill(); g.stroke();
  } else if (acc === 'kopfhoerer') {
    g.strokeStyle = '#2b2b2b'; g.lineWidth = 2.5; g.beginPath(); g.arc(0, -31, 13.5, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
    g.fillStyle = '#33d1d6'; g.beginPath(); g.ellipse(-3, -30, 4, 5.5, 0, 0, 7); g.fill(); g.lineWidth = 1.5; g.stroke();
  }
  g.restore();
}

// Eingefrorener Pinguin im Eisblock
function drawFossil(g, x, y, hex) {
  g.save(); g.translate(x, y);
  g.fillStyle = 'rgba(0,0,0,.2)'; g.beginPath(); g.ellipse(0, 2, 24, 6, 0, 0, 7); g.fill();
  drawDino(g, 0, -2, hex, null, 1, 0, { scale: 0.85 });
  const gr = g.createLinearGradient(-22, -52, 22, 4); gr.addColorStop(0, 'rgba(210,245,255,.75)'); gr.addColorStop(1, 'rgba(120,200,240,.55)');
  g.fillStyle = gr; g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 2;
  rr(g, -22, -52, 44, 54, 6); g.fill(); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(-15, -45); g.lineTo(-6, -45); g.moveTo(-15, -40); g.lineTo(-11, -40); g.stroke();
  g.strokeStyle = 'rgba(150,210,240,.9)'; g.lineWidth = 1; g.beginPath(); g.moveTo(10, -50); g.lineTo(4, -38); g.lineTo(12, -30); g.stroke();
  g.fillStyle = '#fff'; for (const [sx, sy] of [[-24, 0], [-10, 3], [14, 2], [24, -1]]) { g.beginPath(); g.arc(sx, sy, 4, 0, 7); g.fill(); }
  g.restore();
}
