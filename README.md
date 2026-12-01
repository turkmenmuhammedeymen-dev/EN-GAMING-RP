# EN GAMING RP

A browser-first, modern 3D open-world roleplay game prototype built with PlayCanvas.

> **Current status:** playable browser prototype source + Back4App Cloud Code source committed. The browser page creates a procedural PlayCanvas city and includes a basic player, approximate building collision, arcade vehicle, NPC greeting, courier marker, chat, saved player state and remote-player snapshots. This is not a production game; live server deployment, scene/editor import, robust physics, real asset streaming, authoritative multiplayer and device testing remain.

## Vision
- Modern, large-scale city roleplay world
- Third-person exploration and character movement
- Browser delivery for desktop and mobile
- Single-player foundation first; online multiplayer designed as a later server-authoritative phase
- Performance-aware art and world streaming

## Technology direction
- **Engine:** PlayCanvas (web editor and WebGL/WebGPU runtime)
- **Gameplay:** JavaScript PlayCanvas scripts
- **Input:** keyboard/mouse plus touch-friendly controls
- **Version control:** GitHub
- **Backend:** Back4App Parse Cloud Code + database for prototype profiles, player state, chat, jobs and vehicle snapshots
- **Multiplayer prototype:** polling-based nearby-player snapshots; not a production authoritative realtime server

## Repository layout
```
index.html
config/
  back4app.js
back4app/
  cloud/
    main.js
back4app/README.md
docs/
  GAME_DESIGN.md
  TECHNICAL_ARCHITECTURE.md
  ROADMAP.md
  PLAYCANVAS_SETUP.md
  ASSET_CATALOG_AND_ACQUISITION.md
  PLAYCANVAS_WORLD_BUILD_PLAN.md
  ROSEBUD_AI_BUILD_PROMPT.md
assets/
  README.md
  manifest/
    asset-register.csv
playcanvas/
  scripts/
    en-gaming-rp-bootstrap.js
    en-grp-world-collision.js
    en-grp-vehicle.js
    en-grp-npc.js
    en-grp-district-streamer.js
.github/workflows/pages.yml
```

## Asset production plan
The existing city art is greybox/procedural placeholder geometry. Production buildings, vehicle models, character models, interiors, street props, audio and environment art have **not** yet been acquired or imported.

- [Asset catalog, required categories, legal sources and licence rules](docs/ASSET_CATALOG_AND_ACQUISITION.md)
- [PlayCanvas folder layout, import process and world assembly sequence](docs/PLAYCANVAS_WORLD_BUILD_PLAN.md)
- [Rosebud AI master prompt and staged follow-up tasks](docs/ROSEBUD_AI_BUILD_PROMPT.md)
- [Asset provenance register template](assets/README.md)

The initial plan is free-first: Poly Haven and ambientCG for realistic PBR materials/props/HDRIs; Kenney and the PlayCanvas Asset Store for appropriate game-ready props and prototypes. Each individual asset must pass licence, scale, format, performance and visual-style checks. No paid purchases are authorized or required for the first playable slice.

## Browser game page
The repository includes a root `index.html` that loads the PlayCanvas engine in the browser and builds a procedural city prototype. It includes desktop/touch movement, approximate AABB building blocking, a basic arcade car, one NPC interaction, a courier drop-off objective, Back4App login/chat/player-state storage, and polling snapshots for nearby players. This is a prototype: vehicle handling is not rigid-body physics, NPCs do not have full quest AI, and remote movement is not authoritative.

## Back4App
Deploy `back4app/cloud/main.js` in the Back4App Cloud Code panel. On the first `gameBootstrap` call, it seeds the world and starter jobs; Parse creates the required classes and fields when records are saved. See `back4app/README.md`. The App ID and JavaScript Key are public client identifiers; never put the Master Key in the browser or repository.

### Add it to PlayCanvas
1. Open the EN GAMING RP project in the PlayCanvas Editor.
2. In **Assets**, create a JavaScript asset named `en-gaming-rp-bootstrap.js`.
3. Paste the contents of `playcanvas/scripts/en-gaming-rp-bootstrap.js`.
4. Create a Script Component on the root entity (or an empty entity named `GameBootstrap`).
5. Add the script asset and select the script name `enGamingRpBootstrap`.
6. Save and press **Launch**. See `docs/PLAYCANVAS_SETUP.md` for details and troubleshooting.

## Controls
- Desktop: WASD / arrow keys to move; mouse is not required for the prototype camera.
- Mobile: on-screen directional buttons.
- The prototype has no combat or weapon mechanics.

## Development principles
- Keep the game playable in a browser; avoid requiring a local editor install.
- Build and test in small, reversible increments.
- Do not commit Master Keys, server secrets, private player data, or admin credentials. The browser App ID and JavaScript Key are public client identifiers.
- Do not claim multiplayer or persistence works until server integration and tests prove it.
- Optimize for mobile memory, draw calls, asset size, and network use.

## Status checklist
- [x] Project vision and initial architecture documented
- [x] PlayCanvas setup guide
- [x] Procedural city/player prototype script
- [x] Add a standalone browser entry page using the PlayCanvas engine
- [x] Add Back4App Cloud Code source for automatic prototype data classes
- [x] Add prototype profile, player state, chat, jobs and vehicle persistence functions
- [x] Add basic building blocking, arcade vehicle, NPC greeting and courier objective
- [x] Add polling-based nearby-player snapshots
- [x] Add detailed asset catalog and legal acquisition policy
- [x] Add PlayCanvas world assembly/import plan
- [ ] Acquire and import approved production assets
- [ ] Deploy Back4App Cloud Code and verify database class creation
- [ ] Enable GitHub Pages in repository settings and verify the deployment URL
- [ ] Import/sync the source into the PlayCanvas Editor project (separate editor scene)
- [ ] Replace blockout geometry with optimized production assets
- [ ] Implement rigid-body character and vehicle physics
- [ ] Build complete NPC dialogue, quest progression and economy validation
- [ ] Implement real asset streaming and memory budgets
- [ ] Upgrade multiplayer to authoritative realtime sessions with reconnect handling
- [ ] Run Android and desktop browser tests

## License
No license has been selected yet. All rights remain with their respective owners until a license is explicitly chosen.
