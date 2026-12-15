/* α7R VI Setup — virtual camera (SVG) and on-screen renderers.
   Simplified drawing based on the owner's rear and top photos. Not to scale. */

const NS = 'http://www.w3.org/2000/svg';
const esc = x => String(x).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- shared defs ---------- */
function defs(id) {
  return `<defs>
    <linearGradient id="${id}body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2c3036"/><stop offset="1" stop-color="#1c1f23"/></linearGradient>
    <linearGradient id="${id}btn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2a2e34"/><stop offset="1" stop-color="#15171a"/></linearGradient>
    <radialGradient id="${id}glass" cx=".35" cy=".3" r=".9">
      <stop offset="0" stop-color="#2c3a48"/><stop offset=".6" stop-color="#0b0f14"/><stop offset="1" stop-color="#050608"/></radialGradient>
    <pattern id="${id}knurl" width="6" height="6" patternUnits="userSpaceOnUse">
      <rect width="6" height="6" fill="#1b1d21"/><rect width="3" height="6" fill="#2b2f35"/></pattern>
    <pattern id="${id}leather" width="9" height="9" patternUnits="userSpaceOnUse">
      <rect width="9" height="9" fill="#1d2024"/><circle cx="2.5" cy="2.5" r="1.4" fill="#262a2f"/><circle cx="7" cy="6.5" r="1.2" fill="#24272c"/></pattern>
    <pattern id="${id}dots" width="7" height="7" patternUnits="userSpaceOnUse">
      <rect width="7" height="7" fill="#22252a"/><circle cx="3.5" cy="3.5" r="1.6" fill="#33373e"/></pattern>
  </defs>`;
}

const btn = (ctrl, cx, cy, r, label, extra = '') =>
  `<g class="ctrl" data-ctrl="${ctrl}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#rbtn)" stroke="#3b4048" stroke-width="2"/>${
    label ? `<text x="${cx}" y="${cy + r * 0.28}" class="lbl" font-size="${Math.max(12, r * 0.62)}" text-anchor="middle">${label}</text>` : ''}${extra}</g>`;

/* ---------- rear view: viewBox 0 0 1200 700 ---------- */
function rearSVG() {
  return `<svg class="cam rear" viewBox="0 0 1200 700" xmlns="${NS}" role="img" aria-label="Back of the camera">
  ${defs('r')}
  <!-- dials peeking over the top edge -->
  <g class="ctrl" data-ctrl="SMQ"><rect x="738" y="118" width="86" height="36" rx="8" fill="#1a1c20" stroke="#353a41"/>
    <text x="781" y="142" class="lbl dim" font-size="15" text-anchor="middle">▣ ▸ S&amp;Q</text></g>
  <g class="ctrl" data-ctrl="REARL"><rect x="840" y="112" width="128" height="40" rx="14" fill="url(#rknurl)" stroke="#3a3f46"/></g>
  <g class="ctrl" data-ctrl="REARR"><rect x="990" y="104" width="126" height="48" rx="16" fill="url(#rknurl)" stroke="#3a3f46"/></g>

  <!-- body -->
  <path d="M74 150 H300 Q306 52 360 46 H660 Q716 52 722 150 H1126 Q1160 150 1160 184 V636 Q1160 670 1126 670 H74 Q40 670 40 636 V184 Q40 150 74 150 Z"
        fill="url(#rbody)" stroke="#3a3f46" stroke-width="2"/>
  <path d="M1010 230 H1120 Q1146 230 1146 256 V600 Q1146 640 1110 646 H1030 Q1008 640 1006 610 Z" fill="url(#rleather)" opacity=".95"/>
  <text x="70" y="186" class="lbl dim" font-size="15">⊶</text>

  <!-- top-left buttons -->
  ${btn('C3', 126, 214, 22, 'C3')}
  <g class="ctrl" data-ctrl="MENU"><rect x="180" y="194" width="104" height="40" rx="20" fill="url(#rbtn)" stroke="#3b4048" stroke-width="2"/>
    <text x="232" y="220" class="lbl" font-size="17" text-anchor="middle">MENU</text></g>

  <!-- viewfinder -->
  <g class="ctrl" data-ctrl="EVF">
    <rect x="318" y="26" width="384" height="232" rx="44" fill="#141619" stroke="#30343a" stroke-width="3"/>
    <rect x="360" y="62" width="300" height="160" rx="26" fill="#0d0f12" stroke="#2a2e34" stroke-width="2"/>
    <rect x="398" y="88" width="224" height="112" rx="10" fill="url(#rglass)"/>
    <rect x="470" y="232" width="80" height="20" rx="6" fill="#202328"/>
  </g>

  <!-- right of EVF -->
  ${btn('C1', 742, 214, 22, 'C1')}
  ${btn('AFON', 868, 214, 34, 'AF-ON')}
  <text x="906" y="184" class="lbl dim" font-size="16">⊕</text>
  ${btn('AEL', 1066, 214, 28, 'AEL')}

  <!-- screen (closed, facing out) -->
  <rect x="58" y="296" width="30" height="336" rx="8" fill="#17191c" stroke="#2c3036"/>
  <g class="ctrl" data-ctrl="SCREEN">
    <rect x="92" y="278" width="620" height="374" rx="16" fill="#101214" stroke="#30343a" stroke-width="3"/>
    <rect x="112" y="296" width="580" height="336" rx="4" fill="#05070a"/>
  </g>

  <!-- thumb controls -->
  <g class="ctrl" data-ctrl="JOY"><circle cx="878" cy="342" r="38" fill="#16181b" stroke="#3b4048" stroke-width="2"/>
    <circle cx="878" cy="342" r="29" fill="url(#rdots)"/></g>
  ${btn('FN', 868, 420, 26, 'Fn')}
  <text x="900" y="452" class="lbl dim" font-size="15" text-anchor="middle">DISP</text>
  <g class="ctrl" data-ctrl="WHEEL">
    <circle cx="922" cy="522" r="86" fill="#15171a" stroke="#3b4048" stroke-width="2"/>
    <circle cx="922" cy="522" r="74" fill="url(#rknurl)" opacity=".9"/>
    <circle cx="922" cy="522" r="58" fill="#1b1e22"/>
  </g>
  <g class="ctrl" data-ctrl="W_UP"><path d="M890 470 A60 60 0 0 1 954 470 L940 486 A40 40 0 0 0 904 486 Z" fill="transparent"/></g>
  <g class="ctrl" data-ctrl="W_RIGHT"><path d="M974 490 A60 60 0 0 1 974 554 L958 540 A40 40 0 0 0 958 504 Z" fill="transparent"/></g>
  <g class="ctrl" data-ctrl="W_DOWN"><path d="M954 574 A60 60 0 0 1 890 574 L904 558 A40 40 0 0 0 940 558 Z" fill="transparent"/></g>
  <g class="ctrl" data-ctrl="W_LEFT"><path d="M870 554 A60 60 0 0 1 870 490 L886 504 A40 40 0 0 0 886 540 Z" fill="transparent"/></g>
  <text x="1022" y="528" class="lbl dim" font-size="14">ISO</text>
  <text x="806" y="528" class="lbl dim" font-size="16" text-anchor="end">⧉</text>
  <g class="ctrl" data-ctrl="CENTER"><circle cx="922" cy="522" r="30" fill="url(#rbtn)" stroke="#40454d" stroke-width="2"/></g>
  ${btn('PLAY', 846, 630, 22, '', `<path d="M840 620 L856 630 L840 640 Z" fill="#c9ced6"/>`)}
  ${btn('C4', 950, 630, 22, '', `<path d="M942 622 h16 M945 622 v18 h10 v-18 M948 618 h4" stroke="#c9ced6" stroke-width="2" fill="none"/>`)}
  <text x="978" y="650" class="lbl dim" font-size="14">C4</text>
  <text x="600" y="686" class="lbl dim" font-size="13" text-anchor="middle">α7R VI · back (screen closed)</text>
  <g class="hl"></g>
</svg>`;
}

/* ---------- top view: viewBox 0 0 1200 560 (lens at the top, back of camera at the bottom) ---------- */
const MODE_POS = ['AUTO', 'P', 'A', 'S', 'M', '1', '2', '✱'];
function topSVG() {
  const dialLabels = MODE_POS.map((l, i) => {
    const a = (i * 45) * Math.PI / 180;
    const x = Math.sin(a) * 46, y = Math.cos(a) * 46;
    return `<text x="${x.toFixed(1)}" y="${(y + 6).toFixed(1)}" transform="rotate(${-i * 45} ${x.toFixed(1)} ${y.toFixed(1)})" class="lbl dial-lbl" data-pos="${l}" font-size="${l === 'AUTO' ? 11 : 17}" text-anchor="middle">${l}</text>`;
  }).join('');
  return `<svg class="cam top" viewBox="0 0 1200 560" xmlns="${NS}" role="img" aria-label="Top of the camera">
  ${defs('t')}
  <!-- lens -->
  <rect x="330" y="4" width="400" height="60" rx="10" fill="#17191c" stroke="#30343a"/>
  <g class="ctrl" data-ctrl="LENSBTN"><circle cx="530" cy="34" r="20" fill="url(#tbtn)" stroke="#40454d" stroke-width="2"/></g>
  <g class="ctrl" data-ctrl="ZOOM"><rect x="322" y="64" width="416" height="64" rx="6" fill="url(#tknurl)" stroke="#30343a"/></g>
  <rect x="330" y="128" width="400" height="44" fill="#1b1e22" stroke="#2c3036"/>
  <text x="400" y="158" class="lbl dim" font-size="16">70</text><text x="470" y="158" class="lbl dim" font-size="16">50</text>
  <text x="540" y="158" class="lbl dim" font-size="16">35</text><text x="610" y="158" class="lbl dim" font-size="16">24</text>
  <g class="ctrl" data-ctrl="APRING"><rect x="326" y="172" width="408" height="48" rx="4" fill="url(#tknurl)" stroke="#30343a"/>
    <rect x="360" y="182" width="340" height="28" rx="4" fill="#1b1e22"/>
    <text x="380" y="203" class="lbl" font-size="15" fill="#e06a6a">A</text>
    <text x="420" y="203" class="lbl dim" font-size="14">22  16  11  8  5.6  4  2.8</text></g>
  <rect x="340" y="220" width="380" height="34" fill="#16181b"/>
  <text x="530" y="243" class="lbl" font-size="15" text-anchor="middle">FE 2.8/24-70 GM II</text>

  <!-- body -->
  <path d="M60 254 H980 Q992 196 1040 190 H1126 Q1160 194 1160 230 V500 Q1160 528 1130 528 H690 V548 H350 V528 H74 Q60 528 60 512 Z"
        fill="url(#tbody)" stroke="#3a3f46" stroke-width="2"/>
  <rect x="60" y="514" width="640" height="14" fill="#141619"/>
  <text x="120" y="300" class="lbl dim" font-size="14">screen hinge ↓</text>
  <rect x="456" y="300" width="148" height="128" rx="8" fill="#1a1c20" stroke="#3a3f46"/>
  <rect x="476" y="316" width="108" height="96" rx="4" fill="#24272c"/>
  <text x="530" y="470" class="lbl dim" font-size="14" text-anchor="middle">viewfinder ↓</text>
  <text x="250" y="420" class="lbl" font-size="24" opacity=".55">SONY</text>

  <!-- Still / Movie / S&Q ring -->
  <g class="ctrl" data-ctrl="SMQ">
    <path d="M736 420 A78 78 0 0 0 864 420" stroke="#3a3f46" stroke-width="18" fill="none"/>
    <text class="lbl smq-lbl" data-smq="Still" x="746" y="466" font-size="14">STILL</text>
    <text class="lbl smq-lbl" data-smq="Movie" x="800" y="476" font-size="14" text-anchor="middle">MOVIE</text>
    <text class="lbl smq-lbl" data-smq="S&amp;Q" x="852" y="466" font-size="14" text-anchor="end">S&amp;Q</text>
  </g>
  <!-- mode dial -->
  <g class="ctrl" data-ctrl="MODE">
    <circle cx="800" cy="360" r="66" fill="url(#tknurl)" stroke="#3a3f46" stroke-width="2"/>
    <circle cx="800" cy="360" r="58" fill="#1c1f23"/>
    <g class="mode-rot" transform="translate(800 360)">${dialLabels}</g>
    <circle cx="800" cy="360" r="20" fill="url(#tbtn)" stroke="#40454d"/>
    <path d="M800 428 v12" stroke="#e8ebf0" stroke-width="3"/>
  </g>
  ${tbtn('C2', 915, 310, 24, 'C2')}
  <g class="ctrl" data-ctrl="REC"><circle cx="1012" cy="300" r="28" fill="url(#tbtn)" stroke="#40454d" stroke-width="2"/>
    <circle cx="1012" cy="300" r="13" fill="none" stroke="#e05555" stroke-width="4"/></g>
  <g class="ctrl" data-ctrl="LAMP"><circle cx="965" cy="392" r="18" fill="url(#tbtn)" stroke="#40454d" stroke-width="2"/>
    <text x="965" y="398" class="lbl" font-size="15" text-anchor="middle">☼</text></g>
  <g class="ctrl" data-ctrl="FRONT"><rect x="1020" y="178" width="120" height="22" rx="8" fill="url(#tknurl)" stroke="#3a3f46"/></g>
  <g class="ctrl" data-ctrl="SHUTTER"><circle cx="1072" cy="244" r="44" fill="#16181b" stroke="#3a3f46" stroke-width="2"/>
    <circle cx="1072" cy="244" r="28" fill="url(#tbtn)" stroke="#4a4f57" stroke-width="2"/>
    <text x="1124" y="232" class="lbl dim" font-size="13">OFF</text><text x="1124" y="264" class="lbl dim" font-size="13">ON</text></g>
  <g class="ctrl" data-ctrl="REARL"><circle cx="905" cy="470" r="40" fill="url(#tknurl)" stroke="#3a3f46" stroke-width="2"/></g>
  <g class="ctrl" data-ctrl="REARR"><circle cx="1060" cy="460" r="50" fill="url(#tknurl)" stroke="#3a3f46" stroke-width="2"/>
    <circle cx="1060" cy="460" r="22" fill="url(#tbtn)" stroke="#40454d"/></g>
  <text x="1150" y="548" class="lbl dim" font-size="13" text-anchor="end">top · lens up, back down</text>
  <g class="hl"></g>
</svg>`;
}
function tbtn(ctrl, cx, cy, r, label) {
  return `<g class="ctrl" data-ctrl="${ctrl}"><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#tbtn)" stroke="#40454d" stroke-width="2"/>
    <text x="${cx}" y="${cy + 6}" class="lbl" font-size="16" text-anchor="middle">${label}</text></g>`;
}

/* Rotate the mode dial so `pos` sits at the index mark (bottom), and light up the Still/Movie label. */
function setDials(root, mode, smq) {
  const rot = root.querySelector('.mode-rot');
  if (rot) {
    const pos = mode === 'MR3+' ? '✱' : mode;
    const i = Math.max(0, MODE_POS.indexOf(pos));
    rot.setAttribute('transform', `translate(800 360) rotate(${i * 45})`);
    rot.querySelectorAll('.dial-lbl').forEach(t => t.classList.toggle('on', t.dataset.pos === pos));
  }
  root.querySelectorAll('.smq-lbl').forEach(t => t.classList.toggle('on', t.dataset.smq === smq));
}

/* Crop the top view to the controls that matter, so it can be drawn larger. */
function cropTop(root, ids) {
  const svg = root.querySelector('svg.cam.top'); if (!svg) return;
  const pts = ids.map(id => CONTROLS[id]).filter(c => c && c.view === 'top');
  if (!pts.length) { svg.setAttribute('viewBox', '0 0 1200 560'); return; }
  let x0 = Math.min(...pts.map(c => c.x - (c.r || 40))) - 70, x1 = Math.max(...pts.map(c => c.x + (c.r || 40))) + 70;
  let y0 = Math.min(...pts.map(c => c.y - (c.r || 40))) - 60, y1 = Math.max(...pts.map(c => c.y + (c.r || 40))) + 70;
  let w = Math.max(520, x1 - x0), h = Math.max(300, y1 - y0);
  if (w / h < 1.75) w = h * 1.75; else h = w / 1.75;
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  x0 = Math.max(0, Math.min(1200 - w, cx - w / 2)); y0 = Math.max(0, Math.min(560 - h, cy - h / 2));
  if (h > 560) { h = 560; y0 = 0; }
  svg.setAttribute('viewBox', `${x0.toFixed(0)} ${y0.toFixed(0)} ${w.toFixed(0)} ${h.toFixed(0)}`);
}

/* Pulsing rings + numbered badges on the controls to use. */
function highlight(root, ids, opts = {}) {
  root.querySelectorAll('.ctrl').forEach(g => g.classList.remove('hot', 'sel'));
  root.querySelectorAll('.hl').forEach(h => h.innerHTML = '');
  ids.forEach((id, n) => {
    const c = CONTROLS[id];
    if (!c) return;
    root.querySelectorAll(`.ctrl[data-ctrl="${id}"]`).forEach(g => g.classList.add(opts.select ? 'sel' : 'hot'));
    const svg = root.querySelector(`svg.cam.${c.view}`);
    if (!svg) return;
    const r = (c.r || (id === 'AFON' ? 36 : 28)) + 12;
    const badge = opts.numbers === false ? '' :
      `<g class="badge"><circle cx="${c.x + r * 0.78}" cy="${c.y - r * 0.78}" r="17"/><text x="${c.x + r * 0.78}" y="${c.y - r * 0.78 + 6}" text-anchor="middle">${n + 1}</text></g>`;
    const [lx, ly, la] = c.lbl || [c.x, c.y + r + 24, 'middle'];
    const label = opts.labels === false ? '' : `<text class="clbl" x="${lx}" y="${ly}" text-anchor="${la}">${esc(c.short || c.name)}</text>`;
    svg.querySelector('.hl').insertAdjacentHTML('beforeend',
      `<circle class="ring" cx="${c.x}" cy="${c.y}" r="${r}"/><circle class="ring pulse" cx="${c.x}" cy="${c.y}" r="${r}"/>${badge}${label}`);
  });
}

function labelAll(root) {
  Object.entries(CONTROLS).forEach(([id, c]) => {
    const svg = root.querySelector(`svg.cam.${c.view}`); if (!svg || id.startsWith('W_') || ['CENTER', 'C1', 'C2', 'C3', 'MENU', 'AFON', 'AEL', 'FN'].includes(id)) return;
    const r = (c.r || 28) + 12;
    const [lx, ly, la] = c.lbl || [c.x, c.y + r + 24, 'middle'];
    svg.querySelector('.hl').insertAdjacentHTML('afterbegin', `<text class="clbl soft" x="${lx}" y="${ly}" text-anchor="${la}">${esc(c.short || c.name)}</text>`);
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
    ? `<span>▣1</span><span class="${cue('File')}">${esc((s.File || '').replace('RAW & HEIF', 'RAW+H').replace('HEIF', 'H'))} ${esc(s['HEIF quality'] === 'Extra fine' ? 'X.FINE' : (s['HEIF quality'] || '').toUpperCase())}</span><span>66M</span><span>AF-C</span>`
    : `<span>STBY</span><span class="${cue('Format')}">${esc(s.Format || '')}</span><span class="${cue('Frame rate')}">${esc(s['Frame rate'] || '')}</span><span class="${cue('Bitrate')}">${esc((s.Bitrate || '').replace(' 4:2:2 10bit', ''))}</span>`;
  const right = still
    ? [s.Drive, s['Shutter type'] === 'Electronic' ? 'ELEC' : 'MECH', s.Look, s.Subject, s.SteadyShot === 'Off' ? 'IBIS OFF' : ''].filter(Boolean)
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
  const opts = ['Single Shooting', 'Cont. Shooting: Hi+', 'Cont. Shooting: Hi', 'Cont. Shooting: Mid', 'Cont. Shooting: Lo', 'Self-timer(Single): 2 Sec', 'Cont. Bracket'];
  return `<div class="scr reg"><div class="mh"><span>Drive Mode</span><span class="pg">◀ on the wheel</span></div>
    <div class="dlist">${opts.map(o => `<div class="po${o === target ? ' on' : ''}"><span>${esc(o)}</span>${o === target ? '<i>✓</i>' : ''}</div>`).join('')}</div></div>`;
}

function blankScreen(text) {
  return `<div class="scr info"><div class="empty">${text}</div></div>`;
}
