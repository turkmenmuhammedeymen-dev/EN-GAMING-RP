# EN GAMING RP

A browser-first 3D open-world roleplay prototype. The root game page is now a standalone **Babylon.js** application; it no longer requires the PlayCanvas editor or a local Node.js installation.

> **Current implementation status:** the browser page procedurally creates a large grid-based city, roads, placeholder high-rise buildings, central services, a controllable character, a vehicle loader configured for a licensed detailed Executive Sedan GLB plus limousine and luxury SUV display models at the dealership, NPC guide, interaction points, a discovery objective, orbit camera, approximate cockpit camera, touch controls and local browser save. Back4App login/bootstrap/chat are optional integrations. This is still a prototype, not a finished realistic open-world game.

## Play in a browser

Open the GitHub Pages deployment after Pages is enabled for this repository. The game is served from the root `index.html`. Babylon.js is loaded from its public CDN; no editor or local build step is required.

## Controls

- **WASD / arrow keys:** walk or drive
- **Mouse drag:** rotate the third-person camera
- **E:** enter/exit the nearby vehicle or interact with nearby NPC/services
- **C:** toggle camera distance / approximate driver view
- **Mobile:** on-screen directional controls
- **Save:** stores the current position and basic progress in this browser's local storage

## Current game systems

- Procedural city blocks, roads, lane markings, buildings and service locations
- Character movement and simple building-boundary blocking
- Basic arcade-style sedan movement with steering and wheel rotation
- Third-person orbit camera and a simple close driver-camera mode
- Guide NPC with a first discovery interaction
- Market, bank, hospital and vehicle-dealership locations with prototype interaction messages
- A simple city-exploration objective
- Local save/load in the current browser
- Optional Back4App anonymous session/bootstrap and chat when Cloud Code is deployed and reachable

## Important limitations — not complete yet

- The city and character still use procedural placeholder geometry. The vehicle code attempts to load a detailed Executive Sedan plus two dealership display models (Luxury Limousine and Luxury SUV); their successful browser loads are not yet verified, and the player car keeps a simple fallback if the remote sedan cannot be fetched.
- The vehicle is not a full rigid-body simulation; suspension, tire grip, damage and realistic handling are not implemented.
- The driver camera is still an approximation. The selected sedan asset includes a detailed cabin, but the in-game camera fit and wheel steering still need browser verification.
- Shops and dealership are interaction placeholders: there is no inventory, purchasing, economy or enterable interior system yet.
- NPC behavior is a simple guide animation; there is no complete mission tree, pedestrian AI or traffic AI.
- Local browser save is not cloud persistence. Online multiplayer synchronization is not currently implemented in this page.
- Back4App chat/bootstrap depends on deployment and configuration; it is not evidence that the whole game is online.
- Real-device mobile performance, accessibility and browser compatibility still need testing.

## Technology

- **3D runtime:** Babylon.js (browser CDN)
- **Game code:** vanilla JavaScript in `index.html`
- **Hosting:** GitHub Pages
- **Optional prototype backend:** Back4App Parse Cloud Code
- **Version control:** GitHub

GitHub stores the source and serves the static page; it is not itself a realtime multiplayer server. A dedicated hosted backend will be required for authoritative multiplayer, accounts, economy and shared world persistence.

## Repository structure

- `index.html` — browser game entry point and current Babylon.js prototype
- `config/back4app.js` — public Parse client configuration
- `back4app/cloud/main.js` — optional Back4App Cloud Code
- `docs/` — design, architecture, asset and migration notes
- `assets/` — asset documentation and provenance register
- `playcanvas/` — legacy PlayCanvas scripts retained for reference; they are not loaded by the current page
- `.github/workflows/browser-smoke.yml` — automated Chromium smoke test
- GitHub Pages — deployed through the repository's configured Pages branch workflow

## Assets and licensing

The vehicle loaders reference creator-hosted Executive Sedan, Luxury Limousine and Luxury SUV GLB files by vinish.dev (CC BY 4.0; attribution below). The models are not bundled in the repository yet, and browser tests must confirm that the host permits loading. The city, characters, buildings, interiors, street props, audio and environment assets still need to be selected, licence-checked, optimized and integrated.

## Back4App safety

The App ID and JavaScript Key in the browser configuration are public client identifiers. Never put a Back4App Master Key, admin credential or private secret in `index.html` or any browser-delivered file. Cloud Code must validate all client requests.

## Development principles

- Keep the game playable directly in a browser.
- Do not require the user to install Node.js or a desktop editor.
- Make changes in reversible branches and verify them with GitHub Actions.
- Distinguish implemented prototype behavior from production systems.
- Do not claim multiplayer, realistic physics or production assets are complete until they are implemented and tested.

## Status

- [x] Replace the root page's PlayCanvas runtime dependency with Babylon.js
- [x] Add a procedural city blockout, roads and named city service locations
- [x] Add basic character movement, building-boundary checks and touch controls
- [x] Add a basic vehicle, enter/exit interaction and simple driver camera
- [x] Add NPC guide, service interaction points and a discovery objective
- [x] Add local browser save/load
- [ ] Verify the new page in GitHub Pages and multiple browsers
- [x] Add loaders for the Executive Sedan, Luxury Limousine and Luxury SUV GLB assets and register CC BY 4.0 attribution
- [ ] Verify remote GLB loading for all three vehicles, model scale, wheel rotation and driver-camera fit in a real browser
- [ ] Replace procedural placeholder buildings and city props with licensed detailed environment assets
- [ ] Implement robust character/vehicle physics and traffic
- [ ] Implement real shop inventories, dealership purchasing and economy
- [ ] Implement full NPC dialogue, missions and pedestrian AI
- [ ] Implement hosted authoritative multiplayer and cloud persistence
- [ ] Test performance on real desktop and mobile devices

## Third-party asset credits

- **Executive Sedan**, **Luxury Limousine** and **Luxury SUV** by vinish.dev — https://vinish.dev/free-3d-models/realistic-cars/ — Creative Commons Attribution 4.0 (CC BY 4.0). The game loads `executive-sedan.glb`, `luxury-limousine.glb` and `luxury-suv.glb` from the creator's public model host. These are original, unbranded designs; see the source page for model details and licence.

## License

No project-wide licence has been selected. All rights remain with their respective owners until a licence is explicitly chosen.
