# EN GAMING RP

A browser-first, modern 3D open-world roleplay game prototype built with PlayCanvas.

> **Current status:** foundation / prototype stage. This repository contains project documentation and a PlayCanvas starter script. It is not yet a complete game, and online multiplayer, persistence, vehicles, NPC systems, and production art are not implemented.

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
- **Multiplayer (later):** authoritative server, validated player state, persistence, rate limits and abuse prevention

## Repository layout
```
docs/
  GAME_DESIGN.md
  TECHNICAL_ARCHITECTURE.md
  ROADMAP.md
  PLAYCANVAS_SETUP.md
playcanvas/
  scripts/
    en-gaming-rp-bootstrap.js
```

## First prototype
The bootstrap script procedurally creates a simple test environment, player capsule, follow camera, basic movement, and a small HUD. It is deliberately a **prototype**, not final realistic art.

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
- Do not commit credentials, API keys, private player data, or secrets.
- Do not claim multiplayer or persistence works until server integration and tests prove it.
- Optimize for mobile memory, draw calls, asset size, and network use.

## Status checklist
- [x] Project vision and initial architecture documented
- [x] PlayCanvas setup guide
- [x] Procedural city/player prototype script
- [ ] Import and run the script in the PlayCanvas project
- [ ] Replace blockout geometry with optimized art assets
- [ ] Add collision-aware character controller and interaction system
- [ ] Add vehicles and traffic in a separate tested milestone
- [ ] Add NPC schedules and roleplay interactions
- [ ] Add server-authoritative multiplayer and persistence
- [ ] Add mobile performance and accessibility testing

## License
No license has been selected yet. All rights remain with their respective owners until a license is explicitly chosen.
