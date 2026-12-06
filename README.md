# VELOCITY UNLIMITED — v1.0 browser racing build

An original single-player open-world simcade racer built with HTML, CSS, ES modules, Web Audio and WebGL 2. Three.js 0.160.1 is loaded from a pinned CDN when reachable; the included dependency-free WebGL 2 renderer is the automatic fallback. To force the local renderer, append `?local` to the URL. No mandatory game server, account, paid asset or backend is needed. The game is a first playable implementation of the requested specification, not a feature-complete AAA title.

## Launch

**GitHub Pages:** Extract the ZIP, put the contents (not an extra enclosing directory) into the repository root, and commit. In repository Settings → Pages, select Deploy from a branch, then the main branch and `/ (root)`. Open the URL GitHub provides once it has published. All local paths are relative. Do not upload the ZIP itself as the only repository file.

**Local development:** Serve the folder over HTTP, e.g. `npx serve .` or `python -m http.server 8000` and visit `http://localhost:8000`. Python is optional and is only an example of a development file server, not a game dependency. Double-clicking index.html with file:// is not supported because ES module and JSON loading require an HTTP origin. Use a modern browser with WebGL 2 and hardware acceleration enabled. The service worker caches the local game after a successful visit; offline availability depends on browser cache policy. The fallback does not require the CDN.

## Controls

| Key | Action |
|---|---|
| W / Up | Accelerate |
| S / Down | Brake / reverse |
| A / D or Left / Right | Steer |
| Space | Handbrake / drift |
| E / Q | Shift up / down in manual mode |
| C | Cycle six cameras |
| Mouse drag | Orbit chase or photo camera |
| Mouse wheel | Adjust camera distance manually |
| R | Reset to nearest road |
| T (hold) | Rewind recent free-roam vehicle states |
| M | World map |
| G | Garage |
| P | Photo mode |
| N | Next imported music track |
| Esc | Festival hub / resume / exit test drive |

Gamepad left stick, right trigger, left trigger and A/Cross are mapped to steer, throttle, brake and handbrake using the browser standard Gamepad API. Keyboard is the primary tested-by-code input path.

## Included systems

- 6 × 6 km procedural map with a festival city, highway, loop circuit, desert trail, ridge pass, coastal road, airfield, trees and mountain scenery. 12 road segments/routes; chunked rendering and distance culling.
- Ten original fictional vehicles defined in `data/vehicles.json`, with parameterized procedural body geometry, windows, lights, grille, wheels and optional rear wings. Three free starter options. These are not licensed replicas or high-fidelity GLB models.
- Simcade velocity, grip, lateral slip, steering, torque-based acceleration, braking, reverse, surface and weather grip, handbrake, different performance values and basic stability assistance. Fixed 60 Hz simulation. Simplified physics, not independent suspension or a tire simulator.
- Six races with AI drivers, countdowns, checkpoints, standings, finish rewards and best times. Civilian traffic follows road paths. AI uses simplified steering and physics; no advanced overtaking or difficulty tiers.
- Credits, XP, driver levels, road discovery, skill chains, garage, buying and selling cars, test drives, paint, optional spoilers and five power stages.
- Six camera modes, mouse orbit and manual zoom, free-roam rewind, overview/minimap with waypoint marker, photo capture PNG. No speed- or G-force-driven darkening or auto zoom. GPS marker is not a routed navigation system.
- Time of day and four weather presets affect lighting/fog and grip; rain/snow particles and wet-surface shaders are not included. Engine audio synthesized by Web Audio; import your own audio files through the radio menu. No tracks bundled. Music selection lasts for the browser session.
- LocalStorage saves, JSON import/export, adjustable graphics resolution, weather, time, FOV, volume, transmission, assists and traffic. PWA manifest and versioned service worker.

## Known scope and limitations

This version does not contain 30 licensed car models, the requested 100 km² world, full PBR texture assets, advanced suspension/gear simulation, building/destructible collision physics, cockpit interiors, multiplayer, battle royale, livery editor, full tuning telemetry, dynamic seasons, festival story campaign, custom event editor, barn finds, full replay editor, detailed damage, or hundreds of events. It uses procedural scenery and simplified vehicle geometry. Frame rate depends on hardware; 60 FPS is a target, not a measured guarantee. Three.js CDN availability varies; the local renderer is included for resilience. Some long circuit checkpoints are simplified and AI can cut corners. A modern dedicated browser playtest is recommended before publishing.

## Testing

All JS modules passed Node syntax checks. Node simulation checks verified world and vehicle geometry contain finite numbers, acceleration, braking and steering, and database/route counts. Chromium navigation in the build environment was blocked by administrator policy, so actual browser rendering, menus, CDN loading, save reload and full races could not be end-to-end verified. See `tests/smoke.mjs` for reproducible simulation checks.

## Assets and licensing

All included geometry, UI, SVG and engine sounds are generated from original code. Fictional vehicle names and branding are used instead of proprietary game content. No Forza models, textures, logos or audio are included. Three.js is an external optional MIT-licensed dependency from jsDelivr (`https://threejs.org/`, `https://github.com/mrdoob/three.js/blob/dev/LICENSE`). User-imported music stays local; only use music you have permission to use.
