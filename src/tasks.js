// ===== Aufgabenkatalog Mathematik, Klasse 5–13 =====
// Zuordnung der Themen zu den Klassen nach dem Hamburger Bildungsplan Gymnasium (Sek. I 2022, Studienstufe 2022)
// bzw. den KMK-Bildungsstandards (Leitideen). Jede Aufgabe ist in unter 30 Sekunden lösbar.
// Ein Generator liefert: { q: HTML, a: Zahl, tol, show: Text der Lösung } oder { q, choices: [...], correct: Index }, immer mit expl.

const T = (() => {
  const ri = (a, b) => Math.floor(a + Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
  const red = (n, d) => { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d); return [n / g, d / g]; };
  const fr = (n, d) => { [n, d] = red(n, d); if (d === 1) return String(n).replace('-', '−'); return `<span class="frac"><span>${String(n).replace('-', '−')}</span><span>${d}</span></span>`; };
  const frT = (n, d) => { [n, d] = red(n, d); return d === 1 ? String(n) : `${n}/${d}`; };
  const de = (x, dig = 2) => { const r = Math.round(x * 10 ** dig) / 10 ** dig; return r.toLocaleString('de-DE', { maximumFractionDigits: dig }).replace('-', '−'); };
  const sg = x => (x < 0 ? '− ' + Math.abs(x) : '+ ' + x);       // Vorzeichen für Terme
  const neg = x => (x < 0 ? `(${String(x).replace('-', '−')})` : String(x));
  const isPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  const N = (q, a, expl, tol = 1e-9, show) => ({ q, a, tol, show: show ?? de(a, 4), expl });
  const F = (q, n, d, expl) => { const [rn, rd] = red(n, d); return { q, a: rn / rd, tol: 1e-6, show: frT(rn, rd), showHtml: fr(rn, rd), frac: true, expl }; };
  const MC = (q, correct, wrong, expl) => { const opts = shuffle([correct, ...wrong.filter((w, i, arr) => w !== correct && arr.indexOf(w) === i)].slice(0, 4)); return { q, choices: opts, correct: opts.indexOf(correct), expl }; };
  const PI = Math.PI;

  // SVG-Hilfe: Koordinatensystem mit Punkt
  const coordSvg = (px, py, label = 'P') => {
    const s = 22, o = 132; let g = '';
    for (let i = -5; i <= 5; i++) { g += `<line x1="${o + i * s}" y1="22" x2="${o + i * s}" y2="242" stroke="#cfe3ef" stroke-width="1"/><line x1="22" y1="${o - i * s}" x2="242" y2="${o - i * s}" stroke="#cfe3ef" stroke-width="1"/>`; }
    g += `<line x1="22" y1="${o}" x2="242" y2="${o}" stroke="#345" stroke-width="2"/><line x1="${o}" y1="22" x2="${o}" y2="242" stroke="#345" stroke-width="2"/>`;
    for (let i = -5; i <= 5; i++) if (i) g += `<text x="${o + i * s}" y="${o + 14}" font-size="9" text-anchor="middle" fill="#345">${i}</text><text x="${o - 10}" y="${o - i * s + 3}" font-size="9" text-anchor="end" fill="#345">${i}</text>`;
    g += `<circle cx="${o + px * s}" cy="${o - py * s}" r="5" fill="#e2413b"/><text x="${o + px * s + 8}" y="${o - py * s - 6}" font-size="13" font-weight="bold" fill="#e2413b">${label}</text>`;
    return `<svg viewBox="0 0 264 264" class="qsvg">${g}</svg>`;
  };

  // ---------------- Themen ----------------
  const TOPICS = [
    // ===== Klasse 5 =====
    { id: 'k5_runden', g: 5, name: 'Große Zahlen & Runden', gen: () => {
      if (Math.random() < .55) { const n = ri(10000, 9999999), p = pick([10, 100, 1000, 10000]), r = Math.round(n / p) * p; const nm = { 10: 'Zehner', 100: 'Hunderter', 1000: 'Tausender', 10000: 'Zehntausender' }[p];
        return N(`Runde <b>${n.toLocaleString('de-DE')}</b> auf ${nm}.`, r, `Schau auf die Ziffer rechts neben der ${nm}stelle: ab 5 wird aufgerundet, sonst abgerundet. Ergebnis: ${r.toLocaleString('de-DE')}.`, 0, r.toLocaleString('de-DE')); }
      const n = ri(1000000, 9999999), places = [['Einer', 1], ['Zehner', 10], ['Hunderter', 100], ['Tausender', 1000], ['Zehntausender', 10000], ['Hunderttausender', 100000], ['Millionen', 1000000]]; const [nm, v] = pick(places); const dig = Math.floor(n / v) % 10;
      return N(`Welche Ziffer steht in <b>${n.toLocaleString('de-DE')}</b> an der <b>${nm}stelle</b>?`, dig, `Von rechts: Einer, Zehner, Hunderter, Tausender, … Die ${nm}stelle von ${n.toLocaleString('de-DE')} ist ${dig}.`);
    } },
    { id: 'k5_rechnen', g: 5, name: 'Grundrechenarten & Punkt vor Strich', gen: () => {
      const a = ri(2, 30), b = ri(2, 12), c = ri(2, 12), t = ri(0, 3);
      if (t === 0) return N(`Berechne: <b>${a} + ${b} · ${c}</b>`, a + b * c, `Punkt vor Strich: erst ${b} · ${c} = ${b * c}, dann ${a} + ${b * c} = ${a + b * c}.`);
      if (t === 1) return N(`Berechne: <b>(${a} + ${b}) · ${c}</b>`, (a + b) * c, `Klammer zuerst: ${a} + ${b} = ${a + b}, dann · ${c} = ${(a + b) * c}.`);
      if (t === 2) { const q = ri(2, 12), d = b * q; return N(`Berechne: <b>${a + 50} − ${d} : ${b}</b>`, a + 50 - q, `Punkt vor Strich: ${d} : ${b} = ${q}, dann ${a + 50} − ${q} = ${a + 50 - q}.`); }
      const x = ri(12, 99), y = ri(12, 99); return N(`Berechne geschickt: <b>${x} + ${100 - x} + ${y}</b>`, 100 + y, `${x} + ${100 - x} = 100 (Vertauschungsgesetz nutzen), also 100 + ${y} = ${100 + y}.`);
    } },
    { id: 'k5_teil', g: 5, name: 'Teilbarkeit & Primzahlen', gen: () => {
      const t = ri(0, 2);
      if (t === 0) { const d = pick([3, 9]); let n = ri(1000, 9999); const qs = String(n).split('').reduce((s, c) => s + +c, 0); const ok = qs % d === 0;
        return MC(`Ist <b>${n}</b> durch <b>${d}</b> teilbar?`, ok ? 'Ja' : 'Nein', [ok ? 'Nein' : 'Ja'], `Quersummenregel: ${String(n).split('').join(' + ')} = ${qs}. ${qs} ist ${ok ? '' : 'nicht '}durch ${d} teilbar, also ist ${n} ${ok ? '' : 'nicht '}durch ${d} teilbar.`); }
      if (t === 1) { const ps = shuffle([2, 3, 5, 7, 11, 13]).slice(0, 3).sort((a, b) => a - b); const n = ps[0] * ps[1] * ps[2]; return N(`Was ist der <b>größte Primfaktor</b> von <b>${n}</b>?`, ps[2], `${n} = ${ps.join(' · ')}. Der größte Primfaktor ist ${ps[2]}.`); }
      const pr = pick([23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97]); const comp = shuffle([21, 27, 33, 39, 49, 51, 57, 63, 69, 77, 81, 87, 91, 93]).slice(0, 3);
      return MC('Welche Zahl ist eine <b>Primzahl</b>?', String(pr), comp.map(String), `${pr} hat nur die Teiler 1 und ${pr}. Die anderen Zahlen lassen sich zerlegen, z. B. ${comp[0]} = ${(() => { for (let i = 3; i < comp[0]; i++) if (comp[0] % i === 0) return i + ' · ' + comp[0] / i; })()}.`);
    } },
    { id: 'k5_groessen', g: 5, name: 'Größen & Einheiten', gen: () => {
      const conv = pick([['km', 'm', 1000], ['m', 'cm', 100], ['cm', 'mm', 10], ['kg', 'g', 1000], ['t', 'kg', 1000], ['h', 'min', 60], ['min', 's', 60], ['€', 'ct', 100]]);
      if (Math.random() < .5) { const v = ri(2, 30); return N(`Wie viel sind <b>${v} ${conv[0]}</b> in <b>${conv[1]}</b>?`, v * conv[2], `1 ${conv[0]} = ${conv[2]} ${conv[1]}, also ${v} · ${conv[2]} = ${v * conv[2]} ${conv[1]}.`); }
      const v = ri(2, 30) * conv[2]; return N(`Wie viel sind <b>${v.toLocaleString('de-DE')} ${conv[1]}</b> in <b>${conv[0]}</b>?`, v / conv[2], `${conv[2]} ${conv[1]} = 1 ${conv[0]}, also ${v} : ${conv[2]} = ${v / conv[2]} ${conv[0]}.`);
    } },
    { id: 'k5_flaeche', g: 5, name: 'Flächeninhalt & Umfang', gen: () => {
      const a = ri(3, 15), b = ri(2, 12), t = ri(0, 2);
      if (t === 0) return N(`Ein Rechteck ist <b>${a} cm</b> lang und <b>${b} cm</b> breit. Wie groß ist sein <b>Flächeninhalt</b> in cm²?`, a * b, `A = Länge · Breite = ${a} · ${b} = ${a * b} cm².`);
      if (t === 1) return N(`Ein Rechteck ist <b>${a} m</b> lang und <b>${b} m</b> breit. Wie groß ist sein <b>Umfang</b> in m?`, 2 * (a + b), `u = 2 · (a + b) = 2 · (${a} + ${b}) = ${2 * (a + b)} m.`);
      const c = ri(2, 9) * 2; return N(`Ein rechtwinkliges Dreieck hat die Katheten <b>${c} cm</b> und <b>${b} cm</b>. Flächeninhalt in cm²?`, c * b / 2, `Es ist ein halbes Rechteck: A = ${c} · ${b} : 2 = ${c * b / 2} cm².`);
    } },
    { id: 'k5_quader', g: 5, name: 'Quader & Würfel', gen: () => {
      const a = ri(2, 10), b = ri(2, 8), c = ri(2, 6), t = ri(0, 2);
      if (t === 0) return N(`Ein Quader ist ${a} cm lang, ${b} cm breit und ${c} cm hoch. <b>Volumen</b> in cm³?`, a * b * c, `V = a · b · c = ${a} · ${b} · ${c} = ${a * b * c} cm³.`);
      if (t === 1) return N(`Ein Würfel hat die Kantenlänge <b>${a} cm</b>. Wie groß ist seine <b>Oberfläche</b> in cm²?`, 6 * a * a, `6 gleiche Quadrate: O = 6 · ${a}² = 6 · ${a * a} = ${6 * a * a} cm².`);
      return N(`Ein Aquarium ist ${a} dm lang, ${b} dm breit und ${c} dm hoch. Wie viele <b>Liter</b> passen hinein?`, a * b * c, `V = ${a} · ${b} · ${c} = ${a * b * c} dm³, und 1 dm³ = 1 Liter.`);
    } },
    { id: 'k5_brueche', g: 5, name: 'Brüche & Anteile', gen: () => {
      const t = ri(0, 2);
      if (t === 0) { const d = pick([2, 3, 4, 5, 6, 8, 10]), n = ri(1, d - 1), k = ri(2, 12), tot = d * k; return N(`Wie viel sind ${fr(n, d)} von <b>${tot}</b>?`, n * k, `${tot} : ${d} = ${k} (ein ${d}tel), mal ${n} = ${n * k}.`); }
      if (t === 1) { const [n0, d0] = red(ri(1, 5), ri(6, 9)); const k = ri(2, 6); return F(`Kürze vollständig: <span class="frac"><span>${n0 * k}</span><span>${d0 * k}</span></span>`, n0, d0, `Zähler und Nenner durch ${k} teilen (größter gemeinsamer Teiler): ${n0 * k}/${d0 * k} = ${frT(n0, d0)}.`); }
      const a = [ri(1, 4), ri(5, 8)], b = [ri(1, 4), ri(5, 8)]; if (a[0] * b[1] === b[0] * a[1]) a[0]++;
      const big = a[0] * b[1] > b[0] * a[1] ? a : b;
      return MC(`Welcher Bruch ist <b>größer</b>?`, `${big[0]}/${big[1]}`, [`${(big === a ? b : a)[0]}/${(big === a ? b : a)[1]}`], `Auf gleichen Nenner bringen: ${a[0]}/${a[1]} = ${a[0] * b[1]}/${a[1] * b[1]} und ${b[0]}/${b[1]} = ${b[0] * a[1]}/${a[1] * b[1]}.`);
    } },
    { id: 'k5_koord', g: 5, name: 'Koordinatensystem & Symmetrie', gen: () => {
      let x = ri(-4, 4), y = ri(-4, 4); if (!x) x = 2; if (!y) y = -3;
      if (Math.random() < .5) return MC(`Welche Koordinaten hat der Punkt P?${coordSvg(x, y)}`, `(${x} | ${y})`, [`(${y} | ${x})`, `(${-x} | ${y})`, `(${x} | ${-y})`], `Erst nach rechts/links (x = ${x}), dann nach oben/unten (y = ${y}): P(${x} | ${y}).`);
      return MC(`P wird an der <b>y-Achse</b> gespiegelt. Welche Koordinaten hat das Bild P'?${coordSvg(x, y)}`, `(${-x} | ${y})`, [`(${x} | ${-y})`, `(${-x} | ${-y})`, `(${y} | ${x})`], `Bei der Spiegelung an der y-Achse ändert sich nur das Vorzeichen der x-Koordinate: (${x} | ${y}) → (${-x} | ${y}).`);
    } },
    // ===== Klasse 6 =====
    { id: 'k6_bruchrechnen', g: 6, name: 'Rechnen mit Brüchen', gen: () => {
      const t = ri(0, 3), a = ri(1, 5), b = pick([2, 3, 4, 5, 6]), c = ri(1, 5), d = pick([2, 3, 4, 6, 8]);
      if (t === 0) return F(`Berechne: ${fr(a, b)} + ${fr(c, d)}`, a * d + c * b, b * d, `Gleichnamig machen (Hauptnenner), dann Zähler addieren: ${a}/${b} + ${c}/${d} = ${a * d}/${b * d} + ${c * b}/${b * d} = ${frT(a * d + c * b, b * d)}.`);
      if (t === 1) { const [x, y] = a * d >= c * b ? [[a, b], [c, d]] : [[c, d], [a, b]]; return F(`Berechne: ${fr(x[0], x[1])} − ${fr(y[0], y[1])}`, x[0] * y[1] - y[0] * x[1], x[1] * y[1], `Auf den Nenner ${x[1] * y[1]} erweitern und Zähler subtrahieren: ${frT(x[0] * y[1] - y[0] * x[1], x[1] * y[1])}.`); }
      if (t === 2) return F(`Berechne: ${fr(a, b)} · ${fr(c, d)}`, a * c, b * d, `Zähler mal Zähler, Nenner mal Nenner: ${a * c}/${b * d} = ${frT(a * c, b * d)}.`);
      return F(`Berechne: ${fr(a, b)} : ${fr(c, d)}`, a * d, b * c, `Durch einen Bruch teilen = mit dem Kehrwert malnehmen: ${a}/${b} · ${d}/${c} = ${frT(a * d, b * c)}.`);
    } },
    { id: 'k6_dezimal', g: 6, name: 'Dezimalzahlen', gen: () => {
      const t = ri(0, 2);
      if (t === 0) { const [n, d] = pick([[1, 4], [3, 4], [1, 2], [1, 5], [2, 5], [3, 5], [1, 8], [3, 8], [7, 10], [3, 20], [1, 25]]); return N(`Schreibe ${fr(n, d)} als <b>Dezimalzahl</b>.`, n / d, `${n} : ${d} = ${de(n / d, 3)} (oder auf Nenner 10, 100, 1000 erweitern).`, 1e-9, de(n / d, 3)); }
      if (t === 1) { const a = ri(2, 9) / 10, b = ri(2, 9) / 10; return N(`Berechne: <b>${de(a, 1)} · ${de(b, 1)}</b>`, a * b, `Ohne Komma rechnen: ${a * 10} · ${b * 10} = ${Math.round(a * b * 100)}, dann 2 Nachkommastellen setzen: ${de(a * b, 2)}.`, 1e-9, de(a * b, 2)); }
      const a = ri(10, 99) / 10, b = ri(10, 99) / 100; return N(`Berechne: <b>${de(a, 1)} + ${de(b, 2)}</b>`, a + b, `Komma unter Komma: ${de(a, 2)} + ${de(b, 2)} = ${de(a + b, 2)}.`, 1e-9, de(a + b, 2));
    } },
    { id: 'k6_prozent', g: 6, name: 'Anteile & Prozente', gen: () => {
      const t = ri(0, 1);
      if (t === 0) { const p = pick([10, 20, 25, 50, 75]), g = pick([40, 60, 80, 120, 200, 240, 360]); return N(`Wie viel sind <b>${p} %</b> von <b>${g}</b>?`, g * p / 100, `${p} % = ${frT(p, 100)}. ${g} · ${frT(p, 100)} = ${g * p / 100}.`); }
      const g = pick([20, 25, 40, 50, 80, 200]), p = pick([10, 20, 25, 50, 75]), w = g * p / 100; return N(`<b>${w}</b> von <b>${g}</b> Pinguinen tragen eine Mütze. Wie viel <b>Prozent</b> sind das?`, p, `Anteil = ${w}/${g} = ${frT(w, g)} = ${p}/100 = ${p} %.`, 1e-9, p + ' %');
    } },
    { id: 'k6_winkel', g: 6, name: 'Winkel & Kreis', gen: () => {
      const t = ri(0, 2);
      if (t === 0) { const w = pick([ri(10, 85), 90, ri(95, 175), 180, ri(185, 355)]); const typ = w < 90 ? 'spitz' : w === 90 ? 'recht' : w < 180 ? 'stumpf' : w === 180 ? 'gestreckt' : 'überstumpf';
        return MC(`Wie heißt ein Winkel von <b>${w}°</b>?`, typ, ['spitz', 'recht', 'stumpf', 'gestreckt', 'überstumpf'].filter(x => x !== typ).slice(0, 3), `Spitz < 90° · recht = 90° · stumpf zwischen 90° und 180° · gestreckt = 180° · überstumpf > 180°.`); }
      if (t === 1) { const w = ri(15, 165); return N(`Zwei Winkel ergänzen sich zu <b>180°</b>. Einer ist <b>${w}°</b>. Wie groß ist der andere?`, 180 - w, `180° − ${w}° = ${180 - w}°.`); }
      const h = pick([1, 2, 3, 4, 5, 6]); return N(`Wie groß ist der kleinere Winkel zwischen den Uhrzeigern um <b>${h}:00 Uhr</b> (in Grad)?`, Math.min(h, 12 - h) * 30, `Zwischen zwei Stundenzahlen liegen 360° : 12 = 30°. ${Math.min(h, 12 - h)} · 30° = ${Math.min(h, 12 - h) * 30}°.`);
    } },
    { id: 'k6_dreisatz', g: 6, name: 'Dreisatz', gen: () => {
      const n = ri(2, 6), price = ri(3, 15) * 0.5, m = ri(3, 12); const one = price; const total = price * n;
      return N(`<b>${n}</b> Fischbrötchen kosten <b>${de(total, 2)} €</b>. Wie viel kosten <b>${m}</b> Stück (in €)?`, one * m, `Erst auf 1 Stück: ${de(total, 2)} € : ${n} = ${de(one, 2)} €. Dann mal ${m}: ${de(one * m, 2)} €.`, 0.005, de(one * m, 2) + ' €');
    } },
    { id: 'k6_statistik', g: 6, name: 'Daten: Mittelwert & Median', gen: () => {
      const n = pick([5, 5, 7]), xs = Array.from({ length: n }, () => ri(1, 20)); const s = [...xs].sort((a, b) => a - b), t = ri(0, 2);
      if (t === 0) { const sum = xs.reduce((a, b) => a + b, 0); const adj = (n - sum % n) % n; xs[0] += adj; const sm = sum + adj; return N(`Bestimme den <b>Mittelwert</b>: ${xs.join(', ')}`, sm / n, `Summe ${sm} geteilt durch ${n} Werte = ${sm / n}.`); }
      if (t === 1) return N(`Bestimme den <b>Median</b>: ${xs.join(', ')}`, s[(n - 1) / 2], `Sortieren: ${s.join(', ')}. Der mittlere Wert ist ${s[(n - 1) / 2]}.`);
      return N(`Bestimme die <b>Spannweite</b>: ${xs.join(', ')}`, s[n - 1] - s[0], `Größter minus kleinster Wert: ${s[n - 1]} − ${s[0]} = ${s[n - 1] - s[0]}.`);
    } },
    // ===== Klasse 7 =====
    { id: 'k7_rational', g: 7, name: 'Rationale Zahlen (negative Zahlen)', gen: () => {
      const a = ri(-15, 15) || -4, b = ri(-12, 12) || 3, t = ri(0, 3);
      if (t === 0) return N(`Berechne: <b>${neg(a)} + ${neg(b)}</b>`, a + b, `Gleiche Vorzeichen: Beträge addieren; verschiedene: Beträge subtrahieren, Vorzeichen der größeren Zahl. Ergebnis: ${a + b}.`);
      if (t === 1) return N(`Berechne: <b>${neg(a)} − ${neg(b)}</b>`, a - b, `Minus eine Zahl = Plus die Gegenzahl: ${a} + ${neg(-b)} = ${a - b}.`);
      if (t === 2) return N(`Berechne: <b>${neg(a)} · ${neg(b)}</b>`, a * b, `Gleiche Vorzeichen → positiv, verschiedene → negativ: ${a * b}.`);
      const q = ri(-9, 9) || -3, d = ri(2, 9) * (Math.random() < .5 ? -1 : 1); return N(`Berechne: <b>${neg(q * d)} : ${neg(d)}</b>`, q, `${Math.abs(q * d)} : ${Math.abs(d)} = ${Math.abs(q)}; Vorzeichenregel wie beim Malnehmen → ${q}.`);
    } },
    { id: 'k7_zuordnung', g: 7, name: 'Proportionale & antiproportionale Zuordnungen', gen: () => {
      if (Math.random() < .5) { const n = pick([2, 3, 4, 6]), h = pick([6, 8, 12, 24]), m = pick([2, 3, 4, 6, 8, 12].filter(x => (n * h) % x === 0 && x !== n)) || 2 * n; return N(`<b>${n}</b> Pinguine räumen den Schnee in <b>${h} Stunden</b> weg. Wie lange brauchen <b>${m}</b> Pinguine (gleich schnell)?`, n * h / m, `Antiproportional: Gesamtarbeit ${n} · ${h} = ${n * h} Pinguin-Stunden. ${n * h} : ${m} = ${n * h / m} h.`); }
      const ex = pick([['Anzahl Brötchen → Preis', 'proportional'], ['Geschwindigkeit → Fahrzeit für eine feste Strecke', 'antiproportional'], ['Anzahl Arbeiter → Dauer für eine feste Arbeit', 'antiproportional'], ['Liter Benzin → Kosten', 'proportional'], ['Alter → Körpergröße', 'weder noch']]);
      return MC(`Welcher Zuordnungstyp ist <b>${ex[0]}</b>?`, ex[1], ['proportional', 'antiproportional', 'weder noch'], `Proportional: doppelt so viel → doppelt so viel. Antiproportional: doppelt so viel → halb so viel. Hier: ${ex[1]}.`);
    } },
    { id: 'k7_prozentzins', g: 7, name: 'Prozent- & Zinsrechnung', gen: () => {
      const t = ri(0, 3);
      if (t === 0) { const G = ri(4, 40) * 10, p = pick([5, 10, 15, 20, 30, 40]); return N(`Eine Jacke kostet <b>${G} €</b> und wird um <b>${p} %</b> reduziert. Neuer Preis in €?`, G * (1 - p / 100), `${p} % von ${G} € sind ${G * p / 100} €. ${G} − ${G * p / 100} = ${G * (1 - p / 100)} €.`); }
      if (t === 1) { const p = pick([10, 20, 25, 40, 50]), W = ri(2, 20) * p / 5; return N(`<b>${p} %</b> der Grundmenge sind <b>${W}</b>. Wie groß ist die <b>Grundmenge</b>?`, W * 100 / p, `G = W · 100 / p = ${W} · 100 / ${p} = ${W * 100 / p}.`); }
      if (t === 2) { const K = ri(2, 20) * 100, p = pick([1, 2, 3, 4, 5]); return N(`Du legst <b>${K} €</b> für ein Jahr zu <b>${p} %</b> Zinsen an. Wie viele Euro Zinsen bekommst du?`, K * p / 100, `Z = K · p/100 = ${K} · ${p}/100 = ${K * p / 100} €.`); }
      const G = pick([40, 50, 80, 200, 250]), W = G * pick([5, 10, 20, 30, 60]) / 100; return N(`Wie viel Prozent sind <b>${W}</b> von <b>${G}</b>?`, W / G * 100, `p = W/G · 100 = ${W}/${G} · 100 = ${W / G * 100} %.`, 1e-9, de(W / G * 100) + ' %');
    } },
    { id: 'k7_gleichungen', g: 7, name: 'Terme & lineare Gleichungen', gen: () => {
      const x = ri(-6, 9), a = ri(2, 9), b = ri(-15, 20) || 7, t = ri(0, 2);
      if (t === 0) return N(`Löse: <b>${a}x ${sg(b)} = ${a * x + b}</b>`, x, `${b >= 0 ? '−' : '+'} ${Math.abs(b)} auf beiden Seiten: ${a}x = ${a * x}. Durch ${a} teilen: x = ${x}.`);
      if (t === 1) { const c = ri(1, a - 1) || 1, d = a * x + b - c * x; return N(`Löse: <b>${a}x ${sg(b)} = ${c}x ${sg(d)}</b>`, x, `x-Terme auf eine Seite: ${a - c}x = ${d - b}. Also x = ${x}.`); }
      const p = ri(2, 7), q = ri(1, 9), r = ri(2, 6); return N(`Vereinfache <b>${p}a + ${q} + ${r}a − ${q}</b>. Welche Zahl steht vor dem a?`, p + r, `Gleichartige Terme zusammenfassen: ${p}a + ${r}a = ${p + r}a, und ${q} − ${q} = 0.`);
    } },
    { id: 'k7_dreiecke', g: 7, name: 'Winkel an Geraden & im Dreieck', gen: () => {
      const t = ri(0, 2);
      if (t === 0) { const a = ri(25, 90), b = ri(20, 160 - a); return N(`In einem Dreieck sind α = <b>${a}°</b> und β = <b>${b}°</b>. Wie groß ist γ?`, 180 - a - b, `Winkelsumme im Dreieck = 180°: γ = 180° − ${a}° − ${b}° = ${180 - a - b}°.`); }
      if (t === 1) { const g = ri(30, 80); return N(`Ein gleichschenkliges Dreieck hat an der Spitze einen Winkel von <b>${2 * g}°</b>. Wie groß ist jeder Basiswinkel?`, (180 - 2 * g) / 2, `Basiswinkel sind gleich groß: (180° − ${2 * g}°) : 2 = ${(180 - 2 * g) / 2}°.`); }
      const w = ri(20, 160); return MC(`Zwei Geraden schneiden sich. Ein Winkel ist <b>${w}°</b>. Wie groß ist sein <b>Scheitelwinkel</b>?`, w + '°', [180 - w + '°', 360 - w + '°', 90 + '°'], `Scheitelwinkel liegen sich gegenüber und sind gleich groß: ${w}°. (Nebenwinkel ergänzen sich zu 180°.)`);
    } },
    { id: 'k7_flaechen', g: 7, name: 'Parallelogramm, Dreieck, Trapez', gen: () => {
      const g = ri(4, 14), h = ri(2, 10), t = ri(0, 2);
      if (t === 0) return N(`Parallelogramm: Grundseite <b>${g} cm</b>, Höhe <b>${h} cm</b>. Flächeninhalt in cm²?`, g * h, `A = g · h = ${g} · ${h} = ${g * h} cm².`);
      if (t === 1) return N(`Dreieck: Grundseite <b>${g} cm</b>, Höhe <b>${h} cm</b>. Flächeninhalt in cm²?`, g * h / 2, `A = g · h : 2 = ${g} · ${h} : 2 = ${g * h / 2} cm².`);
      const c = ri(2, g - 1); return N(`Trapez: parallele Seiten <b>${g} cm</b> und <b>${c} cm</b>, Höhe <b>${h} cm</b>. Flächeninhalt in cm²?`, (g + c) / 2 * h, `A = (a + c) : 2 · h = (${g} + ${c}) : 2 · ${h} = ${(g + c) / 2 * h} cm².`);
    } },
    { id: 'k7_daten', g: 7, name: 'Statistik: Häufigkeiten & Boxplot', gen: () => {
      const t = ri(0, 2);
      if (t === 0) { const n = pick([20, 25, 40, 50]), k = ri(1, n / 5) * (n === 25 ? 1 : 2); return N(`Bei <b>${n}</b> Würfen kam <b>${k}</b>-mal eine Sechs. Wie groß ist die <b>relative Häufigkeit</b> in Prozent?`, k / n * 100, `k/n = ${k}/${n} = ${de(k / n, 2)} = ${de(k / n * 100)} %.`, 1e-9, de(k / n * 100) + ' %'); }
      if (t === 1) { const q1 = ri(5, 20), q3 = q1 + ri(4, 20); return N(`Ein Boxplot hat das untere Quartil <b>${q1}</b> und das obere Quartil <b>${q3}</b>. Wie groß ist der <b>Quartilsabstand</b>?`, q3 - q1, `Quartilsabstand = q₃ − q₁ = ${q3} − ${q1} = ${q3 - q1}. Darin liegt die mittlere Hälfte der Daten.`); }
      const xs = Array.from({ length: 8 }, () => ri(1, 30)).sort((a, b) => a - b); return N(`Bestimme den <b>Median</b> von: ${shuffle([...xs]).join(', ')}`, (xs[3] + xs[4]) / 2, `Sortiert: ${xs.join(', ')}. Bei 8 Werten: Mittelwert der beiden mittleren (${xs[3]} und ${xs[4]}) = ${de((xs[3] + xs[4]) / 2)}.`, 1e-9, de((xs[3] + xs[4]) / 2));
    } },
    // ===== Klasse 8 =====
    { id: 'k8_linear', g: 8, name: 'Lineare Funktionen', gen: () => {
      const m = pick([-3, -2, -1, 1, 2, 3, 4]), b = ri(-6, 6), t = ri(0, 2);
      if (t === 0) { const x1 = ri(-3, 2), x2 = x1 + ri(1, 4); return N(`Eine Gerade geht durch A(${x1} | ${m * x1 + b}) und B(${x2} | ${m * x2 + b}). Wie groß ist die <b>Steigung m</b>?`, m, `m = Δy/Δx = (${m * x2 + b} − ${neg(m * x1 + b)}) / (${x2} − ${neg(x1)}) = ${m * (x2 - x1)}/${x2 - x1} = ${m}.`); }
      if (t === 1) { const mm = pick([2, 4, -2, 5]), x0 = ri(-4, 5), bb = -mm * x0; return N(`Bestimme die <b>Nullstelle</b> von f(x) = ${mm}x ${sg(bb)}.`, x0, `f(x) = 0 ⇒ ${mm}x = ${-bb} ⇒ x = ${x0}.`); }
      const x = ri(-4, 5); return N(`f(x) = ${m}x ${sg(b)}. Berechne <b>f(${x})</b>.`, m * x + b, `Einsetzen: ${m} · ${neg(x)} ${sg(b)} = ${m * x + b}.`);
    } },
    { id: 'k8_binom', g: 8, name: 'Terme & binomische Formeln', gen: () => {
      const a = ri(2, 9), t = ri(0, 2);
      if (t === 0) return N(`(x + ${a})² = x² + <b>?</b>·x + ${a * a}. Welche Zahl fehlt?`, 2 * a, `1. binomische Formel: (x + a)² = x² + 2·a·x + a². Hier 2 · ${a} = ${2 * a}.`);
      if (t === 1) return N(`(y − ${a})(y + ${a}) = y² − <b>?</b>`, a * a, `3. binomische Formel: (a − b)(a + b) = a² − b². Hier ${a}² = ${a * a}.`);
      const n = pick([19, 21, 29, 31, 39, 41, 49, 51, 99, 101]); const r = Math.round(n / 10) * 10, d = n - r; return N(`Berechne geschickt mit einer binomischen Formel: <b>${n}²</b>`, n * n, `${n}² = (${r} ${sg(d)})² = ${r * r} ${sg(2 * r * d)} + ${d * d} = ${n * n}.`);
    } },
    { id: 'k8_lgs', g: 8, name: 'Lineare Gleichungssysteme', gen: () => {
      const x = ri(-4, 8), y = ri(-4, 8), a = ri(1, 4), b = ri(1, 4);
      if (Math.random() < .5) return N(`Löse das System und gib <b>x</b> an:<br>x + y = ${x + y}<br>x − y = ${x - y}`, x, `Additionsverfahren: Beide Gleichungen addieren: 2x = ${2 * x}, also x = ${x} (und y = ${y}).`);
      return N(`Löse das System und gib <b>y</b> an:<br>y = ${a}x ${sg(y - a * x)}<br>y = ${-b}x ${sg(y + b * x)}`, y, `Gleichsetzen: ${a}x ${sg(y - a * x)} = ${-b}x ${sg(y + b * x)} ⇒ ${a + b}x = ${(a + b) * x} ⇒ x = ${x}, einsetzen: y = ${y}.`);
    } },
    { id: 'k8_wurzel', g: 8, name: 'Quadratwurzeln & reelle Zahlen', gen: () => {
      const t = ri(0, 2);
      if (t === 0) { const n = ri(4, 25); return N(`Berechne: <b>√${n * n}</b>`, n, `${n} · ${n} = ${n * n}, also √${n * n} = ${n}.`); }
      if (t === 1) { const n = ri(5, 15), x = n * n + ri(1, 2 * n); return MC(`Zwischen welchen ganzen Zahlen liegt <b>√${x}</b>?`, `${n} und ${n + 1}`, [`${n - 1} und ${n}`, `${n + 1} und ${n + 2}`, `${Math.floor(x / 2)} und ${Math.floor(x / 2) + 1}`], `${n}² = ${n * n} < ${x} < ${(n + 1) ** 2} = ${n + 1}², also liegt √${x} zwischen ${n} und ${n + 1}.`); }
      const a = pick([2, 3, 5]), k = pick([2, 3, 4, 5]); return MC(`Vereinfache: <b>√${a * k * k}</b>`, `${k}√${a}`, [`${a}√${k}`, `${k * k}√${a}`, `√${a * k}`], `√${a * k * k} = √(${k * k} · ${a}) = √${k * k} · √${a} = ${k}√${a}.`);
    } },
    { id: 'k8_kreis', g: 8, name: 'Kreis & Satz des Thales', gen: () => {
      const r = ri(2, 12), t = ri(0, 2);
      if (t === 0) return N(`Ein Kreis hat den Radius <b>${r} cm</b>. Wie groß ist sein <b>Umfang</b> (in cm, auf 1 Nachkommastelle)?`, 2 * PI * r, `u = 2 · π · r = 2 · π · ${r} ≈ ${de(2 * PI * r, 1)} cm.`, Math.max(0.06, 2 * PI * r * 0.01), de(2 * PI * r, 1));
      if (t === 1) return N(`Ein Kreis hat den Radius <b>${r} m</b>. Wie groß ist sein <b>Flächeninhalt</b> (in m², gerundet)?`, PI * r * r, `A = π · r² = π · ${r * r} ≈ ${de(PI * r * r, 1)} m².`, Math.max(0.6, PI * r * r * 0.01), de(PI * r * r, 1));
      return MC(`C liegt auf dem Kreis über dem Durchmesser AB. Wie groß ist der Winkel bei <b>C</b> im Dreieck ABC?`, '90°', ['45°', '60°', '180°'], 'Satz des Thales: Jeder Winkel im Halbkreis über dem Durchmesser ist ein rechter Winkel.');
    } },
    { id: 'k8_prisma', g: 8, name: 'Prisma & Zylinder', gen: () => {
      const r = ri(1, 6), h = ri(2, 12);
      if (Math.random() < .5) { const g = ri(2, 10), gh = ri(2, 8); return N(`Ein Prisma hat eine dreieckige Grundfläche (Grundseite ${g} cm, Höhe ${gh} cm) und ist <b>${h} cm</b> hoch. Volumen in cm³?`, g * gh / 2 * h, `V = G · h = (${g} · ${gh} : 2) · ${h} = ${g * gh / 2} · ${h} = ${g * gh / 2 * h} cm³.`); }
      return N(`Ein Zylinder hat den Radius <b>${r} cm</b> und die Höhe <b>${h} cm</b>. Volumen in cm³ (gerundet)?`, PI * r * r * h, `V = π · r² · h = π · ${r * r} · ${h} ≈ ${de(PI * r * r * h, 1)} cm³.`, Math.max(1, PI * r * r * h * 0.01), de(PI * r * r * h, 1));
    } },
    { id: 'k8_wkeit', g: 8, name: 'Wahrscheinlichkeit & Baumdiagramm', gen: () => {
      const t = ri(0, 3);
      if (t === 0) { const ev = pick([['eine gerade Zahl', 3], ['eine Zahl größer als 4', 2], ['eine Primzahl', 3], ['eine Sechs', 1], ['höchstens eine 2', 2]]); return F(`Ein fairer Würfel wird geworfen. Wie groß ist die Wahrscheinlichkeit für <b>${ev[0]}</b>? (als Bruch)`, ev[1], 6, `Laplace: günstige / mögliche Ergebnisse = ${ev[1]}/6 = ${frT(ev[1], 6)}.`); }
      if (t === 1) { const n = pick([2, 3]); return F(`Eine Münze wird <b>${n}-mal</b> geworfen. Wie groß ist die Wahrscheinlichkeit für <b>${n}-mal Kopf</b>?`, 1, 2 ** n, `Pfadregel: (1/2)${n === 2 ? '²' : '³'} = 1/${2 ** n}.`); }
      if (t === 2) { const r = ri(2, 5), b = ri(2, 5), n = r + b; return F(`In einer Kiste liegen ${r} rote und ${b} blaue Mützen. Du ziehst <b>zwei ohne Zurücklegen</b>. Wahrscheinlichkeit für <b>zwei rote</b>?`, r * (r - 1), n * (n - 1), `Pfadregel: ${r}/${n} · ${r - 1}/${n - 1} = ${r * (r - 1)}/${n * (n - 1)} = ${frT(r * (r - 1), n * (n - 1))}.`); }
      const w = pick([4, 6, 8, 10]); return N(`Glücksrad: Mit Wahrscheinlichkeit 1/4 gewinnst du <b>${w} €</b>, sonst nichts. Der Einsatz ist 1 €. Wie groß ist der <b>Erwartungswert des Gewinns</b> (in €)?`, w / 4 - 1, `E = 1/4 · ${w} € − 1 € = ${de(w / 4 - 1)} €.`, 1e-9, de(w / 4 - 1) + ' €');
    } },
    // ===== Klasse 9 =====
    { id: 'k9_quadfkt', g: 9, name: 'Quadratische Funktionen', gen: () => {
      const d = (ri(1, 5)) * pick([-1, 1]), e = ri(1, 6) * pick([-1, 1]), t = ri(0, 2);
      if (t === 0) return MC(`Welchen <b>Scheitelpunkt</b> hat f(x) = (x ${sg(-d)})² ${sg(e)}?`, `S(${d} | ${e})`, [`S(${-d} | ${e})`, `S(${d} | ${-e})`, `S(${e} | ${d})`], `Scheitelpunktform f(x) = (x − d)² + e hat S(d | e). Achtung: (x ${sg(-d)}) bedeutet d = ${d}.`);
      if (t === 1) { const a = ri(-4, 3), b = a + ri(1, 6); return MC(`Welche <b>Nullstellen</b> hat f(x) = (x ${sg(-a)})(x ${sg(-b)})?`, `x = ${a} und x = ${b}`, [`x = ${-a} und x = ${-b}`, `x = ${a} und x = ${-b}`, `x = ${a * b}`], `Ein Produkt ist 0, wenn ein Faktor 0 ist: x ${sg(-a)} = 0 ⇒ x = ${a}; x ${sg(-b)} = 0 ⇒ x = ${b}.`); }
      const a = pick([-2, -1, 2, 3]), x = ri(-3, 3); return N(`f(x) = ${a}(x ${sg(-d)})² ${sg(e)}. Berechne <b>f(${x})</b>.`, a * (x - d) ** 2 + e, `${a} · (${x} ${sg(-d)})² ${sg(e)} = ${a} · ${(x - d) ** 2} ${sg(e)} = ${a * (x - d) ** 2 + e}.`);
    } },
    { id: 'k9_quadgl', g: 9, name: 'Quadratische Gleichungen', gen: () => {
      const t = ri(0, 2);
      if (t === 0) { const a = ri(1, 6), b = ri(1, 7) + a; return MC(`Löse: <b>x² ${sg(-(a + b))}x ${sg(a * b)} = 0</b>`, `x = ${a} oder x = ${b}`, [`x = ${-a} oder x = ${-b}`, `x = ${a + b}`, `keine Lösung`], `p-q-Formel oder Satz von Vieta: Zwei Zahlen mit Summe ${a + b} und Produkt ${a * b} sind ${a} und ${b}.`); }
      if (t === 1) { const n = ri(2, 15); return MC(`Löse: <b>x² = ${n * n}</b>`, `x = ${n} oder x = −${n}`, [`x = ${n}`, `x = ${n * n / 2}`, `keine Lösung`], `Wurzel ziehen, aber beide Vorzeichen beachten: x = ±${n}.`); }
      const p = ri(1, 6) * pick([-1, 1]), q = ri(-5, 12) || 3, D = (p / 2) ** 2 - q; const cnt = D > 0 ? '2 Lösungen' : D === 0 ? '1 Lösung' : 'keine Lösung';
      return MC(`Wie viele Lösungen hat <b>x² ${sg(p)}x ${sg(q)} = 0</b>?`, cnt, ['2 Lösungen', '1 Lösung', 'keine Lösung'], `Diskriminante D = (p/2)² − q = ${de((p / 2) ** 2)} ${sg(-q)} = ${de(D)}. D > 0: zwei, D = 0: eine, D < 0: keine Lösung.`);
    } },
    { id: 'k9_potenz', g: 9, name: 'Potenzen & Potenzgesetze', gen: () => {
      const t = ri(0, 3), a = ri(2, 7), b = ri(2, 6);
      if (t === 0) return N(`2<sup>${a}</sup> · 2<sup>${b}</sup> = 2<sup>?</sup>`, a + b, `Gleiche Basis: Exponenten addieren: ${a} + ${b} = ${a + b}.`);
      if (t === 1) return N(`(10<sup>${a}</sup>)<sup>${b}</sup> = 10<sup>?</sup>`, a * b, `Potenz einer Potenz: Exponenten multiplizieren: ${a} · ${b} = ${a * b}.`);
      if (t === 2) { const k = ri(1, 3); return N(`Schreibe <b>10<sup>−${k}</sup></b> als Dezimalzahl.`, 10 ** -k, `10⁻ᵏ = 1/10ᵏ = ${de(10 ** -k, 3)}.`, 1e-9, de(10 ** -k, 3)); }
      const m = ri(11, 99) / 10, e = ri(2, 5); return N(`Schreibe <b>${de(m, 1)} · 10<sup>${e}</sup></b> als normale Zahl.`, m * 10 ** e, `Komma um ${e} Stellen nach rechts: ${(m * 10 ** e).toLocaleString('de-DE')}.`, 1e-6, (m * 10 ** e).toLocaleString('de-DE'));
    } },
    { id: 'k9_aehnl', g: 9, name: 'Ähnlichkeit & Strahlensätze', gen: () => {
      if (Math.random() < .5) { const k = pick([2, 3, 4]); return N(`Eine Figur wird mit dem Faktor <b>k = ${k}</b> zentrisch gestreckt. Mit welchem Faktor ändert sich der <b>Flächeninhalt</b>?`, k * k, `Längen ·k, Flächen ·k², Volumen ·k³. Hier k² = ${k * k}.`); }
      const a = ri(2, 6), k = pick([2, 3]), b = ri(2, 8); return N(`Strahlensatz: Auf dem ersten Strahl sind die Strecken ${a} cm und ${a * k} cm, die Parallelen sind ${b} cm und <b>x</b> cm lang. Bestimme x.`, b * k, `Verhältnis gleich: x / ${b} = ${a * k} / ${a} = ${k} ⇒ x = ${b * k} cm.`);
    } },
    { id: 'k9_pyth', g: 9, name: 'Satz des Pythagoras', gen: () => {
      const [a, b, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [12, 16, 20]]), t = ri(0, 2);
      if (t === 0) return N(`Ein rechtwinkliges Dreieck hat die Katheten <b>${a}</b> und <b>${b}</b>. Wie lang ist die <b>Hypotenuse</b>?`, c, `c² = a² + b² = ${a * a} + ${b * b} = ${c * c}, also c = ${c}.`);
      if (t === 1) return N(`Hypotenuse <b>${c}</b>, eine Kathete <b>${a}</b>. Wie lang ist die andere Kathete?`, b, `b² = c² − a² = ${c * c} − ${a * a} = ${b * b}, also b = ${b}.`);
      return N(`Ein Rechteck ist <b>${a} m</b> breit und <b>${b} m</b> lang. Wie lang ist die <b>Diagonale</b>?`, c, `Die Diagonale ist Hypotenuse: √(${a}² + ${b}²) = √${c * c} = ${c} m.`);
    } },
    { id: 'k9_bedingt', g: 9, name: 'Vierfeldertafel & bedingte Wahrscheinlichkeit', gen: () => {
      const ab = ri(5, 30), anb = ri(5, 30), nab = ri(5, 30), nanb = ri(5, 30);
      if (Math.random() < .5) return N(`Vierfeldertafel (Pinguine): <table class="vft"><tr><td></td><td>Mütze</td><td>keine Mütze</td><td>Σ</td></tr><tr><td>Schal</td><td>${ab}</td><td>${anb}</td><td>${ab + anb}</td></tr><tr><td>kein Schal</td><td>${nab}</td><td><b>?</b></td><td>${nab + nanb}</td></tr></table>Welche Zahl fehlt?`, nanb, `Zeilensumme: ${nab + nanb} − ${nab} = ${nanb}.`);
      return F(`Von ${ab + nab} Pinguinen mit Mütze tragen ${ab} auch einen Schal. Wie groß ist P(Schal | Mütze)? (als Bruch)`, ab, ab + nab, `Bedingte Wahrscheinlichkeit: nur die Pinguine mit Mütze zählen: ${ab}/${ab + nab} = ${frT(ab, ab + nab)}.`);
    } },
    // ===== Klasse 10 =====
    { id: 'k10_koerper', g: 10, name: 'Pyramide, Kegel & Kugel', gen: () => {
      const t = ri(0, 2), r = ri(1, 6), h = ri(3, 12);
      if (t === 0) { const a = ri(2, 9), hh = 3 * ri(1, 5); return N(`Eine quadratische Pyramide hat die Grundkante <b>${a} cm</b> und die Höhe <b>${hh} cm</b>. Volumen in cm³?`, a * a * hh / 3, `V = 1/3 · G · h = 1/3 · ${a * a} · ${hh} = ${a * a * hh / 3} cm³.`); }
      if (t === 1) return N(`Ein Kegel hat r = <b>${r} cm</b> und h = <b>${h} cm</b>. Volumen in cm³ (gerundet)?`, PI * r * r * h / 3, `V = 1/3 · π · r² · h = 1/3 · π · ${r * r} · ${h} ≈ ${de(PI * r * r * h / 3, 1)} cm³.`, Math.max(1, PI * r * r * h / 3 * 0.01), de(PI * r * r * h / 3, 1));
      return N(`Eine Kugel hat den Radius <b>${r} cm</b>. Volumen in cm³ (gerundet)?`, 4 / 3 * PI * r ** 3, `V = 4/3 · π · r³ = 4/3 · π · ${r ** 3} ≈ ${de(4 / 3 * PI * r ** 3, 1)} cm³.`, Math.max(1, 4 / 3 * PI * r ** 3 * 0.01), de(4 / 3 * PI * r ** 3, 1));
    } },
    { id: 'k10_expo', g: 10, name: 'Exponentialfunktionen & Logarithmus', gen: () => {
      const t = ri(0, 3);
      if (t === 0) { const p = pick([2, 3, 5, 8, 10, 20]); return N(`Ein Bestand wächst jedes Jahr um <b>${p} %</b>. Mit welchem <b>Wachstumsfaktor</b> wird jährlich multipliziert?`, 1 + p / 100, `b = 1 + p/100 = 1 + ${p}/100 = ${de(1 + p / 100, 2)}.`, 1e-9, de(1 + p / 100, 2)); }
      if (t === 1) { const b = pick([2, 3, 5, 10]), e = ri(2, b === 10 ? 6 : 5); return N(`Berechne: <b>log<sub>${b}</sub>(${b ** e})</b>`, e, `log_${b}(${b ** e}) fragt: ${b} hoch wie viel ergibt ${b ** e}? ${b}^${e} = ${b ** e}, also ${e}.`); }
      if (t === 2) { const e = ri(3, 10); return N(`Löse: <b>2<sup>x</sup> = ${2 ** e}</b>`, e, `${2 ** e} = 2^${e}, also x = ${e}.`); }
      const s = pick([100, 200, 400, 800]), n = ri(1, 3); return N(`${s} Bakterien verdoppeln sich jede Stunde. Wie viele sind es nach <b>${n} Stunden</b>?`, s * 2 ** n, `N = ${s} · 2^${n} = ${s * 2 ** n}.`);
    } },
    { id: 'k10_trig', g: 10, name: 'Trigonometrie (sin, cos, tan)', gen: () => {
      const t = ri(0, 2);
      if (t === 0) { const [w, v] = pick([['sin 30°', 0.5], ['cos 60°', 0.5], ['tan 45°', 1], ['sin 90°', 1], ['cos 0°', 1], ['cos 90°', 0], ['sin 0°', 0]]); return N(`Gib den genauen Wert an: <b>${w}</b>`, v, `Merkwerte am Einheitskreis bzw. Geodreieck: ${w} = ${de(v)}.`, 1e-9, de(v)); }
      if (t === 1) { const c = ri(4, 20) * 2; return N(`Rechtwinkliges Dreieck: Hypotenuse <b>${c} cm</b>, Winkel α = <b>30°</b>. Wie lang ist die <b>Gegenkathete</b> von α?`, c / 2, `sin α = Gegenkathete / Hypotenuse ⇒ GK = ${c} · sin 30° = ${c} · 0,5 = ${c / 2} cm.`); }
      const f = pick([['Gegenkathete / Hypotenuse', 'sin α'], ['Ankathete / Hypotenuse', 'cos α'], ['Gegenkathete / Ankathete', 'tan α']]); return MC(`Welches Verhältnis ist <b>${f[1]}</b> im rechtwinkligen Dreieck?`, f[0], ['Gegenkathete / Hypotenuse', 'Ankathete / Hypotenuse', 'Gegenkathete / Ankathete', 'Hypotenuse / Ankathete'], 'Merksatz: sin = GK/H, cos = AK/H, tan = GK/AK.');
    } },
    { id: 'k10_sinus', g: 10, name: 'Sinusfunktion & periodische Vorgänge', gen: () => {
      const a = ri(2, 6), b = pick([2, 3, 4]);
      if (Math.random() < .5) return N(`Welche <b>Amplitude</b> hat f(x) = ${a} · sin(${b}x)?`, a, `Bei f(x) = a · sin(bx) ist |a| die Amplitude: ${a}.`);
      return MC(`Welche <b>Periode</b> hat f(x) = ${a} · sin(${b}x)?`, b === 2 ? 'π' : b === 4 ? 'π/2' : '2π/3', ['2π', 'π', 'π/2', '2π/3', '4π'].filter(x => x !== (b === 2 ? 'π' : b === 4 ? 'π/2' : '2π/3')).slice(0, 3), `Periode p = 2π / b = 2π / ${b}.`);
    } },
    // ===== Klasse 11 (Einführungsphase) =====
    { id: 'k11_funktionen', g: 11, name: 'Funktionen & ihre Graphen', gen: () => {
      const t = ri(0, 2);
      if (t === 0) { const f = pick([['x⁴ − 3x² + 1', 'achsensymmetrisch zur y-Achse'], ['x³ − 2x', 'punktsymmetrisch zum Ursprung'], ['x³ + x²', 'keine dieser Symmetrien'], ['2x⁶ + x²', 'achsensymmetrisch zur y-Achse'], ['−x⁵ + 4x³ − x', 'punktsymmetrisch zum Ursprung']]); return MC(`Welche Symmetrie hat f(x) = <b>${f[0]}</b>?`, f[1], ['achsensymmetrisch zur y-Achse', 'punktsymmetrisch zum Ursprung', 'keine dieser Symmetrien'], 'Nur gerade Exponenten → achsensymmetrisch; nur ungerade → punktsymmetrisch; gemischt → keine.'); }
      if (t === 1) { const f = pick([['−2x³ + x', 'f(x) → −∞'], ['3x⁴ − x', 'f(x) → +∞'], ['−x⁴ + 5x²', 'f(x) → −∞'], ['0,5x⁵ − 7', 'f(x) → +∞']]); return MC(`Wie verhält sich f(x) = <b>${f[0]}</b> für x → +∞?`, f[1], ['f(x) → +∞', 'f(x) → −∞', 'f(x) → 0'], 'Entscheidend ist der Summand mit der höchsten Potenz (Vorzeichen und Grad).'); }
      const a = ri(-5, -1), b = ri(1, 5); return N(`Wie viele <b>Nullstellen</b> hat f(x) = x(x ${sg(-a)})(x ${sg(-b)})?`, 3, `Satz vom Nullprodukt: x = 0, x = ${a}, x = ${b} → 3 Nullstellen.`);
    } },
    { id: 'k11_ableitung', g: 11, name: 'Änderungsrate & Ableitung', gen: () => {
      const a = ri(1, 5), b = ri(-6, 6), c = ri(-5, 5), x = ri(-3, 3), t = ri(0, 2);
      if (t === 0) return N(`f(x) = ${a}x² ${sg(b)}x ${sg(c)}. Berechne <b>f'(${x})</b>.`, 2 * a * x + b, `f'(x) = ${2 * a}x ${sg(b)} (Potenzregel). f'(${x}) = ${2 * a} · ${neg(x)} ${sg(b)} = ${2 * a * x + b}.`);
      if (t === 1) { const x1 = ri(0, 2), x2 = x1 + ri(1, 3); const f = v => v * v; return N(`Mittlere Änderungsrate von f(x) = x² im Intervall <b>[${x1}; ${x2}]</b>?`, (f(x2) - f(x1)) / (x2 - x1), `(f(${x2}) − f(${x1})) / (${x2} − ${x1}) = (${f(x2)} − ${f(x1)}) / ${x2 - x1} = ${(f(x2) - f(x1)) / (x2 - x1)}.`); }
      const n = ri(3, 6); return MC(`Was ist die Ableitung von f(x) = <b>x<sup>${n}</sup></b>?`, `${n}x^${n - 1}`, [`x^${n - 1}`, `${n}x^${n}`, `${n - 1}x^${n}`], `Potenzregel: (xⁿ)' = n · xⁿ⁻¹ = ${n}x^${n - 1}.`);
    } },
    { id: 'k11_vektoren', g: 11, name: 'Vektoren & Geraden im Raum', gen: () => {
      const t = ri(0, 2);
      if (t === 0) { const [x, y, z, l] = pick([[2, 3, 6, 7], [1, 4, 8, 9], [2, 6, 9, 11], [4, 4, 7, 9], [3, 4, 12, 13], [0, 3, 4, 5]]); return N(`Wie lang ist der Vektor <b>(${x} | ${y} | ${z})</b>?`, l, `|v| = √(${x}² + ${y}² + ${z}²) = √${l * l} = ${l}.`); }
      if (t === 1) { const a = [ri(-5, 5), ri(-5, 5), ri(-5, 5)], b = [ri(-5, 5), ri(-5, 5), ri(-5, 5)]; const s = a.map((v, i) => v + b[i]); return MC(`Berechne <b>(${a.join(' | ')}) + (${b.join(' | ')})</b>`, `(${s.join(' | ')})`, [`(${a.map((v, i) => v - b[i]).join(' | ')})`, `(${s[0]} | ${s[2]} | ${s[1]})`, `(${a.map((v, i) => v * b[i]).join(' | ')})`], 'Vektoren werden komponentenweise addiert.'); }
      const A = [ri(-4, 4) * 2, ri(-4, 4) * 2, ri(-4, 4) * 2], B = [ri(-4, 4) * 2, ri(-4, 4) * 2, ri(-4, 4) * 2]; const M = A.map((v, i) => (v + B[i]) / 2);
      return MC(`Mittelpunkt der Strecke von A(${A.join(' | ')}) nach B(${B.join(' | ')})?`, `M(${M.join(' | ')})`, [`M(${A.map((v, i) => v + B[i]).join(' | ')})`, `M(${A.map((v, i) => (B[i] - v) / 2).join(' | ')})`, `M(${B.join(' | ')})`], 'Mittelpunkt = (A + B) / 2, komponentenweise.');
    } },
    { id: 'k11_extrem', g: 11, name: 'Extrem- & Wendestellen', gen: () => {
      const t = ri(0, 2);
      if (t === 0) { const h = ri(-4, 5), c = ri(-5, 5); return N(`An welcher Stelle x hat f(x) = x² ${sg(-2 * h)}x ${sg(c)} ihren <b>Tiefpunkt</b>?`, h, `f'(x) = 2x ${sg(-2 * h)} = 0 ⇒ x = ${h}. f''(x) = 2 > 0 ⇒ Tiefpunkt.`); }
      if (t === 1) { const s = pick([['f\'(x₀) = 0 und f\'\'(x₀) < 0', 'Hochpunkt'], ['f\'(x₀) = 0 und f\'\'(x₀) > 0', 'Tiefpunkt'], ['f\'\'(x₀) = 0 und f\'\'\'(x₀) ≠ 0', 'Wendepunkt']]); return MC(`Was liegt bei x₀ vor, wenn <b>${s[0]}</b>?`, s[1], ['Hochpunkt', 'Tiefpunkt', 'Wendepunkt', 'Nullstelle'], 'Hinreichende Bedingungen: f\' = 0 mit f\'\' < 0 → Hochpunkt, f\'\' > 0 → Tiefpunkt; f\'\' = 0 mit f\'\'\' ≠ 0 → Wendepunkt.'); }
      const a = ri(1, 4); return N(`An welcher Stelle hat f(x) = x³ ${sg(-3 * a)}x² ${sg(ri(-5, 5))} ihren <b>Wendepunkt</b>?`, a, `f''(x) = 6x ${sg(-6 * a)} = 0 ⇒ x = ${a}.`);
    } },
    { id: 'k11_binomial', g: 11, name: 'Bernoulli-Ketten & Binomialverteilung', gen: () => {
      if (Math.random() < .5) { const n = pick([10, 20, 50, 100, 200]), p = pick([0.1, 0.2, 0.25, 0.5]); return N(`X ist binomialverteilt mit n = ${n} und p = ${de(p)}. Wie groß ist der <b>Erwartungswert</b>?`, n * p, `E(X) = n · p = ${n} · ${de(p)} = ${de(n * p)}.`); }
      const n = pick([2, 3, 4]); return F(`Ein fairer Würfel wird ${n}-mal geworfen. Wahrscheinlichkeit für <b>keine Sechs</b>? (als Bruch)`, 5 ** n, 6 ** n, `P(X = 0) = (5/6)^${n} = ${5 ** n}/${6 ** n}.`);
    } },
    // ===== Klasse 12/13 (Qualifikationsphase) =====
    { id: 'k12_ableitregeln', g: 12, name: 'Ableitungsregeln, e- & ln-Funktion', gen: () => {
      const t = ri(0, 3), k = ri(2, 6);
      if (t === 0) return N(`f(x) = e<sup>${k}x</sup>. Berechne <b>f'(0)</b>.`, k, `Kettenregel: f'(x) = ${k} · e^(${k}x). f'(0) = ${k} · e⁰ = ${k}.`);
      if (t === 1) return F(`f(x) = ln(x). Berechne <b>f'(${k})</b>.`, 1, k, `(ln x)' = 1/x, also f'(${k}) = 1/${k}.`);
      if (t === 2) { const a = ri(2, 5); return N(`f(x) = (${a}x + 1)³. Berechne <b>f'(0)</b>.`, 3 * a, `Kettenregel: f'(x) = 3(${a}x + 1)² · ${a}. f'(0) = 3 · 1 · ${a} = ${3 * a}.`); }
      return N(`f(x) = x · e<sup>x</sup>. Berechne <b>f'(0)</b>.`, 1, `Produktregel: f'(x) = 1 · eˣ + x · eˣ. f'(0) = 1 + 0 = 1.`);
    } },
    { id: 'k12_integral', g: 12, name: 'Integralrechnung', gen: () => {
      const t = ri(0, 2), b = ri(1, 4);
      if (t === 0) { const a = ri(1, 3), c = a + ri(1, 3); return N(`Berechne <b>∫<sub>${a}</sub><sup>${c}</sup> 2x dx</b>`, c * c - a * a, `Stammfunktion F(x) = x². F(${c}) − F(${a}) = ${c * c} − ${a * a} = ${c * c - a * a}.`); }
      if (t === 1) return N(`Berechne <b>∫<sub>0</sub><sup>${b}</sup> 3x² dx</b>`, b ** 3, `F(x) = x³. F(${b}) − F(0) = ${b ** 3}.`);
      const n = ri(2, 5); return MC(`Welche Funktion ist eine <b>Stammfunktion</b> von f(x) = x<sup>${n}</sup>?`, `x^${n + 1}/${n + 1}`, [`${n}x^${n - 1}`, `x^${n + 1}`, `x^${n - 1}/${n - 1}`], `Umkehrung der Potenzregel: ∫xⁿ dx = xⁿ⁺¹/(n+1) + C.`);
    } },
    { id: 'k12_analytisch', g: 12, name: 'Analytische Geometrie', gen: () => {
      const t = ri(0, 2), a = [ri(-4, 4), ri(-4, 4), ri(-4, 4)], b = [ri(-4, 4), ri(-4, 4), ri(-4, 4)];
      if (t === 0) return N(`Skalarprodukt: <b>(${a.join(' | ')}) · (${b.join(' | ')})</b>`, a[0] * b[0] + a[1] * b[1] + a[2] * b[2], `a₁b₁ + a₂b₂ + a₃b₃ = ${a[0] * b[0]} ${sg(a[1] * b[1])} ${sg(a[2] * b[2])} = ${a[0] * b[0] + a[1] * b[1] + a[2] * b[2]}.`);
      if (t === 1) { const u = [ri(1, 4), ri(-3, 3), ri(1, 3)]; const orth = Math.random() < .5; const v = orth ? [u[1], -u[0], 0] : [u[1] + 1, -u[0], 1]; const s = u[0] * v[0] + u[1] * v[1] + u[2] * v[2]; return MC(`Sind <b>(${u.join(' | ')})</b> und <b>(${v.join(' | ')})</b> orthogonal?`, s === 0 ? 'Ja' : 'Nein', [s === 0 ? 'Nein' : 'Ja'], `Orthogonal genau dann, wenn das Skalarprodukt 0 ist. Hier: ${s}.`); }
      const n = [ri(1, 3), ri(-2, 3), ri(1, 3)], P = [ri(-2, 3), ri(-2, 3), ri(-2, 3)], d = n[0] * P[0] + n[1] * P[1] + n[2] * P[2]; const on = Math.random() < .5; const Q = on ? P : [P[0] + 1, P[1], P[2]]; const val = n[0] * Q[0] + n[1] * Q[1] + n[2] * Q[2];
      return MC(`Liegt der Punkt Q(${Q.join(' | ')}) in der Ebene <b>${n[0]}x₁ ${sg(n[1])}x₂ ${sg(n[2])}x₃ = ${d}</b>?`, val === d ? 'Ja' : 'Nein', [val === d ? 'Nein' : 'Ja'], `Einsetzen: ${n[0]}·${neg(Q[0])} ${sg(n[1])}·${neg(Q[1])} ${sg(n[2])}·${neg(Q[2])} = ${val}${val === d ? ' = ' : ' ≠ '}${d}.`);
    } },
    { id: 'k12_lgs', g: 12, name: 'Lineare Gleichungssysteme (Gauß)', gen: () => {
      const x = ri(-3, 4), y = ri(-3, 4), z = ri(-3, 4);
      return N(`Löse (Stufenform) und gib <b>x</b> an:<br>x + y + z = ${x + y + z}<br>y + z = ${y + z}<br>z = ${z}`, x, `Rückwärts einsetzen: z = ${z}, y = ${y + z} − ${neg(z)} = ${y}, x = ${x + y + z} − ${neg(y)} − ${neg(z)} = ${x}.`);
    } },
    { id: 'k12_kombinatorik', g: 12, name: 'Kombinatorik', gen: () => {
      const t = ri(0, 2);
      if (t === 0) { const n = ri(3, 6); return N(`Auf wie viele Arten können sich <b>${n}</b> Pinguine in einer Reihe aufstellen?`, [1, 1, 2, 6, 24, 120, 720][n], `${n}! = ${Array.from({ length: n }, (_, i) => n - i).join(' · ')} = ${[1, 1, 2, 6, 24, 120, 720][n]}.`); }
      if (t === 1) { const n = ri(4, 8), k = 2; return N(`Wie viele Möglichkeiten gibt es, aus <b>${n}</b> Pinguinen <b>${k}</b> auszuwählen (ohne Reihenfolge)?`, n * (n - 1) / 2, `(${n} über 2) = ${n} · ${n - 1} / 2 = ${n * (n - 1) / 2}.`); }
      const k = ri(3, 5); return N(`Wie viele <b>${k}-stellige PINs</b> gibt es mit den Ziffern 0–9 (Wiederholung erlaubt)?`, 10 ** k, `10 Möglichkeiten pro Stelle: 10^${k} = ${(10 ** k).toLocaleString('de-DE')}.`);
    } },
    { id: 'k12_binomial', g: 12, name: 'Binomialverteilung', gen: () => {
      const t = ri(0, 2);
      if (t === 0) { const [n, p, s] = pick([[100, 0.5, 5], [400, 0.5, 10], [100, 0.2, 4], [25, 0.2, 2], [900, 0.1, 9], [36, 0.5, 3]]); return N(`X ~ B(n = ${n}, p = ${de(p)}). Berechne die <b>Standardabweichung σ</b>.`, s, `σ = √(n · p · (1 − p)) = √(${n} · ${de(p)} · ${de(1 - p)}) = √${de(n * p * (1 - p))} = ${s}.`); }
      if (t === 1) { const n = 4, k = ri(0, 4); const c = [1, 4, 6, 4, 1][k]; return F(`Eine Münze wird 4-mal geworfen. P(genau <b>${k}</b>-mal Kopf)? (als Bruch)`, c, 16, `P(X = ${k}) = (4 über ${k}) · 0,5⁴ = ${c}/16 = ${frT(c, 16)}.`); }
      const n = pick([10, 20, 50]), p = pick([0.1, 0.3, 0.5]); return N(`Bei einer Lieferung ist jedes Teil mit p = ${de(p)} defekt. Wie viele defekte Teile erwartest du bei <b>${n}</b> Teilen?`, n * p, `E(X) = n · p = ${n} · ${de(p)} = ${de(n * p)}.`);
    } },
    { id: 'k12_test', g: 12, name: 'Hypothesentests', gen: () => {
      const t = ri(0, 2);
      if (t === 0) return MC('Was ist ein <b>Fehler 1. Art</b>?', 'H₀ wird abgelehnt, obwohl H₀ wahr ist', ['H₀ wird beibehalten, obwohl H₀ falsch ist', 'H₁ wird abgelehnt, obwohl H₁ falsch ist', 'Der Stichprobenumfang ist zu klein'], 'Fehler 1. Art: Ablehnen einer wahren Nullhypothese (Wahrscheinlichkeit höchstens α). Fehler 2. Art: Beibehalten einer falschen Nullhypothese.');
      if (t === 1) { const k = pick([62, 58, 45, 38, 55, 64]); const out = Math.abs(k - 50) > 10; return MC(`H₀: p = 0,5 bei n = 100 Würfen (μ = 50, σ = 5). Annahmebereich ≈ μ ± 2σ. Es fallen <b>${k}</b>-mal Kopf. Wird H₀ abgelehnt?`, out ? 'Ja' : 'Nein', [out ? 'Nein' : 'Ja'], `Annahmebereich ≈ [40; 60]. ${k} liegt ${out ? 'außerhalb' : 'innerhalb'}, also H₀ ${out ? 'ablehnen' : 'beibehalten'}.`); }
      return MC('Ein Signifikanzniveau von <b>α = 5 %</b> bedeutet …', 'die Wahrscheinlichkeit für einen Fehler 1. Art ist höchstens 5 %', ['H₀ ist zu 95 % richtig', 'das Ergebnis weicht um 5 % ab', 'die Wahrscheinlichkeit für einen Fehler 2. Art ist 5 %'], 'α begrenzt die Wahrscheinlichkeit, eine wahre Nullhypothese fälschlich abzulehnen.');
    } },
    { id: 'k12_normal', g: 12, name: 'Normalverteilung', gen: () => {
      const t = ri(0, 1), mu = ri(10, 50) * 2, s = ri(2, 8);
      if (t === 0) { const r = pick([['1σ', '68,3 %'], ['2σ', '95,4 %'], ['3σ', '99,7 %']]); return MC(`Wie viel Prozent der Werte liegen bei einer Normalverteilung ungefähr im Intervall <b>μ ± ${r[0]}</b>?`, r[1], ['68,3 %', '95,4 %', '99,7 %', '50 %'], 'σ-Regeln: μ ± σ ≈ 68,3 %, μ ± 2σ ≈ 95,4 %, μ ± 3σ ≈ 99,7 %.'); }
      return MC(`Körpergrößen von Pinguinen: μ = ${mu} cm, σ = ${s} cm. In welchem Intervall liegen etwa <b>95 %</b> der Werte?`, `[${mu - 2 * s}; ${mu + 2 * s}]`, [`[${mu - s}; ${mu + s}]`, `[${mu - 3 * s}; ${mu + 3 * s}]`, `[${mu}; ${mu + 2 * s}]`], `μ ± 2σ = ${mu} ± ${2 * s}.`);
    } },
  ];
  // Klasse 13 nutzt die Themen der Qualifikationsphase (12/13)
  const topicsFor = (grade, review) => TOPICS.filter(t => (review ? t.g <= grade : t.g === Math.min(grade, 12)) && t.g >= 5);
  const byId = Object.fromEntries(TOPICS.map(t => [t.id, t]));

  // Antwort parsen: ganze Zahlen, Dezimalzahlen (Komma), Brüche a/b, Einheiten/Prozent werden ignoriert
  function parse(s) {
    s = String(s).trim().replace(/−/g, '-').replace(/\s+/g, '').replace(/\.(?=\d{3}(\D|$))/g, '');
    const m = s.match(/^(-?\d+(?:[.,]\d+)?)\/(-?\d+(?:[.,]\d+)?)/);
    if (m) { const a = parseFloat(m[1].replace(',', '.')), b = parseFloat(m[2].replace(',', '.')); return b ? a / b : NaN; }
    const n = s.match(/^-?\d+(?:[.,]\d+)?/); return n ? parseFloat(n[0].replace(',', '.')) : NaN;
  }
  function make(topicId) { const t = byId[topicId]; const q = t.gen(); q.topic = t.id; q.topicName = t.name; q.grade = t.g; return q; }
  return { TOPICS, topicsFor, byId, make, parse };
})();
