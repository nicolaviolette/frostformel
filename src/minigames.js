// ===== Aufgaben-Oberfläche (Quiz) und Sicherungskasten =====
function h(tag, attrs = {}, parent, html) { const e = document.createElement(tag); for (const k in attrs) { if (k === 'cls') e.className = attrs[k]; else if (k.startsWith('on')) e[k] = attrs[k]; else e.setAttribute(k, attrs[k]); } if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e; }
function status(el) { const s = h('div', { cls: 'mg-status' }, el); return (txt, cls = '') => { s.textContent = txt; s.className = 'mg-status ' + cls; }; }
function shake(e) { e.classList.remove('shake'); void e.offsetWidth; e.classList.add('shake'); }

// Zeigt eine Mathe-Aufgabe. Bei falscher Antwort: Lösungsweg + neue Aufgabe zum selben Thema.
// newQ(): liefert eine Aufgabe aus T.make; onAnswer(q, ok) zählt die Statistik; onSolved() schließt die Station ab.
function renderQuiz(el, newQ, onAnswer, onSolved) {
  let q = newQ(), locked = false;
  const draw = () => {
    el.innerHTML = '';
    h('div', { cls: 'q-topic' }, el, `Klasse ${q.grade === 12 ? '12/13' : q.grade} · ${U.esc(q.topicName)}`);
    h('div', { cls: 'q-text' }, el, q.q);
    const st = status(el);
    const wrong = (given) => {
      locked = true; onAnswer(q, false);
      st('Leider falsch.', 'bad');
      const box = h('div', { cls: 'q-expl' }, el);
      h('div', { cls: 'q-sol' }, box, `Richtige Lösung: <b>${q.choices ? U.esc(q.choices[q.correct]) : (q.showHtml || U.esc(q.show))}</b>`);
      h('div', {}, box, q.expl);
      h('button', { cls: 'mg-btn primary', onclick: () => { q = newQ(); q.retry = true; locked = false; draw(); } }, el, 'Neue Aufgabe zum selben Thema →');
    };
    const right = () => { locked = true; onAnswer(q, true); st('Richtig! ✓', 'good'); onSolved(); };
    if (q.choices) {
      const wrap = h('div', { cls: 'q-choices' }, el);
      q.choices.forEach((c, i) => { const b = h('button', { cls: 'q-choice' }, wrap); b.textContent = c; b.onclick = () => { if (locked) return; if (i === q.correct) { b.classList.add('ok'); right(); } else { b.classList.add('no'); wrap.children[q.correct].classList.add('ok'); wrong(c); } }; });
    } else {
      const row = h('div', { cls: 'row' }, el);
      const inp = h('input', { type: 'text', inputmode: q.frac ? 'text' : 'decimal', cls: 'mg-input', placeholder: q.frac ? 'z. B. 3/4' : 'Antwort', autocomplete: 'off' }, row);
      const go = () => {
        if (locked) return; const v = T.parse(inp.value); if (isNaN(v)) { shake(inp); st('Bitte eine Zahl eingeben' + (q.frac ? ' (Bruch wie 3/4 geht auch)' : '') + '.', 'bad'); return; }
        inp.disabled = true; if (Math.abs(v - q.a) <= q.tol + 1e-9) right(); else wrong(inp.value);
      };
      h('button', { cls: 'mg-btn pm', title: 'Vorzeichen wechseln', onclick: () => { const v = inp.value.trim(); inp.value = /^[-−]/.test(v) ? v.replace(/^[-−]\s*/, '') : '-' + v; inp.focus(); } }, row, '±');
      h('button', { cls: 'mg-btn primary', onclick: go }, row, 'OK');
      inp.addEventListener('keydown', e => { if (e.key === 'Escape') return; e.stopPropagation(); if (e.key === 'Enter') go(); });
      setTimeout(() => inp.focus(), 60);
    }
  };
  draw();
}

const MINIGAMES = {
  fuses: {
    title: 'Sicherungskasten',
    create(el, diff, done) {
      h('p', { cls: 'mg-info' }, el, 'Ein Schummel-Pinguin hat die Sicherungen rausgeworfen! Schalte alle wieder <b>EIN</b>.');
      const wrap = h('div', { cls: 'fuses' }, el); const st = status(el);
      const s = Array.from({ length: 6 }, () => Math.random() < .3);
      if (s.every(Boolean)) s[0] = false;
      const draw = () => { wrap.innerHTML = ''; s.forEach((v, i) => { const b = h('button', { cls: 'fuse' + (v ? ' on' : '') }, wrap, v ? 'EIN' : 'AUS'); b.onclick = () => { s[i] = !s[i]; draw(); if (s.every(Boolean)) { st('Licht ist wieder an! 💡', 'good'); done(); } }; }); };
      draw(); st('');
    },
  },
};
