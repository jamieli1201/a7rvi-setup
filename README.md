# α7R VI Setup

My Sony α7R VI, set up once, the right way, and written down so I never have to think about it again.

**Open it:** https://jamieli1201.github.io/a7rvi-setup/ (or download `dist/index.html` and open it in any browser; it works offline).

## Why this exists

The α7R VI has hundreds of menu items spread over eight tabs, two separate memory banks (Still and Movie), and ten memory-recall slots in each. Remembering which settings go where, in which preset, and in what order to save them is a pain in the ass. Doing it again after a firmware update or a factory reset is worse. And looking it up in the field, while the animal walks away, is not an option.

So instead of keeping it in my head, I put it here:

- **One pass from factory reset.** Every step follows the camera's physical menu order, so you never jump back and forth between tabs. Shared settings come first, then each preset is built from the one before it with the fewest changes.
- **Nothing to configure in the field.** Every situation I shoot has a preset. Turn the dial, or press one button, and the camera is ready.
- **It shows the real camera.** Each step draws the menu inside the camera's own screen and numbers the buttons to press.
- **Every choice has a reason.** Each step says why, so future me can tell a deliberate choice from a default.

It is built around my camera, my lens (24-70 GM II) and the way I shoot: travel, wildlife, landscapes, the occasional portrait, and S-Log3 video graded in DaVinci Resolve. If you shoot differently, the structure still works; the values are mine.

## What's inside

- **Setup**: four phases (Basics → Photo presets → Video presets → Finish), 105 steps. Progress is saved in your browser.
- **My camera**: the finished result. Every preset with its settings, how to recall it, "Which preset?" by situation, and the settings every preset shares.
- **Buttons**: tap any button or dial to see what it does in Still and in Movie.
- **Find**: search any menu item, button or preset. "Follow a list" turns a pasted list of settings (`Focus Area = Zone`) into the same step-by-step view, sorted into menu order.

## My presets

Dial 1 and 2 recall MR1 and MR2 directly. Everything else lives on ✱: in Still, C3 steps to the next preset.

| MR | Still | What for | Movie | What for |
|---|---|---|---|---|
| 1 | **Everyday** | A f/4, HEIF only | **Log60** | 4K60 S-Log3, main footage |
| 2 | **Portrait** | f/2.8, HQ RAW, Portrait look | **Slow120** | 4K120, full width, slow motion with sound |
| 3 | **Wild15** | 15 fps HQ RAW, still animals | **8K30-1.2x** | 8K for detail and reframing |
| 4 | **Wild30** | 30 fps, animals on the move | **DG30** | Dual Gain, sunsets and night |
| 5 | **Tripod** | f/8, ISO 100, 2 s timer | **Wild60** | 4K60 with animal tracking |
| 6 | **Astro** | f/2.8, 10 s, ISO 3200, MF | **SCine60** | S-Cinetone, ready to share; Shot Marks → Motion Photos |
| 7 | **Stack** | f/6.3, focus bracket for focus stacking | | |
| 8 | **LongExp** | Waterfalls, light trails, MF | | |

A few decisions that shape everything:

- **AF-C everywhere**, half-press to focus. MF only where AF can't work (stars, long exposures).
- **Mechanical shutter by default**, electronic only for animal bursts.
- **HEIF instead of JPEG**: 10-bit, smaller files.
- **Video exposure**: Flexible Exposure, shutter at 180°, aperture set by me, ISO auto.
- **No zebras and no in-camera proxies**: Resolve makes better proxies (Quarter, ProRes Proxy) that also work for 120p and large multi-clip grids.
- **Audio**: Insta360 wireless receiver in stereo (one mic per channel); the transmitters record 32-bit float as backup.

## Develop

```sh
node tools/check.cjs     # every step points at a real menu item, every preset is saved
python3 tools/build.py   # inline src/ into dist/index.html
```

- `src/tree.js`: the menu tree (from Sony's ILCE-7RM6 Help Guide).
- `src/data.js`: presets, buttons, steps.
- `src/camera.js`: camera images, button rings, screens.
- `src/app.js`: the interface.
- `assets-src/`: camera images and every control's pixel position. After changing them, run `python3 tools/assets.py` (needs Pillow).

## Limits

- Menu group order follows Sony's published list; page counters and some option lists are approximate.
- Which settings an MR actually saves should be confirmed on the camera (Setup → Finish → Test each preset).

Independent project. Not affiliated with or endorsed by Sony.
