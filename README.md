# α7R VI Setup

A step-by-step setup guide for a Sony α7R VI, shown on a virtual camera. Open `dist/index.html` in any browser (Mac or Windows). No install, works offline. Progress is saved in the browser.

## Sections

- **Setup** — four phases: Basics → Photo presets → Video presets → Finish. Each step shows the exact menu on the camera's screen, numbers the buttons to press (1 MENU, 2 wheel, 3 center), and lists the values to set. Steps follow the physical menu order so you never jump back and forth.
- **My camera** — the finished result: every MR preset with its settings, how to recall it, "Which preset?" by situation, and the settings shared by every preset.
- **Buttons** — tap any button or dial on the drawing to see what it does in Still and in Movie.
- **Find** — search any menu item, button or preset and see where it lives. "Follow a list" turns a pasted list (`Focus Area = Zone`) into the same step-by-step view, sorted in menu order.

## Preset library

| MR | Still | Movie |
|---|---|---|
| 1 | Everyday | Log60 |
| 2 | WildFast | Wild60 |
| 3 | Tripod | Cine60 |
| 4 | Portrait | Slow120 |
| 5 | (astro, reserved) | Log8K |
| 6 | WildHQ | DG30 |

## Develop

```sh
node tools/check.cjs     # every step points at a real menu item
python3 tools/build.py   # inline src/ into dist/index.html
```

`src/tree.js` is the menu tree (from Sony's ILCE-7RM6 Help Guide menu list). `src/data.js` holds presets, buttons and steps. `src/camera.js` places the camera images, button rings and screens. `src/app.js` is the interface.

Camera images live in `assets-src/` (`rear.png`, `top.png`, `mode-dial.png`, `coords.json` with every control's pixel position). After changing them run `python3 tools/assets.py` (needs Pillow) to regenerate `src/assets.js`, then build.

## Limits

The camera images are cleaned-up product photos; the mode dial is a separate layer that rotates. Menu group order follows Sony's published list; page counters and a few option lists are approximate. What each MR actually recalls should be checked on the camera (Setup → Finish → Test each preset).

Independent project; not affiliated with Sony. The camera images are based on Sony product photos — confirm usage rights before publishing the repo.
