/* α7R VI Setup — app */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const KEY = 'a7rvi-setup-v4';
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

const state = { bview: 'rear', pickedCtrl: null, view: 'setup', step: 0, done: new Set(), mr: 'P1', bmode: 'Still', ctrl: null, follow: null, notes: '' };
try {
  const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
  if (Number.isInteger(saved.step)) state.step = Math.min(saved.step, STEPS.length - 1);
  if (Array.isArray(saved.done)) state.done = new Set(saved.done);
  if (saved.notes) state.notes = saved.notes;
} catch (e) { /* storage unavailable */ }
function save() {
  try { localStorage.setItem(KEY, JSON.stringify({ step: state.step, done: [...state.done], notes: state.notes })); } catch (e) { }
}

/* ---------- camera mounting ---------- */
function cameraHTML(opts = {}) {
  const rear = opts.rear !== false;
  return `<div class="camera${opts.top ? ' with-top' : ''}${rear ? '' : ' top-only'}">
    <div class="topwrap"${opts.top ? '' : ' hidden'}>${topSVG()}</div>
    <div class="rearwrap"${rear ? '' : ' hidden'}>${rearSVG()}<div class="screen" aria-live="polite"></div></div>
    <div class="scrtools"><button class="tl replay">↻ Replay</button><button class="tl zoom">⤢ Bigger screen</button></div>
    <div class="mscreen"><div class="screen"></div></div></div>`;
}
function wireCamera(root, onCtrl) {
  root.querySelectorAll('.ctrl').forEach(g => {
    g.addEventListener('click', () => onCtrl && onCtrl(g.dataset.ctrl));
    g.addEventListener('mouseenter', () => showTip(root, g.dataset.ctrl, g));
    g.addEventListener('mouseleave', () => hideTip(root));
  });
  const z = root.querySelector('.zoom');
  if (z) z.onclick = () => openZoom(root.querySelector('.rearwrap .screen').innerHTML);
}
function showTip(root, id, g) {
  const c = CONTROLS[id]; if (!c) return;
  let tip = root.querySelector('.tip');
  if (!tip) { tip = document.createElement('div'); tip.className = 'tip'; root.querySelector('.camera').appendChild(tip); }
  tip.textContent = c.name;
  const rb = root.querySelector('.camera').getBoundingClientRect(), gb = g.getBoundingClientRect();
  tip.style.left = (gb.left - rb.left + gb.width / 2) + 'px';
  tip.style.top = (gb.top - rb.top - 8) + 'px';
  tip.hidden = false;
}
function hideTip(root) { const t = root.querySelector('.tip'); if (t) t.hidden = true; }
function openZoom(html) {
  const d = $('#zoom');
  d.querySelector('.zbody').innerHTML = html;
  d.hidden = false;
}

function setScreens(host, html) { host.querySelectorAll('.screen').forEach(e => e.innerHTML = html); }

/* ---------- step helpers ---------- */
const phaseOf = s => PHASES.findIndex(p => p.id === s.phase);
const phaseIdx = s => STEPS.filter(x => x.phase === s.phase).indexOf(s) + 1;
function stepTitle(s) {
  if (s.title) return s.title;
  if (s.set.length === 1) return s.set[0][0] === displayName(s.item) ? displayName(s.item) : s.set[0][0];
  return displayName(s.item);
}
function crumbs(s) {
  if (s.kind !== 'menu' && s.kind !== 'reg') return '';
  const tree = buildTree(s.mode);
  const t = tree.find(x => x.name === s.tab);
  const gi = t.groups.findIndex(g => g[0] === s.group);
  const meta = TAB_META[s.tab];
  const num = s.tab === 'My Menu' ? '' : (gi + 1) + ' ';
  return `<div class="crumbs"><span class="chip mode">${s.mode === 'Still' ? '▣ Still' : '▸ Movie'}</span><span class="chip tab" style="--tc:${meta.color}">${esc(s.tab)}</span><span class="sep">›</span><span class="chip">${esc(num + s.group)}</span><span class="sep">›</span><span class="chip item">${esc(displayName(s.item))}</span></div>`;
}
function ctrlsFor(s) {
  if (s.kind === 'menu' || s.kind === 'reg') return ['MENU', 'WHEEL', 'CENTER'];
  return s.ctrls || [];
}
function dialFor(idx, list) {
  for (let i = idx; i >= 0; i--) if (list[i].dial) return list[i].dial;
  return { mode: 'A', smq: 'Still' };
}
function needsTop(s) { return ctrlsFor(s).some(c => POS[c] && POS[c].top && !POS[c].rear); }
function registeredBefore(idx, list) {
  const r = new Set();
  for (let i = 0; i < idx; i++) if (list[i].kind === 'reg') r.add(list[i].preset);
  return r;
}
function presetAt(idx, list) {
  const s = list[idx];
  if (s.preset) return presetById(s.preset);
  return null;
}
function sameSubmenu(idx, list) {
  const s = list[idx], p = list[idx - 1];
  return p && s.kind === 'menu' && p.kind === 'menu' && p.mode === s.mode && p.tab === s.tab && p.group === s.group;
}

/* ---------- the step player (used by Setup and Follow a list) ---------- */
let anim = [];
function clearAnim() { anim.forEach(clearTimeout); anim = []; }

function renderPlayer(host, list, idx, opts) {
  const s = list[idx];
  const top = needsTop(s) || s.dial && (s.kind === 'hw' || s.kind === 'test');
  host.innerHTML = `<div class="stage">
    <div class="camcol">${cameraHTML({ top })}</div>
    <aside class="card">${cardHTML(list, idx, opts)}</aside></div>`;
  wireCamera(host, id => { highlight(host, [id], { numbers: false }); });
  const dial = dialFor(idx, list);
  setDials(host, s.dial ? s.dial.mode : dial.mode, s.dial ? s.dial.smq : dial.smq);
  cropTop(host, s.dial ? [...ctrlsFor(s), 'MODE'] : ctrlsFor(s));
  playScreen(host, list, idx);
  host.querySelector('.replay').onclick = () => playScreen(host, list, idx);
  wireCard(host, list, idx, opts);
}

function playScreen(host, list, idx) {
  clearAnim();
  const s = list[idx], ctrls = ctrlsFor(s);
  const scr = { set innerHTML(h) { host.querySelectorAll('.screen').forEach(e => e.innerHTML = h); } };
  if (s.kind === 'menu') {
    const loc = { ...s, stage: 0 };
    const show = st => { scr.innerHTML = menuScreen({ ...loc, stage: st }); highlight(host, ctrls); markActive(host, ctrls[st === 0 ? 0 : st === 3 ? 2 : 1]); };
    if (reduced) { show(3); return; }
    show(0);
    [1, 2, 3].forEach((st, k) => anim.push(setTimeout(() => show(st), 520 * (k + 1))));
  } else if (s.kind === 'reg') {
    const show = st => {
      scr.innerHTML = st < 3 ? menuScreen({ ...s, stage: st, noPicker: true }) : regScreen(s, registeredBefore(idx, list));
      highlight(host, ctrls); markActive(host, ctrls[st === 0 ? 0 : st === 3 ? 2 : 1]);
    };
    if (reduced) { show(3); return; }
    show(0);
    [1, 2, 3].forEach((st, k) => anim.push(setTimeout(() => show(st), 520 * (k + 1))));
  } else if (s.screen === 'drive') {
    scr.innerHTML = driveScreen(s.driveTo);
    highlight(host, ctrls);
  } else {
    const p = presetAt(idx, list);
    scr.innerHTML = p ? infoScreen(p, { changed: s.set.map(x => x[0].replace('Front dial', 'Aperture').replace('Rear dial L', 'Shutter').replace('Control wheel', 'Shutter').replace(/ISO.*/, 'ISO')) })
      : s.kind === 'test' ? infoScreen(presetById('P1')) : blankScreen(s.mode === 'Movie' ? 'Movie · M' : 'Still · A');
    highlight(host, ctrls);
  }
}
function markActive(host, id) {
  host.querySelectorAll('.ring.pulse').forEach(r => r.classList.toggle('active', r.dataset.id === id));
}

function cardHTML(list, idx, opts) {
  const s = list[idx];
  const p = presetAt(idx, list);
  const total = list.length;
  const phases = opts.follow ? '' : `<div class="phases">${PHASES.map((ph, i) => {
    const steps = STEPS.filter(x => x.phase === ph.id);
    const done = steps.filter(x => state.done.has(x.id)).length;
    const cur = phaseOf(s) === i;
    return `<button class="ph${cur ? ' cur' : ''}" data-phase="${ph.id}"><span class="pn">${i + 1}</span><span class="pt">${ph.name}</span><span class="bar"><i style="width:${Math.round(done / steps.length * 100)}%"></i></span></button>`;
  }).join('')}</div>`;
  const kindLabel = { menu: 'Menu', hw: 'Buttons & dials', reg: 'Save preset', test: 'Test', info: '' }[s.kind] || '';
  const how = s.kind === 'menu' || s.kind === 'reg'
    ? `<p class="how"><span class="k">1</span> MENU <span class="k">2</span> wheel ▲▼ to move, ▶ to go right <span class="k">3</span> center to choose</p>`
    : s.kind === 'hw' && (s.ctrls || []).length ? `<p class="how">${s.ctrls.map((c, i) => `<span class="k">${i + 1}</span> ${esc(CONTROLS[c].name)}`).join(' ')}</p>` : '';
  const same = sameSubmenu(idx, list) ? `<div class="same">Same submenu as the last step — don't leave it.</div>` : '';
  const isDone = opts.follow ? false : state.done.has(s.id);
  return `${phases}
    <div class="meta"><span>${opts.follow ? `Step ${idx + 1} of ${total}` : `${esc(PHASES[phaseOf(s)].name)} · ${phaseIdx(s)} of ${STEPS.filter(x => x.phase === s.phase).length}`}</span>${p ? `<span class="pchip ${p.mode === 'Still' ? 'still' : 'movie'}">MR${p.mr} · ${esc(p.name)}</span>` : ''}<span class="kind">${kindLabel}</span></div>
    <h2>${esc(stepTitle(s))}${s.check ? ' <span class="tag">check</span>' : ''}</h2>
    ${crumbs(s)}
    ${same}
    <ul class="set">${s.set.map(([k, v]) => `<li><span>${esc(k)}</span><b>${esc(v)}</b></li>`).join('')}</ul>
    ${how}
    ${s.why ? `<p class="why">${esc(s.why)}</p>` : ''}
    <div class="nav">
      <button class="btn ghost" data-act="prev"${idx === 0 ? ' disabled' : ''}>← Back</button>
      ${opts.follow ? '' : `<button class="btn ghost small" data-act="list">All steps</button>`}
      <button class="btn primary" data-act="next">${idx === total - 1 ? (opts.follow ? 'Finish' : 'Done ✓') : isDone ? 'Next →' : 'Done, next →'}</button>
    </div>`;
}

function wireCard(host, list, idx, opts) {
  host.querySelector('[data-act="prev"]').onclick = () => opts.go(idx - 1);
  host.querySelector('[data-act="next"]').onclick = () => {
    if (!opts.follow) { state.done.add(list[idx].id); save(); }
    if (idx < list.length - 1) opts.go(idx + 1); else opts.finish && opts.finish();
  };
  const l = host.querySelector('[data-act="list"]');
  if (l) l.onclick = openStepList;
  host.querySelectorAll('.ph').forEach(b => b.onclick = () => opts.go(STEPS.findIndex(x => x.phase === b.dataset.phase)));
}

/* ---------- views ---------- */
function renderSetup() {
  renderPlayer($('#v-setup'), STEPS, state.step, {
    go: i => { state.step = Math.max(0, Math.min(STEPS.length - 1, i)); save(); renderSetup(); updateProgress(); },
    finish: () => { state.view = 'camera'; route(); },
  });
}

function openStepList() {
  const d = $('#steps');
  let html = '', lastHead = '';
  STEPS.forEach((s, i) => {
    const ph = PHASES[phaseOf(s)];
    const p = s.preset ? presetById(s.preset) : null;
    const head = ph.name + (p ? ` — MR${p.mr} ${p.name}` : s.phase === 'video' ? ' — Movie basics' : '');
    if (head !== lastHead) { html += `<h4>${esc(head)}</h4>`; lastHead = head; }
    html += `<button class="sl${i === state.step ? ' cur' : ''}${state.done.has(s.id) ? ' done' : ''}" data-i="${i}"><span class="ck">${state.done.has(s.id) ? '✓' : i + 1}</span>${esc(stepTitle(s))}<small>${s.kind === 'menu' ? esc(s.tab + ' › ' + s.group) : ''}</small></button>`;
  });
  d.querySelector('.dbody').innerHTML = html;
  d.hidden = false;
  d.querySelectorAll('.sl').forEach(b => b.onclick = () => { d.hidden = true; state.step = +b.dataset.i; save(); renderSetup(); });
  const cur = d.querySelector('.sl.cur'); if (cur) cur.scrollIntoView({ block: 'center' });
}

function renderMyCamera() {
  const host = $('#v-camera');
  const p = presetById(state.mr);
  const bank = m => PRESETS.filter(x => x.mode === m).map(x =>
    `<button class="mrb${x.id === state.mr ? ' on' : ''}${x.reserved ? ' rsv' : ''}" data-id="${x.id}"><span class="n">${x.mr}</span><span>${esc(x.name)}</span></button>`).join('');
  const base = presetById(p.mode === 'Still' ? 'P1' : 'V1');
  const rows = Object.entries(p.s).map(([k, v]) => `<tr${p.id !== base.id && base.s[k] !== v ? ' class="diff"' : ''}><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('');
  const recall = p.mr <= 2 ? `${p.mode} dial → mode dial <b>${p.mr}</b>` : `${p.mode} dial → mode dial <b>✱</b> → MENU → Shoot Mode → <b>MR${p.mr}</b>`;
  host.innerHTML = `<div class="stage">
    <div class="camcol">${cameraHTML({ top: true })}</div>
    <aside class="card">
      <div class="banks"><div class="bk"><span class="bl">▣ Still</span>${bank('Still')}</div><div class="bk"><span class="bl">▸ Movie</span>${bank('Movie')}</div></div>
      <h2>MR${p.mr} · ${esc(p.name)}</h2>
      <p class="use"><b>Use for</b> ${esc(p.use)}<br><b>Not for</b> ${esc(p.avoid)}</p>
      <p class="how">${recall}</p>
      ${p.reserved ? '' : `<table class="spec">${rows}</table>${p.id !== base.id ? `<p class="hint"><i class="dot"></i> differs from ${esc(base.name)}</p>` : ''}`}
    </aside></div>
    <div class="below">
      <section class="panel"><h3>Which preset?</h3><table class="pick-t">${PICKER.map(([sit, ph, vi]) =>
        `<tr><td>${esc(sit)}</td><td>${ph ? `<button class="lnk" data-id="${ph}">▣ ${presetById(ph).mr} ${esc(presetById(ph).name)}</button>` : ''}</td><td>${vi ? `<button class="lnk" data-id="${vi}">▸ ${presetById(vi).mr} ${esc(presetById(vi).name)}</button>` : ''}</td></tr>`).join('')}</table></section>
      <section class="panel"><h3>Set once (every preset)</h3><table class="pick-t">${UNIVERSAL.map(([k, v, w]) => `<tr><td>${esc(k)}</td><td><b>${esc(v)}</b></td><td class="m">${esc(w)}</td></tr>`).join('')}</table></section>
    </div>`;
  wireCamera(host, id => { state.view = 'buttons'; state.ctrl = id; route(); });
  setDials(host, p.mr <= 2 ? String(p.mr) : '✱', p.mode);
  setScreens(host, infoScreen(p));
  cropTop(host, ['MODE', 'REC', 'C2']);
  highlight(host, ['MODE'], { numbers: false, select: true });
  host.querySelector('.replay').hidden = true;
  $$('.mrb, .lnk', host).forEach(b => b.onclick = () => { state.mr = b.dataset.id; renderMyCamera(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
}

function renderButtons() {
  const host = $('#v-buttons');
  const ids = Object.keys(CONTROLS);
  const sel = state.ctrl && CONTROLS[state.ctrl] ? state.ctrl : 'C4';
  const c = CONTROLS[sel];
  if (state.pickedCtrl !== sel) { state.bview = POS[sel] && POS[sel].rear ? 'rear' : 'top'; state.pickedCtrl = sel; }
  const top = state.bview === 'top';
  host.innerHTML = `<div class="stage buttons">
    <div class="camcol"><div class="seg view-seg"><button data-v="rear" class="${top ? '' : 'on'}">Back</button><button data-v="top" class="${top ? 'on' : ''}">Top</button></div>
      ${cameraHTML({ top, rear: !top })}</div>
    <aside class="card">
      <div class="seg"><button data-m="Still" class="${state.bmode === 'Still' ? 'on' : ''}">▣ Still</button><button data-m="Movie" class="${state.bmode === 'Movie' ? 'on' : ''}">▸ Movie</button></div>
      <h2>${esc(c.name)}</h2>
      <p class="big">${esc(state.bmode === 'Still' ? c.still : c.movie)}</p>
      <p class="why">${esc(state.bmode === 'Still' ? 'In Movie: ' + c.movie : 'In Still: ' + c.still)}</p>
      <div class="clist">${ids.map(id => `<button class="cl${id === sel ? ' on' : ''}" data-c="${id}">${esc(CONTROLS[id].name)}</button>`).join('')}</div>
      <p class="hint">Tap any button on the camera, or pick one from the list.</p>
    </aside></div>`;
  wireCamera(host, id => { state.ctrl = id; renderButtons(); });
  setDials(host, state.bmode === 'Still' ? 'A' : 'M', state.bmode);
  setScreens(host, blankScreen(`<b>${esc(c.name)}</b><br><small>${esc(state.bmode)}</small>`));
  host.querySelector('.replay').hidden = true;
  cropTop(host, []);
  highlight(host, [sel], { numbers: false });
  labelAll(host);
  $$('.seg button[data-m]', host).forEach(b => b.onclick = () => { state.bmode = b.dataset.m; renderButtons(); });
  $$('.view-seg button', host).forEach(b => b.onclick = () => { state.bview = b.dataset.v; state.pickedCtrl = sel; renderButtons(); });
  $$('.cl', host).forEach(b => b.onclick = () => { state.ctrl = b.dataset.c; renderButtons(); });
}

/* ---------- Find + Follow a list ---------- */
function allEntries() {
  const out = [];
  ['Still', 'Movie'].forEach(mode => buildTree(mode).forEach(t => t.groups.forEach(([g, items]) => items.forEach(it => {
    if (t.name === 'Main') return;
    if (t.name === 'My Menu' && g === 'My Menu1') return;
    out.push({ type: 'menu', mode, tab: t.name, group: g, item: it, name: displayName(it) });
  }))));
  Object.entries(ALIASES).forEach(([k, [tab, group, item, mode]]) => out.push({ type: 'menu', mode, tab, group, item, name: k, alias: true }));
  Object.entries(CONTROLS).forEach(([id, c]) => out.push({ type: 'ctrl', id, name: c.name }));
  PRESETS.forEach(p => out.push({ type: 'preset', id: p.id, name: `MR${p.mr} ${p.name} (${p.mode})` }));
  return out;
}
const norm = s => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
function search(q) {
  const n = norm(q); if (!n) return [];
  const words = n.split(' ');
  const seen = new Set();
  return allEntries().map(e => {
    const name = norm(e.name);
    let score = name === n ? 100 : name.startsWith(n) ? 80 : words.every(w => name.includes(w)) ? 60 : 0;
    if (!score) return null;
    if (e.alias) score -= 5;
    return { ...e, score };
  }).filter(Boolean).sort((a, b) => b.score - a.score || a.name.length - b.name.length)
    .filter(e => { const k = e.type + (e.item || e.id) + (e.mode || ''); if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 14);
}

function renderFind() {
  const host = $('#v-find');
  if (state.follow) return renderFollow();
  host.innerHTML = `<div class="stage">
    <div class="camcol">${cameraHTML({ top: false })}</div>
    <aside class="card">
      <h2>Find a setting or button</h2>
      <input id="q" type="search" placeholder="Try: burst, shot mark, zebra, C4, LUT, copyright" autocomplete="off">
      <div id="res" class="res"></div>
      <details class="follow"${state.notes ? '' : ''}><summary>Follow a list</summary>
        <p class="why">Paste settings from a chat — one per line, like <code>Focus Area = Zone</code>. You'll get the same step-by-step view, sorted in menu order so you never go back and forth.</p>
        <textarea id="fl" rows="6" placeholder="Drive Mode = Cont. Shooting: Hi\nRecognition Target = Bird\nShutter Type = Electronic Shutter">${esc(state.notes)}</textarea>
        <div id="flmsg" class="hint"></div>
        <button class="btn primary" id="flgo">Start</button>
      </details>
    </aside></div>`;
  wireCamera(host, id => { state.view = 'buttons'; state.ctrl = id; route(); });
  setScreens(host, blankScreen('Search on the right →'));
  host.querySelector('.replay').hidden = true;
  const q = $('#q', host), res = $('#res', host);
  const show = e => {
    $$('.r', res).forEach(b => b.classList.toggle('on', b.dataset.k === e.k));
    if (e.type === 'menu') {
      setScreens(host, menuScreen({ mode: e.mode, tab: e.tab, group: e.group, item: e.item, stage: 2, noPicker: true }));
      highlight(host, ['MENU', 'WHEEL', 'CENTER']);
      const tree = buildTree(e.mode), gi = tree.find(t => t.name === e.tab).groups.findIndex(g => g[0] === e.group) + 1;
      $('#where', host)?.remove();
      res.insertAdjacentHTML('afterend', `<p id="where" class="how">${e.mode === 'Still' ? '▣ Still' : '▸ Movie'} · <b>MENU</b> → <b>${esc(e.tab)}</b> → <b>${e.tab === 'My Menu' ? '' : gi + ' '}${esc(e.group)}</b> → <b>${esc(displayName(e.item))}</b></p>`);
    } else if (e.type === 'ctrl') {
      setScreens(host, blankScreen(`<b>${esc(CONTROLS[e.id].name)}</b><br><small>${esc(CONTROLS[e.id].still)}</small>`));
      highlight(host, [e.id], { numbers: false });
      $('#where', host)?.remove();
    } else { state.mr = e.id; state.view = 'camera'; route(); }
  };
  q.oninput = () => {
    const r = search(q.value);
    res.innerHTML = r.map((e, i) => `<button class="r" data-k="${i}"><span class="rt-${e.type}">${e.type === 'menu' ? (e.mode === 'Still' ? '▣' : '▸') : e.type === 'ctrl' ? '◉' : 'MR'}</span>${esc(e.name)}<small>${e.type === 'menu' ? esc(e.tab + ' › ' + e.group) : e.type === 'ctrl' ? 'Button' : 'Preset'}</small></button>`).join('')
      || (q.value ? '<p class="hint">Nothing found. Try a shorter word.</p>' : '');
    $$('.r', res).forEach(b => b.onclick = () => show({ ...r[+b.dataset.k], k: b.dataset.k }));
  };
  $('#fl', host).oninput = e => { state.notes = e.target.value; save(); };
  $('#flgo', host).onclick = () => {
    const { steps, missing } = parseList($('#fl', host).value);
    if (!steps.length) { $('#flmsg', host).textContent = 'No lines matched a menu item. Use the names shown on the camera.'; return; }
    state.follow = { steps, idx: 0, missing };
    renderFollow();
  };
}

function parseList(text) {
  const entries = allEntries().filter(e => e.type === 'menu' || e.type === 'ctrl');
  const steps = [], missing = [];
  text.split(/\n+/).map(l => l.trim()).filter(Boolean).forEach(line => {
    const m = line.split(/\s*(?:=|:|→|->)\s*/);
    const name = m[0], value = m.slice(1).join(': ') || 'see note';
    const n = norm(name);
    const hit = entries.find(e => norm(e.name) === n) || entries.find(e => norm(e.name).startsWith(n)) || entries.find(e => n.length > 3 && norm(e.name).includes(n));
    if (!hit) { missing.push(line); return; }
    if (hit.type === 'ctrl') steps.push({ kind: 'hw', mode: 'Still', title: CONTROLS[hit.id].name, set: [[CONTROLS[hit.id].name, value]], ctrls: [hit.id], why: '' });
    else steps.push({ kind: 'menu', mode: hit.mode, tab: hit.tab, group: hit.group, item: hit.item, set: [[hit.alias ? name : displayName(hit.item), value]], why: '' });
  });
  // physical menu order: rail tab → group → item
  const tree = { Still: buildTree('Still'), Movie: buildTree('Movie') };
  const key = s => {
    if (s.kind !== 'menu') return [-1, 0, 0];
    const t = tree[s.mode], ti = t.findIndex(x => x.name === s.tab), g = t[ti].groups, gi = g.findIndex(x => x[0] === s.group);
    return [ti, gi, g[gi][1].indexOf(s.item)];
  };
  steps.sort((a, b) => { const x = key(a), y = key(b); return x[0] - y[0] || x[1] - y[1] || x[2] - y[2]; });
  // merge lines that land on the same item
  const merged = [];
  steps.forEach(s => {
    const last = merged[merged.length - 1];
    if (last && last.kind === 'menu' && s.kind === 'menu' && last.item === s.item && last.mode === s.mode) last.set.push(...s.set);
    else merged.push(s);
  });
  return { steps: merged, missing };
}

function renderFollow() {
  const host = $('#v-find');
  const f = state.follow;
  renderPlayer(host, f.steps, f.idx, {
    follow: true,
    go: i => { f.idx = Math.max(0, Math.min(f.steps.length - 1, i)); renderFollow(); },
    finish: () => { state.follow = null; renderFind(); },
  });
  const card = host.querySelector('.card');
  card.insertAdjacentHTML('afterbegin', `<div class="fbar"><span>Following your list</span><button class="btn ghost small" id="fexit">Exit</button></div>${f.missing.length ? `<p class="hint warn">Not found: ${f.missing.map(esc).join(' · ')}</p>` : ''}`);
  $('#fexit', host).onclick = () => { state.follow = null; renderFind(); };
}

/* ---------- routing ---------- */
function updateProgress() {
  const n = STEPS.filter(s => state.done.has(s.id)).length;
  $('#prog').innerHTML = `<i style="width:${Math.round(n / STEPS.length * 100)}%"></i><span>${n}/${STEPS.length}</span>`;
}
function route() {
  clearAnim();
  $$('nav.tabs button').forEach(b => b.classList.toggle('on', b.dataset.v === state.view));
  $$('.view').forEach(v => { v.hidden = v.id !== 'v-' + state.view; if (v.hidden) v.innerHTML = ''; });
  ({ setup: renderSetup, camera: renderMyCamera, buttons: renderButtons, find: renderFind })[state.view]();
  updateProgress();
}

document.addEventListener('DOMContentLoaded', () => {
  $$('nav.tabs button').forEach(b => b.onclick = () => { state.view = b.dataset.v; route(); });
  $('#zoom').onclick = e => { if (e.target.closest('.zclose') || e.target.id === 'zoom') $('#zoom').hidden = true; };
  $('#steps').onclick = e => { if (e.target.closest('.dclose') || e.target.id === 'steps') $('#steps').hidden = true; };
  let armed = null;
  $('#reset').onclick = e => {
    const b = e.currentTarget;
    if (!armed) { b.textContent = 'Tap again to clear'; armed = setTimeout(() => { armed = null; b.textContent = 'Reset'; }, 3000); return; }
    clearTimeout(armed); armed = null; b.textContent = 'Reset';
    state.done.clear(); state.step = 0; save(); route();
  };
  document.addEventListener('keydown', e => {
    if (e.target.matches('input, textarea')) return;
    if (e.key === 'Escape') { $('#zoom').hidden = true; $('#steps').hidden = true; }
    const player = state.view === 'setup' ? $('#v-setup') : state.view === 'find' && state.follow ? $('#v-find') : null;
    if (!player) return;
    if (e.key === 'ArrowRight') player.querySelector('[data-act="next"]')?.click();
    if (e.key === 'ArrowLeft') player.querySelector('[data-act="prev"]')?.click();
  });
  route();
});
