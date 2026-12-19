/* α7R VI Setup — virtual camera (SVG) and on-screen renderers.
   Simplified drawing based on the owner's rear and top photos. Not to scale. */

const NS = 'http://www.w3.org/2000/svg';
const esc = x => String(x).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- geometry from coords.json (2400-px image space) ---------- */
const VIEW = { rear: { w: COORDS.rear.width, h: COORDS.rear.height }, top: { w: COORDS.top.width, h: COORDS.top.height } };
const POS = {};
['rear', 'top'].forEach(v => Object.entries(COORDS[v].controls).forEach(([id, p]) => { (POS[id] = POS[id] || {})[v] = { ...p }; }));
POS.SCREEN = { rear: { ...COORDS.rear.screen } };
POS.SCREEN.rear.rect = true; POS.APRING.top.rect = true;
// the rear dials are seen edge-on from the back: keep their rings small
['REARL', 'REARR'].forEach(id => { POS[id].rear.r = 92; POS[id].rear.y += 4; });
const MODE_C = POS.MODE.top;

/* where each name label sits: below | above | left | right */
const LDIR = {
  rear: { EVF: 'right', JOY: 'right', FN: 'right', WHEEL: 'rightlow', W_UP: 'above', W_LEFT: 'left', W_RIGHT: 'right', PLAY: 'left', C4: 'right', SCREEN: 'above', REARL: 'above', REARR: 'above', SMQ: 'above' },
  top: { MODE: 'left', SMQ: 'above', C2: 'above', REC: 'right', LAMP: 'left', SHUTTER: 'left', FRONT: 'right', REARL: 'left', LENSBTN: 'right', ZOOM: 'right', APRING: 'right' },
};
function labelPos(id, view, p) {
  const d = (LDIR[view] || {})[id] || 'below';
  if (p.rect) {
    if (d === 'right') return [p.x + p.w + 34, p.y + p.h / 2 + 15, 'start'];
    return [p.x + p.w / 2, p.y - 30, 'middle'];
  }
  const r = p.r + 44;
  return d === 'above' ? [p.x, p.y - r - 16, 'middle'] : d === 'left' ? [p.x - r - 6, p.y + 15, 'end']
    : d === 'right' ? [p.x + r + 6, p.y + 15, 'start'] : d === 'rightlow' ? [p.x + r - 10, p.y + 78, 'start'] : [p.x, p.y + r + 44, 'middle'];
}

function hitAreas(view) {
  const order = ['WHEEL', ...Object.keys(POS).filter(k => k !== 'WHEEL')];
  return order.filter(id => POS[id] && POS[id][view] && CONTROLS[id]).map(id => {
    const p = POS[id][view];
    const shape = p.rect ? `<rect x="${p.x}" y="${p.y}" width="${p.w}" height="${p.h}" rx="18"/>` : `<circle cx="${p.x}" cy="${p.y}" r="${p.r}"/>`;
    return `<g class="ctrl" data-ctrl="${id}">${shape}</g>`;
  }).join('');
}

/* ---------- rear view ---------- */
function rearSVG() {
  const { w, h } = VIEW.rear;
  return `<svg class="cam rear" viewBox="0 0 ${w} ${h}" xmlns="${NS}" role="img" aria-label="Back of the camera">
  <image href="${IMG.rear}" x="0" y="0" width="${w}" height="${h}"/>
  ${hitAreas('rear')}
  <g class="hl"></g>
</svg>`;
}

/* ---------- top view (lens up, back of the camera down) ---------- */
const MODE_POS = ['AUTO', 'P', 'A', 'S', 'M', '1', '2', '✱'];   // clockwise on the dial, 45° apart
function topSVG() {
  const { w, h } = VIEW.top, m = MODE_C;
  return `<svg class="cam top" viewBox="0 0 ${w} ${h}" xmlns="${NS}" role="img" aria-label="Top of the camera">
  <image href="${IMG.top}" x="0" y="0" width="${w}" height="${h}"/>
  <g class="mode-rot" transform="rotate(-90 ${m.x} ${m.y})"><image href="${IMG.dial}" x="${m.x - 180}" y="${m.y - 180}" width="360" height="360"/></g>
  <g class="smq-pill"><rect x="1150" y="2232" width="250" height="64" rx="32"/><text x="1275" y="2276" text-anchor="middle">STILL</text></g>
  ${hitAreas('top')}
  <g class="hl"></g>
</svg>`;
}

/* Turn the mode dial image so `mode` sits at the index mark, and show the Still/Movie/S&Q position. */
function setDials(root, mode, smq) {
  const rot = root.querySelector('.mode-rot');
  if (rot) {
    const pos = mode === 'MR3+' ? '✱' : mode;
    const i = Math.max(0, MODE_POS.indexOf(pos));
    rot.setAttribute('transform', `rotate(${-i * 45} ${MODE_C.x} ${MODE_C.y})`);
  }
  root.querySelectorAll('.smq-pill text').forEach(t => t.textContent = (smq || 'Still').toUpperCase());
}

/* Crop the top view to the controls that matter, so it can be drawn larger. */
function cropTop(root, ids) {
  const svg = root.querySelector('svg.cam.top'); if (!svg) return;
  const { w: W, h: H } = VIEW.top;
  const pts = ids.map(id => POS[id] && POS[id].top).filter(Boolean);
  if (!pts.length) { svg.setAttribute('viewBox', `0 760 ${W} ${H - 760}`); return; }
  const box = p => p.rect ? [p.x, p.y, p.x + p.w, p.y + p.h] : [p.x - p.r, p.y - p.r, p.x + p.r, p.y + p.r];
  let x0 = Math.min(...pts.map(p => box(p)[0])) - 320, x1 = Math.max(...pts.map(p => box(p)[2])) + 320;
  let y0 = Math.min(...pts.map(p => box(p)[1])) - 170, y1 = Math.max(...pts.map(p => box(p)[3])) + 170;
  let w = Math.max(1150, x1 - x0), h = Math.max(640, y1 - y0);
  if (w / h < 1.75) w = h * 1.75; else h = w / 1.75;
  if (w > W) { w = W; h = Math.max(h, w / 1.75); }
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  x0 = Math.max(0, Math.min(W - w, cx - w / 2)); y0 = Math.max(0, Math.min(H - h, cy - h / 2));
  svg.setAttribute('viewBox', `${x0.toFixed(0)} ${y0.toFixed(0)} ${w.toFixed(0)} ${h.toFixed(0)}`);
}

/* Pulsing rings, numbered badges and name labels on the controls to use. */
function ringHTML(id, p, view, n, opts) {
  const pad = 26;
  const shape = (cls) => p.rect
    ? `<rect class="${cls}" data-id="${id}" x="${p.x - pad / 2}" y="${p.y - pad / 2}" width="${p.w + pad}" height="${p.h + pad}" rx="30"/>`
    : `<circle class="${cls}" data-id="${id}" cx="${p.x}" cy="${p.y}" r="${p.r + pad}"/>`;
  const bx = p.rect ? p.x + p.w + 6 : p.x + (p.r + pad) * 0.74, by = p.rect ? p.y - 6 : p.y - (p.r + pad) * 0.74;
  const badge = opts.numbers === false ? '' :
    `<g class="badge"><circle cx="${bx}" cy="${by}" r="34"/><text x="${bx}" y="${by + 13}" text-anchor="middle">${n + 1}</text></g>`;
  const [lx, ly, la] = labelPos(id, view, p);
  const label = opts.labels === false ? '' : `<text class="clbl" x="${lx}" y="${ly}" text-anchor="${la}">${esc(CONTROLS[id].short || CONTROLS[id].name)}</text>`;
  return shape('ring') + shape('ring pulse') + badge + label;
}
function highlight(root, ids, opts = {}) {
  root.querySelectorAll('.ctrl').forEach(g => g.classList.remove('hot', 'sel'));
  root.querySelectorAll('.hl').forEach(h => h.innerHTML = '');
  ids.forEach((id, n) => {
    if (!POS[id] || !CONTROLS[id]) return;
    root.querySelectorAll(`.ctrl[data-ctrl="${id}"]`).forEach(g => g.classList.add(opts.select ? 'sel' : 'hot'));
    ['rear', 'top'].forEach(view => {
      const p = POS[id][view], svg = root.querySelector(`svg.cam.${view}`);
      if (p && svg) svg.querySelector('.hl').insertAdjacentHTML('beforeend', ringHTML(id, p, view, n, opts));
    });
  });
}
function labelAll(root) {
  Object.keys(CONTROLS).forEach(id => {
    if (id.startsWith('W_') || ['CENTER', 'C1', 'C2', 'C3', 'C4', 'MENU', 'AFON', 'AEL', 'FN'].includes(id) || !POS[id]) return;
    ['rear', 'top'].forEach(view => {
      const p = POS[id][view], svg = root.querySelector(`svg.cam.${view}`);
      if (!p || !svg) return;
      const [lx, ly, la] = labelPos(id, view, p);
      svg.querySelector('.hl').insertAdjacentHTML('afterbegin', `<text class="clbl soft" x="${lx}" y="${ly}" text-anchor="${la}">${esc(CONTROLS[id].short || CONTROLS[id].name)}</text>`);
    });
  });
}

/* ---------- screen renderers (HTML inside the screen overlay) ---------- */
const ICONS = {
  star: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.9 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
  home: '<path d="M4 11l8-7 8 7v9h-5v-5H9v5H4z"/>',
  cam: '<path d="M4 8h3l2-2h6l2 2h3v11H4z"/><circle cx="12" cy="13" r="3.4" fill="currentColor" stroke="none" opacity=".0"/><circle cx="12" cy="13" r="3.4"/>',
  exp: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M7 9h5M9.5 6.5v5M13 16h5"/>',
  af: '<text x="12" y="16" font-size="9.5" text-anchor="middle" fill="currentColor" stroke="none" font-weight="700">AF</text>',
  play: '<rect x="4" y="6" width="16" height="12" rx="2"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>',
  globe: '<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c3 3 3 13 0 16M12 4c-3 3-3 13 0 16"/>',
  tool: '<rect x="4" y="9" width="16" height="10" rx="2"/><path d="M9 9V6h6v3M4 13h16"/>',
};
const icon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round">${ICONS[k]}</svg>`;

const PER_PAGE = 7;
function pageInfo(tree, ti, gi, ii) {
  let total = 0, cur = 1;
  tree.forEach((t, a) => t.groups.forEach((g, b) => {
    const pages = Math.max(1, Math.ceil(g[1].length / PER_PAGE));
    if (a === ti && b === gi) cur = total + 1 + Math.floor(Math.max(0, ii) / PER_PAGE);
    total += pages;
  }));
  return `${cur}/${total}`;
}
function windowed(list, idx, size) {
  if (list.length <= size) return { start: 0, items: list };
  let start = Math.max(0, Math.min(list.length - size, idx - Math.floor(size / 2)));
  return { start, items: list.slice(start, start + size) };
}

/* loc = {mode, tab, group, item, set, stage(0-3), noPicker, options} */
function menuScreen(loc) {
  const tree = buildTree(loc.mode);
  const ti = Math.max(0, tree.findIndex(t => t.name === loc.tab));
  const tab = tree[ti];
  const gi = Math.max(0, tab.groups.findIndex(g => g[0] === loc.group));
  const group = tab.groups[gi];
  const ii = group ? group[1].indexOf(loc.item) : -1;
  const st = loc.stage ?? 3;
  const meta = TAB_META[tab.name];

  const rail = tree.map((t, a) => {
    const m = TAB_META[t.name];
    return `<div class="rt${a === ti ? ' on' : ''}" style="--tc:${m.color}">${icon(m.icon)}</div>`;
  }).join('');

  const gw = windowed(tab.groups, gi, PER_PAGE);
  const groups = gw.items.map((g, k) => {
    const n = gw.start + k;
    return `<div class="mg${n === gi && st >= 1 ? ' on' : ''}${n === gi && st >= 2 ? ' open' : ''}"><span class="num">${tab.name === 'My Menu' || tab.name === 'Main' ? '' : n + 1}</span>${esc(g[0])}</div>`;
  }).join('');

  const items = group ? group[1] : [];
  const iw = windowed(items, Math.max(0, ii), PER_PAGE);
  const itemRows = iw.items.map((it, k) => {
    const n = iw.start + k;
    return `<div class="mi${n === ii && st >= 2 ? ' on' : ''}">${esc(displayName(it))}</div>`;
  }).join('');

  let picker = '';
  if (st >= 3 && !loc.noPicker && loc.set && loc.set.length) picker = pickerHTML(loc);

  return `<div class="scr menu" style="--tc:${meta.color}">
    <div class="mh"><span>${esc(tab.name === 'Main' ? 'Main' : tab.name)}</span><span class="pg">${pageInfo(tree, ti, gi, ii)}</span></div>
    <div class="mb"><div class="rail">${rail}</div><div class="groups">${groups}</div><div class="items">${itemRows}</div></div>
    <div class="mf"><span>◉ Select</span><span><b>MENU</b> Close</span></div>
    ${picker}
  </div>`;
}

function pickerHTML(loc) {
  const title = displayName(loc.item);
  if (loc.set.length === 1) {
    const [label, value] = loc.set[0];
    const opts = loc.options || OPTIONS[label] || OPTIONS[displayName(loc.item)];
    if (opts && opts.some(o => valueMatch(o, value))) {
      const idx = opts.findIndex(o => valueMatch(o, value));
      const w = windowed(opts, idx, 6);
      return `<div class="pick"><div class="ph">${esc(label)}</div>${w.items.map(o =>
        `<div class="po${valueMatch(o, value) ? ' on' : ''}"><span>${esc(o)}</span>${valueMatch(o, value) ? '<i>✓</i>' : ''}</div>`).join('')}</div>`;
    }
  }
  return `<div class="pick"><div class="ph">${esc(title)}</div>${loc.set.slice(0, 8).map(([k, v]) =>
    `<div class="pr"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>`;
}
function valueMatch(opt, value) {
  const a = opt.toLowerCase().replace(/[^a-z0-9/:]/g, ''), b = value.toLowerCase().replace(/[^a-z0-9/:]/g, '');
  return a === b || (b.startsWith(a) && a.length > 3) || (a.length > 4 && b.includes(a));
}

/* Shooting-info display, like the camera's live view. */
function infoScreen(p, opts = {}) {
  const s = p.s || {};
  const still = p.mode === 'Still';
  const cue = k => opts.changed && opts.changed.includes(k) ? ' chg' : '';
  if (p.reserved) return `<div class="scr info"><div class="empty">MR${p.mr} · reserved for astro<br><small>Not set up yet</small></div></div>`;
  const left = still
    ? `<div class="mode"><span class="mr">MR${p.mr}</span><b>${esc(s.Mode || 'A')}</b></div>`
    : `<div class="mode"><span class="mr">MR${p.mr}</span><b>M</b><small>Flexible</small></div>`;
  const top = still
    ? `<span>▣1</span><span class="${cue('File')}">${esc((s.File || '').replace('RAW & HEIF', 'RAW+H').replace('HEIF', 'H'))} ${esc(s['HEIF quality'] === 'Extra fine' ? 'X.FINE' : (s['HEIF quality'] || '').replace('—', '').toUpperCase())}</span><span>66M</span><span>${/^MF/.test(s['Focus area'] || '') ? 'MF' : 'AF-C'}</span>`
    : `<span>STBY</span><span class="${cue('Format')}">${esc(s.Format || '')}</span><span class="${cue('Frame rate')}">${esc(s['Frame rate'] || '')}</span><span class="${cue('Bitrate')}">${esc((s.Bitrate || '').replace(' 4:2:2 10bit', ''))}</span>`;
  const right = still
    ? [s.Drive, s['Shutter type'] === 'Electronic' ? 'ELEC' : 'MECH', s.Look, s.Subject && s.Subject !== 'Off' ? s.Subject : '', s.SteadyShot === 'Off' ? 'IBIS OFF' : ''].filter(Boolean)
    : [s.Profile && s.Profile.startsWith('PP11') ? 'S-Cinetone' : 'S-Log3', s.Zebra && s.Zebra.startsWith('On') ? 'ZEBRA' : '', s['Dual Gain'] === 'On' ? 'DUAL GAIN' : '', s.Proxy && s.Proxy.startsWith('On') ? 'PROXY' : '', s.Subject].filter(Boolean);
  return `<div class="scr info">
    <div class="it">${top}<span class="bat">▮▮▮</span></div>
    <div class="im">${left}<div class="iright">${right.map(r => `<span>${esc(r)}</span>`).join('')}</div>
      <div class="frame"><i></i><i></i><i></i><i></i></div></div>
    <div class="ib"><span class="${cue('Shutter')}">${esc((s.Shutter || '').replace(/ \(.*\)/, ''))}</span><span class="${cue('Aperture')}">${esc((s.Aperture || '').replace('f/', 'F'))}</span><span>±0.0</span><span class="${cue('ISO')}">ISO ${esc((s.ISO || '').replace('Auto 100–12800', 'AUTO').replace('Auto', 'AUTO'))}</span></div>
  </div>`;
}

function regScreen(step, registered) {
  const p = presetById(step.preset);
  const bank = PRESETS.filter(x => x.mode === p.mode);
  const rows = Array.from({ length: 10 }, (_, i) => {
    const n = i + 1;
    const here = bank.find(x => x.mr === n);
    const isT = n === p.mr;
    const name = isT ? p.name : here && registered.has(here.id) ? here.name : '—';
    return `<div class="rs${isT ? ' on' : ''}"><span>MR${n}</span><span>${esc(name)}</span></div>`;
  });
  return `<div class="scr reg"><div class="mh"><span>Camera Set. Memory · ${p.mode}</span><span class="pg">Title: ${esc(p.name)}</span></div>
    <div class="rgrid">${rows.join('')}</div><div class="mf"><span>◉ Register</span><span><b>MENU</b> Back</span></div></div>`;
}

function driveScreen(target) {
  const opts = ['Single Shooting', 'Cont. Shooting: Hi+', 'Cont. Shooting: Hi', 'Cont. Shooting: Mid', 'Cont. Shooting: Lo', 'Self-timer(Single): 2 Sec', 'Cont. Bracket', 'Focus Bracket'];
  return `<div class="scr reg"><div class="mh"><span>Drive Mode</span><span class="pg">◀ on the wheel</span></div>
    <div class="dlist">${opts.map(o => `<div class="po${o === target ? ' on' : ''}"><span>${esc(o)}</span>${o === target ? '<i>✓</i>' : ''}</div>`).join('')}</div></div>`;
}

function blankScreen(text) {
  return `<div class="scr info"><div class="empty">${text}</div></div>`;
}
