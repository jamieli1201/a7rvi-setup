/* α7R VI Setup — data
   Menu tree: Sony ILCE-7RM6 Help Guide, list of menu items (tree.js).
   Presets and steps: Jamie's plan (Dec 2026). */

const TAB_META = {
  'My Menu':        { short: '★',  color: '#6b7280', icon: 'star' },
  'Main':           { short: 'Main', color: '#5b6472', icon: 'home' },
  'Shooting':       { short: 'Shoot', color: '#b0444c', icon: 'cam' },
  'Exposure/Color': { short: 'Exp', color: '#a1477f', icon: 'exp' },
  'Focus':          { short: 'AF', color: '#6a53b3', icon: 'af' },
  'Playback':       { short: '▶', color: '#3a68ad', icon: 'play' },
  'Network':        { short: 'Net', color: '#3b8a5a', icon: 'globe' },
  'Setup':          { short: 'Setup', color: '#8a7d3c', icon: 'tool' },
};

/* Build the per-mode menu tree. '+' = Still only, '-' = Movie only. */
function cleanName(n) { return n.replace(/^[+-]/, ''); }
function buildTree(mode) {
  return TREE_RAW.map(t => {
    let groups = t.groups.map(([name, items]) => [name, items
      .filter(n => !(mode === 'Still' && n[0] === '-') && !(mode === 'Movie' && n[0] === '+'))
      .map(cleanName)]).filter(g => g[1].length);
    if (t.name === 'My Menu') groups = [['My Menu1', MY_MENU_ITEMS.slice()], ...groups];
    if (t.name === 'Main') groups = [['Main 1', ['Shooting setting list']]];
    return { name: t.name, groups };
  });
}
const MY_MENU_ITEMS = ['Camera Set. Memory', 'Shoot Mode', 'Drive Mode', 'SteadyShot', 'Zebra Display'];

/* Display name for items that carry Sony's mode icons. */
function displayName(n) {
  return n.replace(/^▣ (.*)$/, '$1 (Still)').replace(/^▸ File Format$/, 'File Format (Movie)')
          .replace(/^▸ (.*)$/, '$1 (Movie)').replace(/^▷ (.*)$/, '$1 (Playback)').replace(/^◈ (.*)$/, '$1');
}

/* Value choices shown in the on-screen option list. */
const OPTIONS = {
  'JPEG/HEIF Switch': ['JPEG', 'HEIF(4:2:0)', 'HEIF(4:2:2)'],
  'File Format': ['RAW', 'RAW & HEIF', 'HEIF'],
  'RAW File Type': ['Lossless Comp', 'Compressed(HQ)', 'Compressed'],
  'HEIF Quality': ['Extra fine', 'Fine', 'Standard', 'Light'],
  'HEIF Image Size': ['L: 66M', 'M: 28M', 'S: 17M'],
  'File Format (Movie)': ['XAVC HS 8K', 'XAVC HS 4K', 'XAVC S 4K', 'XAVC S HD', 'XAVC S-I 4K', 'XAVC S-I HD'],
  'Rec Frame Rate': ['120p', '60p', '30p', '24p'],
  'Automatic Update': ['On', 'Off'],
  'Release w/o Card': ['Enable', 'Disable'],
  'Grid Line Display': ['On', 'Off'],
  'Focus Mode': ['AF-S', 'AF-A', 'AF-C', 'DMF', 'MF'],
  'Focus Mode (Movie)': ['AF-C', 'MF'],
  'ISO AUTO Min. SS': ['SLOWER', 'SLOW', 'STD', 'FAST', 'FASTER', '1/250'],
  'Exposure Ctrl Type': ['P/A/S/M Mode', 'Flexible Exp. Mode'],
  'Shutter Type': ['Auto', 'Mechanical Shutter', 'Electronic Shutter'],
  'SteadyShot': ['On', 'Off'],
  'Creative Look': ['ST', 'PT', 'NT', 'VV', 'VV2', 'FL', 'FL2', 'FL3', 'IN', 'SH', 'BW', 'SE'],
  'Picture Profile': ['Off', 'PP1', 'PP2', 'PP3', 'PP4', 'PP5', 'PP6', 'PP10', 'PP11', 'PPLUT'],
  'Select LUT': ['S-Log3', 's709', '709(800%)', 'User1'],
  'Focus Area': ['Wide', 'Zone', 'Center Fix', 'Spot: M', 'Expand Spot', 'Tracking: Spot M'],
  'Recognition Target': ['Auto', 'Human', 'Animal/Bird', 'Animal', 'Bird', 'Insect', 'Car/Train', 'Airplane'],
  'Auto Review': ['10 Sec', '5 Sec', '2 Sec', 'Off'],
  'Audio Signal(Shooting)': ['On:all', 'On:w/o shutter', 'On:shutter only', 'Off'],
  'Display LUT': ['On', 'Off'],
  'Dual Gain Shooting': ['On', 'Off'],
  '4K angle of view Priority': ['On', 'Off'],
  'Zebra Display': ['On', 'Off'],
  'Zebra Level': ['70', '75', '80', '85', '90', '95', '100', '100+'],
  'Drive Mode': ['Single Shooting', 'Cont. Shooting', 'Self-timer(Single)', 'Self-timer(Cont)', 'Cont. Bracket', 'Single Bracket'],
  'NTSC/PAL Selector': ['NTSC', 'PAL'],
};

/* Sub-entry → the menu item that holds it (for search and "follow a list"). */
const ALIASES = {
  'File Format': ['Shooting', 'Image Quality/Rec', 'Image Quality Settings', 'Still'],
  'RAW File Type': ['Shooting', 'Image Quality/Rec', 'Image Quality Settings', 'Still'],
  'HEIF Quality': ['Shooting', 'Image Quality/Rec', 'Image Quality Settings', 'Still'],
  'JPEG Quality': ['Shooting', 'Image Quality/Rec', 'Image Quality Settings', 'Still'],
  'HEIF Image Size': ['Shooting', 'Image Quality/Rec', 'Image Quality Settings', 'Still'],
  'Image Size': ['Shooting', 'Image Quality/Rec', 'Image Quality Settings', 'Still'],
  'Codec': ['Shooting', 'Image Quality/Rec', '▸ File Format', 'Movie'],
  'Rec Frame Rate': ['Shooting', 'Image Quality/Rec', 'Movie Settings', 'Movie'],
  'Frame Rate': ['Shooting', 'Image Quality/Rec', 'Movie Settings', 'Movie'],
  'Record Setting': ['Shooting', 'Image Quality/Rec', 'Movie Settings', 'Movie'],
  'Bitrate': ['Shooting', 'Image Quality/Rec', 'Movie Settings', 'Movie'],
  'Log Shooting': ['Shooting', 'Image Quality/Rec', 'Log Shooting Setting', 'Movie'],
  'S-Log3': ['Shooting', 'Image Quality/Rec', 'Log Shooting Setting', 'Movie'],
  'Color Gamut': ['Shooting', 'Image Quality/Rec', 'Log Shooting Setting', 'Movie'],
  'Proxy Recording': ['Shooting', 'Image Quality/Rec', 'Proxy Settings', 'Movie'],
  'S-Cinetone': ['Exposure/Color', 'Color/Tone', 'Picture Profile', 'Movie'],
  'Burst': ['Shooting', 'Drive Mode', 'Drive Mode', 'Still'],
  'Continuous Shooting': ['Shooting', 'Drive Mode', 'Drive Mode', 'Still'],
  'Self-timer': ['Shooting', 'Drive Mode', 'Drive Mode', 'Still'],
  'Bracketing': ['Shooting', 'Drive Mode', 'Bracket Settings', 'Still'],
  'Electronic Shutter': ['Shooting', 'Shutter/Silent', 'Shutter Type', 'Still'],
  'Silent': ['Shooting', 'Shutter/Silent', 'Silent Mode Settings', 'Still'],
  'IBIS': ['Shooting', 'Image Stabilization', 'SteadyShot', 'Still'],
  'Stabilization': ['Shooting', 'Image Stabilization', 'SteadyShot', 'Still'],
  'Eye AF': ['Focus', 'Subject Recognition', 'Recognition Target', 'Still'],
  'Subject Recognition': ['Focus', 'Subject Recognition', 'Recognition Target', 'Still'],
  'Animal': ['Focus', 'Subject Recognition', 'Recognition Target', 'Still'],
  'Bird': ['Focus', 'Subject Recognition', 'Recognition Target', 'Still'],
  'Shot Mark': ['Setup', 'Operation Customize', '▸ Custom Key/Dial Set.', 'Movie'],
  'Memory Recall': ['Shooting', 'Shooting Mode', 'Camera Set. Memory', 'Still'],
  'MR': ['Shooting', 'Shooting Mode', 'Camera Set. Memory', 'Still'],
  'Register': ['Shooting', 'Shooting Mode', 'Camera Set. Memory', 'Still'],
  'Copyright': ['Shooting', 'File', 'Copyright Info', 'Still'],
  'File Name': ['Shooting', 'File', 'File/Folder Settings', 'Still'],
  'White Balance': ['Exposure/Color', 'White Balance', 'White Balance', 'Still'],
  'LUT': ['Exposure/Color', 'Color/Tone', 'Select LUT', 'Movie'],
  'Histogram': ['Setup', 'Operation Customize', '▣ DISP (Screen Display)', 'Still'],
  'Level': ['Setup', 'Operation Customize', '▣ DISP (Screen Display)', 'Still'],
  'Backup': ['Setup', 'Reset/Save Settings', 'Save/Load Settings', 'Still'],
  'Factory Reset': ['Setup', 'Reset/Save Settings', 'Setting Reset', 'Still'],
  'Date': ['Setup', 'Area/Date', 'Area/Date/Time Setting', 'Still'],
  'Time Zone': ['Setup', 'Area/Date', 'Area/Date/Time Setting', 'Still'],
  'Mic': ['Shooting', 'Audio Recording', 'Audio Rec Level', 'Movie'],
  'Audio': ['Shooting', 'Audio Recording', 'Audio Rec Level', 'Movie'],
  'Touch Tracking': ['Setup', 'Touch Operation', 'Touch Panel Settings', 'Still'],
  'Beep': ['Setup', 'Sound Option', 'Audio Signal(Shooting)', 'Still'],
  'Card': ['Shooting', 'Media', 'Rec. Media Settings', 'Still'],
  'Slot': ['Shooting', 'Media', 'Rec. Media Settings', 'Still'],
  'Format card': ['Shooting', 'Media', 'Format', 'Still'],
  'Flexible Exposure': ['Shooting', 'Shooting Mode', 'Exposure Ctrl Type', 'Movie'],
  'Auto ISO': ['Exposure/Color', 'Exposure', 'ISO', 'Still'],
  'Super 35': ['Shooting', 'Image Quality/Rec', 'APS-C S35 Shooting', 'Movie'],
  'APS-C': ['Shooting', 'Image Quality/Rec', 'APS-C S35 Shooting', 'Still'],
  'Focus Bracket': ['Shooting', 'Drive Mode', 'Bracket Settings', 'Still'],
  'Focus Stacking': ['Shooting', 'Drive Mode', 'Bracket Settings', 'Still'],
  'Shoot Mode Switch': ['Setup', 'Operation Customize', '▣ Custom Key/Dial Set.', 'Still'],
  'Long Exposure': ['Shooting', 'Image Quality/Rec', 'Long Exposure NR', 'Still'],
  'Bulb': ['Exposure/Color', 'Exposure', 'BULB Timer Settings', 'Still'],
  'Field of View Priority': ['Shooting', 'Image Quality/Rec', '4K angle of view Priority', 'Movie'],
};

/* ---------- Presets (final camera state) ---------- */
const PRESETS = [
  { id: 'P1', mode: 'Still', mr: 1, name: 'Everyday', use: 'Walking around, travel, food, friends', avoid: 'Moving animals, tripod work',
    s: { Mode: 'A', Aperture: 'f/4', Shutter: 'Auto (min 1/250)', ISO: 'Auto 100–12800', File: 'HEIF', 'RAW type': '—', 'HEIF quality': 'Extra fine', Drive: 'Single', 'Shutter type': 'Mechanical', SteadyShot: 'On', Look: 'ST', 'Focus area': 'Tracking: Spot M', Subject: 'Auto' } },
  { id: 'P2', mode: 'Still', mr: 2, name: 'Portrait', use: 'A friend, a couple, a travel companion', avoid: 'Big groups (use Everyday at f/5.6)',
    s: { Mode: 'A', Aperture: 'f/2.8', Shutter: 'Auto (min 1/250)', ISO: 'Auto 100–12800', File: 'RAW & HEIF', 'RAW type': 'Compressed(HQ)', 'HEIF quality': 'Extra fine', Drive: 'Single', 'Shutter type': 'Mechanical', SteadyShot: 'On', Look: 'PT', 'Focus area': 'Tracking: Spot M', Subject: 'Human' } },
  { id: 'P3', mode: 'Still', mr: 3, name: 'Wild15', use: 'Animals standing still, deep shade, heavy edits', avoid: 'Take-offs and sprints (press C3 for Wild30)',
    s: { Mode: 'M', Aperture: 'f/4.5', Shutter: '1/500', ISO: 'Auto 100–12800', File: 'RAW & HEIF', 'RAW type': 'Compressed(HQ)', 'HEIF quality': 'Fine', Drive: 'Cont. Mid (15 fps)', 'Shutter type': 'Electronic', SteadyShot: 'On', Look: 'ST', 'Focus area': 'Tracking: Spot M', Subject: 'Animal/Bird' } },
  { id: 'P4', mode: 'Still', mr: 4, name: 'Wild30', use: 'Animals on the move, take-offs, action', avoid: 'Static scenes you will edit hard (use Wild15)',
    s: { Mode: 'M', Aperture: 'f/4.5', Shutter: '1/1000', ISO: 'Auto 100–12800', File: 'RAW & HEIF', 'RAW type': 'Compressed', 'HEIF quality': 'Fine', Drive: 'Cont. Hi+ (30 fps)', 'Shutter type': 'Electronic', SteadyShot: 'On', Look: 'ST', 'Focus area': 'Tracking: Spot M', Subject: 'Animal/Bird' } },
  { id: 'P5', mode: 'Still', mr: 5, name: 'Tripod', use: 'Landscapes and cityscapes on a tripod', avoid: 'Handheld; moving water, crowds, wind',
    s: { Mode: 'A', Aperture: 'f/8', Shutter: 'Auto', ISO: '100', File: 'RAW & HEIF', 'RAW type': 'Compressed(HQ)', 'HEIF quality': 'Extra fine', Drive: 'Self-timer 2 s', 'Shutter type': 'Mechanical', SteadyShot: 'Off', Look: 'ST', 'Focus area': 'Spot: M', Subject: 'Auto' } },
  { id: 'P6', mode: 'Still', mr: 6, name: 'Astro', use: 'Milky Way and star fields on a tripod, far from city light', avoid: 'Moon, city at night, anything handheld',
    s: { Mode: 'M', Aperture: 'f/2.8', Shutter: '10"', ISO: '3200', File: 'RAW', 'RAW type': 'Compressed(HQ)', 'HEIF quality': '—', Drive: 'Self-timer 2 s', 'Shutter type': 'Mechanical', SteadyShot: 'Off', Look: 'ST', 'Focus area': 'MF · infinity (check with magnifier)', Subject: 'Off', 'Long exp. NR': 'Off' } },
  { id: 'P7', mode: 'Still', mr: 7, name: 'Stack', use: 'Close foreground + far background sharp (flowers and mountains), food, products', avoid: 'Wind-blown leaves, moving water, people',
    s: { Mode: 'A', Aperture: 'f/6.3', Shutter: 'Auto', ISO: '100', File: 'RAW', 'RAW type': 'Compressed(HQ)', 'HEIF quality': '—', Drive: 'Focus Bracket · 15 shots', 'Shutter type': 'Mechanical', SteadyShot: 'Off', Look: 'ST', 'Focus area': 'Spot: M (start on the nearest point)', Subject: 'Auto' } },
  { id: 'P8', mode: 'Still', mr: 8, name: 'LongExp', use: 'Waterfalls, waves, light trails, clearing crowds (with ND)', avoid: 'Bright sun without a strong ND, handheld',
    s: { Mode: 'M', Aperture: 'f/8', Shutter: '2" (set per scene)', ISO: '100', File: 'RAW', 'RAW type': 'Compressed(HQ)', 'HEIF quality': '—', Drive: 'Self-timer 2 s', 'Shutter type': 'Mechanical', SteadyShot: 'Off', Look: 'ST', 'Focus area': 'MF', Subject: 'Off', 'Long exp. NR': 'Off' } },

  { id: 'V1', mode: 'Movie', mr: 1, name: 'Log60', use: 'Main footage you will grade', avoid: 'Clips you want to share today (use SCine60)',
    s: { Format: 'XAVC HS 4K', 'Frame rate': '60p', Bitrate: '100M 4:2:2 10bit', Profile: 'S-Log3 (Flexible ISO)', Shutter: '1/125', Aperture: 'f/4', ISO: 'Auto', 'Focus area': 'Wide', Subject: 'Auto', Zebra: 'Off', Proxy: 'Off', 'Dual Gain': 'Off', '4K view priority': 'Off' } },
  { id: 'V2', mode: 'Movie', mr: 2, name: 'Slow120', use: 'Slow motion with sound — 1/4 speed on a 30p timeline, 1/5 on 24p', avoid: 'Low light, long takes',
    s: { Format: 'XAVC HS 4K', 'Frame rate': '120p', Bitrate: '280M 4:2:2 10bit', Profile: 'S-Log3 (Flexible ISO)', Shutter: '1/250', Aperture: 'f/4.5', ISO: 'Auto', 'Focus area': 'Zone', Subject: 'Animal/Bird', Zebra: 'Off', Proxy: 'Off (not at 120p)', 'Dual Gain': 'Off', '4K view priority': 'On (full width; off in the dark = 1.1× crop)' } },
  { id: 'V3', mode: 'Movie', mr: 3, name: '8K30-1.2x', use: 'Max detail, reframe to 4K later', avoid: 'Fast pans, low light, SD card',
    s: { Format: 'XAVC HS 8K', 'Frame rate': '30p', Bitrate: '260M 4:2:2 10bit', Profile: 'S-Log3 (Flexible ISO)', Shutter: '1/60', Aperture: 'f/4', ISO: 'Auto', 'Focus area': 'Wide', Subject: 'Auto', Zebra: 'Off', Proxy: 'Off (Resolve)', 'Dual Gain': 'Off', '4K view priority': '— (8K: 1.2× crop)' } },
  { id: 'V4', mode: 'Movie', mr: 4, name: 'DG30', use: 'Sunsets, backlit skylines, night — extreme contrast', avoid: 'Fast pans, moving subjects',
    s: { Format: 'XAVC S 4K', 'Frame rate': '30p', Bitrate: '140M 4:2:2 10bit', Profile: 'S-Log3 (Flexible ISO)', Shutter: '1/60', Aperture: 'f/4', ISO: 'Auto (Dual Gain range)', 'Focus area': 'Wide', Subject: 'Auto', Zebra: 'Off', Proxy: 'Off', 'Dual Gain': 'On', '4K view priority': 'Off' } },
  { id: 'V5', mode: 'Movie', mr: 5, name: 'Wild60', use: 'Animal video, mostly with the 100–400', avoid: 'Still animals you want in detail (use Wild15 photo)',
    s: { Format: 'XAVC HS 4K', 'Frame rate': '60p', Bitrate: '100M 4:2:2 10bit', Profile: 'S-Log3 (Flexible ISO)', Shutter: '1/125', Aperture: 'f/4.5', ISO: 'Auto', 'Focus area': 'Zone', Subject: 'Animal/Bird', Zebra: 'Off', Proxy: 'Off', 'Dual Gain': 'Off', '4K view priority': 'Off' } },
  { id: 'V6', mode: 'Movie', mr: 6, name: 'SCine60', use: 'Ready to share, live-photo moments (Shot Mark)', avoid: 'Footage you plan to grade',
    s: { Format: 'XAVC HS 4K', 'Frame rate': '60p', Bitrate: '100M 4:2:2 10bit', Profile: 'PP11 S-Cinetone', Shutter: '1/125', Aperture: 'f/4', ISO: 'Auto', 'Focus area': 'Wide', Subject: 'Auto', Zebra: 'Off', Proxy: 'Off', 'Dual Gain': 'Off', '4K view priority': 'Off' } },
];
const presetById = id => PRESETS.find(p => p.id === id);

/* Settings that apply to every preset. */
const UNIVERSAL = [
  ['Photo format', 'HEIF (4:2:2)', 'Shooting › 1 Image Quality/Rec'],
  ['Cards', 'Both banks → Slot 1 (CFexpress). Auto switch off', 'Shooting › 2 Media'],
  ['File names', 'JL6 (photos) · JL6_ (video)', 'Shooting › 3 File'],
  ['Copyright', 'Jamie Li', 'Shooting › 3 File'],
  ['Automatic Update', 'Off — presets only change when you re-register', 'Shooting › 4 Shooting Mode'],
  ['Shoot Mode Limit (Still)', 'MR3–MR8 only — C3 steps through them on ✱', 'Shooting › 4 Shooting Mode'],
  ['Release without card', 'Disabled', 'Shooting › 7 Shutter/Silent'],
  ['Grid', 'Rule of thirds', 'Shooting › 12 Shooting Display'],
  ['Zebra', 'Off everywhere (still in My Menu)', 'Exposure/Color › Zebra Display'],
  ['Focus', 'AF-C, half-press shutter (MF only in Astro and LongExp)', 'Focus › 1 AF/MF'],
  ['Lens button', 'Full frame ⇄ APS-C', 'Setup › 3 Operation Customize'],
  ['C3 in Still', 'Shoot Mode Switch (next MR on ✱)', 'Setup › 3 Operation Customize'],
  ['C3 in Movie', 'Add Shot Mark (live-photo moments)', 'Setup › 3 Operation Customize'],
  ['DISP', 'Histogram & level on screen and viewfinder', 'Setup › 3 Operation Customize'],
  ['Still / Movie', 'Exposure, ISO, WB, PP, focus mode kept separate', 'Setup › 3 Operation Customize'],
  ['Touch', 'Tap to track', 'Setup › 5 Touch Operation'],
  ['Auto review', 'Off', 'Setup › 8 Display Option'],
  ['Shooting sounds', 'Off', 'Setup › 10 Sound Option'],
  ['Movie exposure', 'Flexible: aperture + shutter manual, ISO auto', 'Shooting › 4 / Exposure/Color › 1'],
  ['Proxies', 'Off in camera — Resolve makes them (Quarter, ProRes Proxy)', 'Shooting › Image Quality/Rec'],
  ['Mic', 'Insta360 receiver in Stereo (TX1 left, TX2 right) → MIC jack, camera level low. Transmitters record 32-bit float as backup', 'Shooting › 8 Audio Recording'],
];

/* Situation → preset */
const PICKER = [
  ['Walking around, unplanned', 'P1', 'V1'],
  ['A live-photo moment to share', null, 'V6'],
  ['A friend or a couple', 'P2', 'V6'],
  ['Animal moving or about to fly', 'P4', 'V5'],
  ['Animal standing still, deep shade', 'P3', 'V5'],
  ['Waves, splashes, running dog', 'P4', 'V2'],
  ['Sunrise / sunset on a tripod', 'P5', 'V4'],
  ['Landscape you may reframe later', 'P5', 'V3'],
  ['Flowers in front, mountains behind', 'P7', null],
  ['Waterfall, light trails, empty square', 'P8', null],
  ['Night sky', 'P6', null],
];

/* ---------- Physical controls ----------
   view: where it is drawn. x,y in that view's coordinates. */
const CONTROLS = {
  MENU:   { short: 'MENU', name: 'MENU button', still: 'Opens the menu.', movie: 'Opens the menu.' },
  C3:     { short: 'C3', name: 'C3', still: 'Shoot Mode Switch — on ✱, each press jumps to the next MR (3→8).', movie: 'Add Shot Mark1 — press while recording to mark a live-photo moment.' },
  EVF:    { short: 'viewfinder', name: 'Viewfinder', still: 'Eye sensor switches the display here automatically.', movie: 'Same as Still.' },
  C1:     { short: 'C1', name: 'C1', still: 'White Balance (factory).', movie: 'Hold: ISO Auto ⇄ Manual (Flexible Exp.).' },
  AFON:   { short: 'AF-ON', name: 'AF-ON', still: 'Focus without pressing the shutter.', movie: 'Focus / tracking on demand.' },
  AEL:    { short: 'AEL', name: 'AEL', still: 'Hold to lock exposure.', movie: 'Hold to lock exposure.' },
  JOY:    { short: 'joystick', name: 'Multi-selector (joystick)', still: 'Move the focus point. Press: back to center.', movie: 'Move the focus point.' },
  FN:     { short: 'Fn', name: 'Fn', still: 'Quick menu of 12 common settings.', movie: 'Movie quick menu.' },
  WHEEL:  { short: 'control wheel', name: 'Control wheel', still: 'Turn to move in menus. Press edges for DISP / ISO / Drive.', movie: 'Turn: shutter speed when Tv is Manual.' },
  W_UP:   { short: '▲ DISP', name: 'Wheel ▲ DISP', still: 'Cycles screen info (histogram & level).', movie: 'Same.' },
  W_RIGHT:{ short: '▶ ISO', name: 'Wheel ▶ ISO', still: 'ISO setting.', movie: 'ISO setting.' },
  W_LEFT: { short: '◀ drive', name: 'Wheel ◀ Drive', still: 'Drive mode: single, burst, self-timer, bracket.', movie: 'Self-timer.' },
  W_DOWN: { short: '▼', name: 'Wheel ▼', still: 'Not assigned.', movie: 'Not assigned.' },
  CENTER: { short: 'center', name: 'Center button', still: 'Confirms a menu choice.', movie: 'Confirms a menu choice.' },
  PLAY:   { short: 'playback', name: 'Playback', still: 'Review photos and videos.', movie: 'Review clips.' },
  C4:     { short: 'C4', name: 'C4 / Delete', still: 'Delete in playback. In a menu: In-Camera Guide.', movie: 'Hold: shutter Auto ⇄ Manual. Tap: lock the manual value.' },
  SCREEN: { short: 'screen', name: 'Rear screen', still: 'Touch to track. Flips out for low angles.', movie: 'Touch to track.' },
  REARL:  { short: 'rear dial L', name: 'Rear dial L', still: 'Shutter speed in M.', movie: 'ISO when ISO is Manual.' },
  REARR:  { short: 'rear dial R', name: 'Rear dial R', still: 'Exposure compensation.', movie: 'Exposure compensation.' },
  FRONT:  { short: 'front dial', name: 'Front dial', still: 'Aperture (lens ring on A).', movie: 'Aperture when Av is Manual.' },
  MODE:   { short: 'mode dial', name: 'Mode dial', still: 'P / A / S / M, MR 1 and 2, ✱ for MR 3–8 (C3 steps through them).', movie: 'Same — pick M for every video preset.' },
  SMQ:    { short: 'Still/Movie dial', name: 'Still / Movie / S&Q dial', still: 'The ring under the mode dial: Still, Movie or S&Q.', movie: 'Set to Movie for all video presets.' },
  C2:     { short: 'C2', name: 'C2', still: 'Focus Area (factory).', movie: 'Hold: aperture Auto ⇄ Manual.' },
  REC:    { short: 'record', name: 'MOVIE (record)', still: 'Starts recording in any mode.', movie: 'Start / stop recording.' },
  LAMP:   { short: 'light', name: 'Illumination', still: 'Lights up the buttons in the dark.', movie: 'Same.' },
  SHUTTER:{ short: 'shutter', name: 'Shutter button + ON/OFF', still: 'Half-press: focus. Full press: shoot. Collar: power.', movie: 'Half-press: focus.' },
  LENSBTN:{ short: 'lens button', name: 'Lens button (Focus Hold)', still: 'Full frame ⇄ APS-C (≈1.5× reach).', movie: 'Full frame ⇄ Super 35.' },
  APRING: { short: 'aperture ring', name: 'Aperture ring', still: 'Keep on A so the front dial sets aperture.', movie: 'Keep on A.' },
  ZOOM:   { short: 'zoom ring', name: 'Zoom ring', still: '24–70 mm.', movie: '24–70 mm.' },
};

/* ---------- Setup steps ----------
   kind: menu | hw (physical controls) | reg (register an MR) | info
   For menu steps: mode, tab, group, item, set: [[label, value], ...], opts: option list for single-value items. */
const PHASES = [
  { id: 'basics', name: 'Basics', sub: 'Once for the whole camera' },
  { id: 'photo', name: 'Photo', sub: 'Still bank · MR 1–8' },
  { id: 'video', name: 'Video', sub: 'Movie bank · MR 1–6' },
  { id: 'finish', name: 'Finish', sub: 'Back up and test' },
];

const S = 'Still', M = 'Movie';
function menu(phase, mode, tab, group, item, set, why, extra = {}) {
  return { kind: 'menu', phase, mode, tab, group, item, set, why, ...extra };
}
function hw(phase, mode, title, set, ctrls, why, extra = {}) {
  return { kind: 'hw', phase, mode, title, set, ctrls, why, ...extra };
}
function reg(phase, mode, preset) {
  const p = presetById(preset);
  return { kind: 'reg', phase, mode, preset, tab: 'My Menu', group: 'My Menu1', item: 'Camera Set. Memory',
    title: `Save as MR${p.mr} · ${p.name}`,
    set: [['Slot', 'MR' + p.mr], ['Title', p.name]],
    why: 'Press MENU (opens on My Menu) → Camera Set. Memory → check the summary → center → type the title → OK → OK → pick MR' + p.mr + ' → center. Do not recall a preset between saves; the next preset starts from these live settings.' };
}

const STEPS = [
  /* ---------- 1. Basics ---------- */
  hw('basics', S, 'Get the camera ready', [['Still/Movie dial', 'Still'], ['Mode dial', 'A'], ['Lens aperture ring', 'A'], ['Slot 1', 'CFexpress card'], ['Slot 2', 'SD card']],
    ['SMQ', 'MODE', 'APRING'], 'Start from a factory-reset camera (Setup › 2 Reset/Save Settings › Setting Reset › Initialize). Language: English.', { dial: { mode: 'A', smq: 'Still' } }),
  menu('basics', S, 'Shooting', 'Image Quality/Rec', 'JPEG/HEIF Switch', [['JPEG/HEIF Switch', 'HEIF(4:2:2)']],
    'HEIF instead of JPEG: same look, about half the size, 10-bit color.'),
  menu('basics', S, 'Shooting', 'Media', 'Rec. Media Settings', [['Still Recording Media', 'Slot 1'], ['Movie Recording Media', 'Slot 1'], ['Auto Switch Media Card', 'Off']],
    'Usually already set — just check. Everything records to the CFexpress card. The SD card is never a backup.', { check: true }),
  menu('basics', S, 'Shooting', 'File', 'File/Folder Settings', [['Set File Name', 'JL6']],
    'Exactly three characters. Files become JL6_0001.HIF and so on.'),
  menu('basics', S, 'Shooting', 'File', 'Copyright Info', [['Write Copyright Info', 'On'], ['Set Photographer', 'Jamie Li'], ['Set Copyright', 'Jamie Li']],
    'Written into every photo. Not included in the settings backup — re-enter after a reset.'),
  menu('basics', S, 'Shooting', 'Shooting Mode', 'Automatic Update', [['Automatic Update', 'Off']],
    'With Off, changing a setting after recalling a preset does not overwrite the preset.', { check: true }),
  menu('basics', S, 'Shooting', 'Shutter/Silent', 'Release w/o Card', [['Release w/o Card', 'Disable']],
    'Stops the shutter firing with no card in the camera.'),
  menu('basics', S, 'Shooting', 'Shooting Display', 'Grid Line Display', [['Grid Line Display', 'On'], ['Grid Line Type', 'Rule of 3rds Grid']],
    'Helps keep horizons straight. Not saved in the photo.'),
  menu('basics', S, 'Exposure/Color', 'Exposure', 'ISO', [['ISO', 'ISO AUTO'], ['Minimum', '100'], ['Maximum', '12800']],
    'Select ISO AUTO, press ▶ to set the range.'),
  menu('basics', S, 'Exposure/Color', 'Exposure', 'ISO AUTO Min. SS', [['ISO AUTO Min. SS', '1/250']],
    'In A mode the camera keeps at least 1/250 before raising ISO — 66 MP shows small blur.'),
  menu('basics', S, 'Focus', 'AF/MF', 'Focus Mode', [['Focus Mode', 'AF-C']],
    'Continuous AF everywhere. Half-press to focus and track.'),
  menu('basics', S, 'Setup', 'Area/Date', 'Area/Date/Time Setting', [['Area', 'New York (UTC−5)'], ['Date/Time', 'Match your iPhone'], ['NTSC/PAL Selector', 'NTSC (check)']],
    'Correct time matters for Photo Atlas and for matching clips.'),
  menu('basics', S, 'Shooting', 'Shooting Mode', '▣ Shoot Mode Limit', [['Check', 'MR3 · MR4 · MR5 · MR6 · MR7 · MR8'], ['Uncheck', 'everything else']],
    'C3 then steps through only your ✱ presets. Sony: unchecked modes can\'t be picked from MENU either, so keep all six checked. The mode dial still reaches P/A/S/M and MR1–2 — check this once on the camera.'),
  menu('basics', S, 'Setup', 'Operation Customize', '▣ Custom Key/Dial Set.', [['Custom Button 3', 'Shoot Mode Switch'], ['Focus Hold Button (lens)', 'APS-C S35/Full Frame']],
    'On ✱, each C3 press jumps to the next MR: Wild15 → Wild30 → Tripod → Astro → Stack → LongExp → back to Wild15. AF-C is fixed, so C3 isn\'t needed for Focus Mode. If the APS-C option is missing for this lens, leave Focus Hold.'),
  menu('basics', S, 'Setup', 'Operation Customize', '▸ Custom Key/Dial Set.', [['Custom Button 3', 'Add Shot Mark1'], ['Focus Hold Button (lens)', 'APS-C S35/Full Frame']],
    'C3 marks a moment while recording → Creators\' App turns it into a 3-second Motion Photo. Use SCine60 for these — S-Log3 Motion Photos come out grey.'),
  menu('basics', S, 'Setup', 'Operation Customize', '▣ DISP (Screen Display)', [['Monitor', '☑ Histogram&Level'], ['Finder', '☑ Histogram&Level']],
    'Do the same in ▸ DISP (Screen Display) for Movie, right below.'),
  menu('basics', S, 'Setup', 'Operation Customize', 'Different Set for Still/Mv', [['Aperture', '☑'], ['Shutter Speed', '☑'], ['ISO', '☑'], ['Exposure Comp.', '☑'], ['Metering Mode', '☑'], ['White Balance', '☑'], ['Picture Profile', '☑'], ['Focus Mode', '☑']],
    'Keeps photo and video settings from leaking into each other. Do this before building presets.'),
  menu('basics', S, 'Setup', 'Touch Operation', 'Touch Panel Settings', [['Touch Func. in Shooting', 'Touch Tracking']],
    'Tap a subject on the screen to track it.', { check: true }),
  menu('basics', S, 'Setup', 'Display Option', 'Auto Review', [['Auto Review', 'Off']],
    'Straight back to shooting after each photo.', { check: true }),
  menu('basics', S, 'Setup', 'Sound Option', 'Audio Signal(Shooting)', [['Audio Signal(Shooting)', 'Off']],
    'No beeps.'),
  menu('basics', S, 'My Menu', 'My Menu Setting', 'Add Item', MY_MENU_ITEMS.map((n, i) => [String(i + 1), n]),
    'Puts the things you change in the field on the first menu page. Saving presets becomes MENU → center.'),

  /* ---------- 2. Photo presets: Everyday → Portrait → Wild30 → Wild15 → Tripod → Stack → LongExp → Astro ---------- */
  hw('photo', S, 'Everyday · dials', [['Mode dial', 'A'], ['Front dial', 'f/4']], ['MODE', 'FRONT'],
    'Aperture priority: you pick f-number, the camera does the rest. Use exposure compensation (rear dial R) for brighter/darker.', { preset: 'P1', dial: { mode: 'A', smq: 'Still' } }),
  menu('photo', S, 'Shooting', 'Image Quality/Rec', 'Image Quality Settings', [['File Format', 'HEIF'], ['HEIF Quality', 'Extra fine'], ['HEIF Image Size', 'L: 66M']],
    'No RAW for everyday shots — about 25 MB per photo instead of ~100 MB. HEIF is 10-bit, so it still edits well.', { preset: 'P1' }),
  menu('photo', S, 'Focus', 'Focus Area', 'Focus Area', [['Focus Area', 'Tracking: Spot M']],
    'Put the spot on the subject, half-press, and it follows. Shooting through a car window: tap the subject first so AF ignores the glass.', { preset: 'P1' }),
  menu('photo', S, 'Focus', 'Subject Recognition', 'Recognition Target', [['Subject Recog in AF', 'On'], ['Recognition Target', 'Auto']],
    'Finds faces, eyes, animals and birds on its own.', { preset: 'P1' }),
  reg('photo', S, 'P1'),

  hw('photo', S, 'Portrait · dials', [['Front dial', 'f/2.8']], ['FRONT'], 'Soft background with the 24–70 at 70 mm.', { preset: 'P2' }),
  menu('photo', S, 'Shooting', 'Image Quality/Rec', 'Image Quality Settings', [['File Format', 'RAW & HEIF'], ['RAW File Type', 'Compressed(HQ)']],
    'HQ RAW: about 60–70 MB, no visible loss vs lossless. Insurance for photos you can\'t retake.', { preset: 'P2' }),
  menu('photo', S, 'Exposure/Color', 'Color/Tone', 'Creative Look', [['Creative Look', 'PT']],
    'Portrait look: softer skin. Only in this preset.', { preset: 'P2' }),
  menu('photo', S, 'Focus', 'Subject Recognition', 'Recognition Target', [['Recognition Target', 'Human']],
    'Locks onto people\'s eyes, ignores everything else.', { preset: 'P2' }),
  reg('photo', S, 'P2'),

  hw('photo', S, 'Wild30 · dials', [['Mode dial', 'M'], ['Front dial', 'f/4.5'], ['Rear dial L', '1/1000'], ['ISO', 'stays AUTO']], ['MODE', 'FRONT', 'REARL'],
    'You fix shutter and aperture; Auto ISO handles brightness. Exposure compensation still works.', { preset: 'P4', dial: { mode: 'M', smq: 'Still' } }),
  menu('photo', S, 'Shooting', 'Image Quality/Rec', 'Image Quality Settings', [['RAW File Type', 'Compressed'], ['HEIF Quality', 'Fine']],
    'Plain Compressed RAW unlocks 30 fps: about 5 s of RAW+HEIF before the buffer fills. Small quality cost vs HQ.', { preset: 'P4' }),
  hw('photo', S, 'Burst', [['Drive (wheel ◀)', 'Cont. Shooting: Hi+']], ['W_LEFT', 'WHEEL'],
    'Shortcut: press ◀ on the control wheel, pick Cont. Shooting, then ◀▶ for Hi+.', { preset: 'P4', screen: 'drive', driveTo: 'Cont. Shooting: Hi+' }),
  menu('photo', S, 'Shooting', 'Shutter/Silent', 'Shutter Type', [['Shutter Type', 'Electronic Shutter']],
    'Silent and fast. Watch for banding under LED lights.', { preset: 'P4' }),
  menu('photo', S, 'Exposure/Color', 'Color/Tone', 'Creative Look', [['Creative Look', 'ST']],
    'Back to Standard after Portrait.', { preset: 'P4' }),
  menu('photo', S, 'Focus', 'Subject Recognition', 'Recognition Target', [['Recognition Target', 'Animal/Bird']],
    'Finds animal and bird eyes first.', { preset: 'P4' }),
  reg('photo', S, 'P4'),

  hw('photo', S, 'Wild15 · dials', [['Rear dial L', '1/500']], ['REARL'], 'Slower shutter is fine for animals that aren\'t moving fast.', { preset: 'P3' }),
  menu('photo', S, 'Shooting', 'Image Quality/Rec', 'Image Quality Settings', [['RAW File Type', 'Compressed(HQ)']],
    'HQ RAW for shadow recovery. Bursts cap at 15 fps, about 4 s with HEIF.', { preset: 'P3' }),
  hw('photo', S, 'Burst', [['Drive (wheel ◀)', 'Cont. Shooting: Mid']], ['W_LEFT', 'WHEEL'],
    'Press ◀ on the wheel, Cont. Shooting, ◀▶ to Mid.', { preset: 'P3', screen: 'drive', driveTo: 'Cont. Shooting: Mid' }),
  reg('photo', S, 'P3'),

  hw('photo', S, 'Tripod · dials', [['Mode dial', 'A'], ['Front dial', 'f/8'], ['ISO (wheel ▶)', '100']], ['MODE', 'FRONT', 'W_RIGHT'],
    'f/8 is the sharpest depth for landscapes; ISO 100 is the cleanest.', { preset: 'P5', dial: { mode: 'A', smq: 'Still' } }),
  menu('photo', S, 'Shooting', 'Image Quality/Rec', 'Image Quality Settings', [['HEIF Quality', 'Extra fine']],
    'RAW stays Compressed(HQ).', { preset: 'P5' }),
  hw('photo', S, 'Self-timer', [['Drive (wheel ◀)', 'Self-timer(Single): 2 Sec']], ['W_LEFT', 'WHEEL'],
    'The 2-second delay stops your finger from shaking the tripod.', { preset: 'P5', screen: 'drive', driveTo: 'Self-timer(Single): 2 Sec' }),
  menu('photo', S, 'Shooting', 'Shutter/Silent', 'Shutter Type', [['Shutter Type', 'Mechanical Shutter']],
    'Best image quality, no distortion.', { preset: 'P5' }),
  menu('photo', S, 'Shooting', 'Image Stabilization', 'SteadyShot', [['SteadyShot', 'Off']],
    'Off on a solid tripod.', { preset: 'P5' }),
  menu('photo', S, 'Focus', 'Focus Area', 'Focus Area', [['Focus Area', 'Spot: M']],
    'Put the point exactly where you want it.', { preset: 'P5' }),
  menu('photo', S, 'Focus', 'Subject Recognition', 'Recognition Target', [['Recognition Target', 'Auto']],
    '', { preset: 'P5' }),
  reg('photo', S, 'P5'),

  hw('photo', S, 'Stack · aperture', [['Front dial', 'f/6.3']], ['FRONT'],
    'The sharpest balance on 66 MP: the sensor starts losing detail to diffraction around f/5.8 and the 24–70 peaks near f/5.6, while f/6.3 keeps a bit more depth per frame. Windy? f/8 needs fewer frames.', { preset: 'P7' }),
  menu('photo', S, 'Shooting', 'Image Quality/Rec', 'Image Quality Settings', [['File Format', 'RAW']],
    'RAW only for Stack, LongExp and Astro — these always get edited. RAW type stays Compressed(HQ).', { preset: 'P7' }),
  hw('photo', S, 'Focus Bracket', [['Drive (wheel ◀)', 'Focus Bracket'], ['Then ▶', '15 shots · step 3']], ['W_LEFT', 'WHEEL'],
    'The camera fires a burst and moves focus a little each frame, from where you focus toward infinity. Focus on the nearest thing first. Merge the frames in Photoshop or Helicon Focus. 15 shots covers about the same depth that 12 did at f/8, and the burst stops at infinity anyway. Too soft between frames? Lower the step.', { preset: 'P7', screen: 'drive', driveTo: 'Focus Bracket' }),
  menu('photo', S, 'Shooting', 'Drive Mode', 'Bracket Settings', [['Focus Bracket Order', '0→+']],
    'Starts at your focus point and walks back to infinity, then stops.', { preset: 'P7', check: true }),
  reg('photo', S, 'P7'),

  hw('photo', S, 'LongExp · dials', [['Mode dial', 'M'], ['Front dial', 'f/8'], ['Rear dial L', '2"'], ['ISO (wheel ▶)', '100']], ['MODE', 'FRONT', 'REARL', 'W_RIGHT'],
    '2 s is just a starting point — set the shutter per scene (1–30 s; Bulb for longer). Daylight needs an ND: your 1–5 stop variable ND reaches ~1–2 s in shade. A dark X at full strength means back it off.', { preset: 'P8', dial: { mode: 'M', smq: 'Still' } }),
  hw('photo', S, 'Self-timer', [['Drive (wheel ◀)', 'Self-timer(Single): 2 Sec']], ['W_LEFT', 'WHEEL'],
    'Back from Focus Bracket to the 2-second timer.', { preset: 'P8', screen: 'drive', driveTo: 'Self-timer(Single): 2 Sec' }),
  menu('photo', S, 'Focus', 'AF/MF', 'Focus Mode', [['Focus Mode', 'MF']],
    'Focus once in AF (or by hand with the magnifier), then leave it. AF hunts in the dark and through ND filters.', { preset: 'P8' }),
  menu('photo', S, 'Shooting', 'Image Quality/Rec', 'Long Exposure NR', [['Long Exposure NR', 'Off']],
    'On would take a second black frame after every shot and double the wait. Clean up in post instead.', { preset: 'P8' }),
  reg('photo', S, 'P8'),

  hw('photo', S, 'Astro · dials', [['Front dial', 'f/2.8'], ['Rear dial L', '10"'], ['ISO (wheel ▶)', '3200']], ['FRONT', 'REARL', 'W_RIGHT'],
    '10 s at 24 mm keeps stars as dots on 66 MP. Focus: magnify a bright star and turn the ring until it\'s smallest — the GM II has no hard infinity stop.', { preset: 'P6' }),
  menu('photo', S, 'Focus', 'Subject Recognition', 'Recognition Target', [['Subject Recog in AF', 'Off']],
    'Nothing to recognize in MF.', { preset: 'P6', check: true }),
  reg('photo', S, 'P6'),

  /* ---------- 3. Video presets: SCine60 → Log60 → Wild60 → Slow120 → DG30 → 8K30 ---------- */
  hw('video', M, 'Switch to Movie', [['Still/Movie dial', 'Movie'], ['Mode dial', 'M']], ['SMQ', 'MODE'],
    'Every video preset is built from M. Leave the dial there.', { dial: { mode: 'M', smq: 'Movie' } }),
  menu('video', M, 'Shooting', 'File', 'File Settings', [['File Name Format', 'Title'], ['Title Name Settings', 'JL6_']],
    'Clips become JL6_0001.MP4.'),
  menu('video', M, 'Shooting', 'Shooting Mode', 'Exposure Ctrl Type', [['Exposure Ctrl Type', 'Flexible Exp. Mode']],
    'Lets aperture, shutter and ISO each be auto or manual.'),
  menu('video', M, 'Shooting', 'Audio Recording', 'Audio Rec Level', [['Audio Rec Level', '3 (low)']],
    'Insta360 receiver in MIC, set to Stereo: TX1 (you) left, TX2 (ambience or guest) right. Turn on internal 32-bit recording on both transmitters as backup; noise cancel off unless it\'s loud. Set volume on the receiver; aim for speech peaks near −12 dB. The MKE 200 stays in the bag as a no-battery backup.'),
  menu('video', M, 'Shooting', 'Image Quality/Rec', 'Proxy Settings', [['Proxy Recording', 'Off']],
    'Usually already off — check. Resolve makes better proxies (Quarter, ProRes Proxy) that play smoothly in big grids and work for 120p.', { check: true }),
  menu('video', M, 'Exposure/Color', 'Zebra Display', 'Zebra Display', [['Zebra Display', 'Off']],
    'Usually already off — check. Off in every preset for now; it\'s in My Menu if you want it.', { check: true }),
  menu('video', M, 'Exposure/Color', 'Exposure', 'ISO', [['ISO', 'ISO AUTO'], ['Maximum', '12800']],
    'S-Log3 raises the lowest ISO automatically.'),
  menu('video', M, 'Exposure/Color', 'Exposure', 'Auto/Manual Swt. Set.', [['Av Auto/Manual Switch', 'Manual'], ['Tv Auto/Manual Switch', 'Manual'], ['ISO Auto/Manual Set', 'Auto']],
    'You set aperture + shutter; ISO follows the light. Hold C4 to hand the shutter to the camera in an emergency.'),

  menu('video', M, 'Shooting', 'Image Quality/Rec', '▸ File Format', [['File Format', 'XAVC HS 4K']],
    'H.265: half the size of H.264 at the same quality. Your M4 Pro decodes it in hardware.', { preset: 'V6' }),
  menu('video', M, 'Shooting', 'Image Quality/Rec', 'Movie Settings', [['Rec Frame Rate', '60p'], ['Record Setting', '100M 4:2:2 10bit']],
    'About 45 GB per hour.', { preset: 'V6' }),
  menu('video', M, 'Exposure/Color', 'Color/Tone', 'Picture Profile', [['Picture Profile', 'PP11 (S-Cinetone)']],
    'Finished color straight out of camera — Shot Marks here become Motion Photos that look right.', { preset: 'V6' }),
  hw('video', M, 'SCine60 · exposure', [['Front dial', 'f/4'], ['Control wheel', '1/125'], ['ISO', 'Auto']], ['FRONT', 'WHEEL'],
    '1/125 at 60p ≈ 180° shutter — natural motion blur.', { preset: 'V6' }),
  menu('video', M, 'Focus', 'Focus Area', 'Focus Area', [['Focus Area', 'Wide']],
    'Tap the screen to track something specific.', { preset: 'V6' }),
  menu('video', M, 'Focus', 'Subject Recognition', 'Recognition Target', [['Recognition Target', 'Auto']], '', { preset: 'V6' }),
  reg('video', M, 'V6'),

  menu('video', M, 'Shooting', 'Image Quality/Rec', 'Log Shooting Setting', [['Log Shooting', 'On (Flexible ISO)'], ['Color Gamut', 'S-Gamut3.Cine']],
    'Your main footage. Turning Log on switches Picture Profile off by itself.', { preset: 'V1' }),
  menu('video', M, 'Exposure/Color', 'Color/Tone', 'Select LUT', [['Select LUT', 's709']],
    'What the screen shows while you record Log.', { preset: 'V1' }),
  menu('video', M, 'Setup', 'Display Option', 'Display LUT', [['Display LUT', 'On']],
    'Normal-looking picture on screen; the file stays flat for grading.', { preset: 'V1' }),
  reg('video', M, 'V1'),

  hw('video', M, 'Wild60 · aperture', [['Front dial', 'f/4.5']], ['FRONT'], 'Matches the 100–400 wide open.', { preset: 'V5' }),
  menu('video', M, 'Focus', 'Focus Area', 'Focus Area', [['Focus Area', 'Zone']], 'Easier to keep a moving animal inside.', { preset: 'V5' }),
  menu('video', M, 'Focus', 'Subject Recognition', 'Recognition Target', [['Recognition Target', 'Animal/Bird']], '', { preset: 'V5' }),
  reg('video', M, 'V5'),

  menu('video', M, 'Shooting', 'Image Quality/Rec', 'Movie Settings', [['Rec Frame Rate', '120p'], ['Record Setting', '280M 4:2:2 10bit']],
    'Normal Movie mode, not S&Q — keeps sound (it won\'t be usable once slowed). In Resolve: 1/4 speed on a 30p timeline, 1/5 on 24p. About 2.1 GB per minute — CFexpress only.', { preset: 'V2' }),
  menu('video', M, 'Shooting', 'Image Quality/Rec', '4K angle of view Priority', [['4K angle of view Priority', 'On']],
    'Full width, no crop — but part of the noise reduction turns off. In the dark, switch it Off (1.1× crop, cleaner).', { preset: 'V2' }),
  hw('video', M, 'Slow120 · shutter', [['Control wheel', '1/250']], ['WHEEL'], '180° at 120p — two stops less light than 30p. Outdoors in sun you\'ll need the ND and about f/5.6.', { preset: 'V2' }),
  reg('video', M, 'V2'),

  menu('video', M, 'Shooting', 'Image Quality/Rec', '▸ File Format', [['File Format', 'XAVC S 4K']],
    'Dual Gain needs 30p, which the HS format doesn\'t offer.', { preset: 'V4' }),
  menu('video', M, 'Shooting', 'Image Quality/Rec', 'Movie Settings', [['Rec Frame Rate', '30p'], ['Record Setting', '140M 4:2:2 10bit']], '', { preset: 'V4' }),
  menu('video', M, 'Shooting', 'Image Quality/Rec', '4K angle of view Priority', [['4K angle of view Priority', 'Off']], 'Back to default.', { preset: 'V4' }),
  menu('video', M, 'Exposure/Color', 'Exposure', 'Dual Gain Shooting', [['Dual Gain Shooting', 'On']],
    'Cleaner shadows and more dynamic range, but about double the readout time — slow camera moves only. Also good for night.', { preset: 'V4' }),
  hw('video', M, 'DG30 · exposure', [['Front dial', 'f/4'], ['Control wheel', '1/60']], ['FRONT', 'WHEEL'], '180° at 30p.', { preset: 'V4' }),
  menu('video', M, 'Focus', 'Focus Area', 'Focus Area', [['Focus Area', 'Wide']], '', { preset: 'V4' }),
  menu('video', M, 'Focus', 'Subject Recognition', 'Recognition Target', [['Recognition Target', 'Auto']], '', { preset: 'V4' }),
  reg('video', M, 'V4'),

  menu('video', M, 'Exposure/Color', 'Exposure', 'Dual Gain Shooting', [['Dual Gain Shooting', 'Off']],
    'Turn off first — 8K can\'t use it.', { preset: 'V3' }),
  menu('video', M, 'Shooting', 'Image Quality/Rec', '▸ File Format', [['File Format', 'XAVC HS 8K']], '1.2× crop: the 24–70 frames like 29–84 mm. CFexpress only.', { preset: 'V3' }),
  menu('video', M, 'Shooting', 'Image Quality/Rec', 'Movie Settings', [['Rec Frame Rate', '30p'], ['Record Setting', '260M 4:2:2 10bit']],
    'About 120 GB per hour. Slower readout than 4K — pan gently. Edit with Resolve proxies.', { preset: 'V3' }),
  reg('video', M, 'V3'),

  /* ---------- 4. Finish ---------- */
  hw('finish', S, 'Back to everyday', [['Still/Movie dial', 'Still'], ['Mode dial', 'A (not 1 or 2)']], ['SMQ', 'MODE'],
    'The backup can only be saved outside a preset.', { dial: { mode: 'A', smq: 'Still' } }),
  menu('finish', S, 'Focus', 'AF/MF', 'Focus Mode', [['Focus Mode', 'AF-C']],
    'The last photo preset left the live camera in MF. Back to AF-C so P/A/S/M behave normally.'),
  menu('finish', S, 'Setup', 'Reset/Save Settings', 'Save/Load Settings', [['Save/Load Settings', 'Save → Save New'], ['Card', 'Slot 1']],
    'Saves every preset to the card. Copy the file to your Mac. Copyright info is not included.'),
  { kind: 'test', phase: 'finish', mode: S, title: 'Test each preset',
    set: [['Mode dial 1 / 2', 'Still → Everyday / Portrait'], ['✱ + C3', 'Wild15 → Wild30 → Tripod → Astro → Stack → LongExp'], ['Movie dial + 1 / 2', 'Log60 / Slow120'], ['Movie ✱', 'MENU → Shoot Mode → MR3–MR6'], ['Check', 'File, drive, shutter, focus, profile'], ['Shot Mark', 'Record 10 s in SCine60, press C3'], ['Motion Photo test', 'Import one S-Log3 and one SCine60 Shot Mark with Creators\' App']],
    ctrls: ['MODE', 'SMQ', 'C3'], why: 'If something didn\'t stick in a preset, it\'s a shared setting — note it in Find › Notes.', dial: { mode: '1', smq: 'Still' } },
];
STEPS.forEach((s, i) => { s.id = i; });
