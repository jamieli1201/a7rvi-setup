// Data check: every menu step resolves to a real item in its mode's menu tree.
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, '..', 'src');
global.window = {}; global.matchMedia = () => ({ matches: false });
eval(fs.readFileSync(path.join(src, 'tree.js'), 'utf8') + fs.readFileSync(path.join(src, 'data.js'), 'utf8') + ';global.T={buildTree,STEPS,PRESETS,ALIASES,CONTROLS}');
let bad = 0;
for (const s of T.STEPS) {
  if (s.kind !== 'menu' && s.kind !== 'reg') { for (const c of s.ctrls || []) if (!T.CONTROLS[c]) { bad++; console.log('control?', c, s.title); } continue; }
  const t = T.buildTree(s.mode).find(x => x.name === s.tab);
  const g = t && t.groups.find(x => x[0] === s.group);
  if (!g || !g[1].includes(s.item)) { bad++; console.log('MISSING', s.id, s.mode, s.tab, '>', s.group, '>', s.item); }
  if (s.preset && !T.PRESETS.find(p => p.id === s.preset)) { bad++; console.log('preset?', s.preset); }
}
for (const [k, [tab, group, item, mode]] of Object.entries(T.ALIASES)) {
  const t = T.buildTree(mode).find(x => x.name === tab); const g = t && t.groups.find(x => x[0] === group);
  if (!g || !g[1].includes(item)) { bad++; console.log('ALIAS', k, mode, tab, group, item); }
}
const regs = T.STEPS.filter(s => s.kind === 'reg').map(s => s.preset);
const want = T.PRESETS.filter(p => !p.reserved).map(p => p.id);
want.forEach(id => { if (!regs.includes(id)) { bad++; console.log('never registered', id); } });
console.log(T.STEPS.length + ' steps, ' + regs.length + ' registrations, problems: ' + bad);
process.exit(bad ? 1 : 0);
