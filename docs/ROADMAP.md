# Development Roadmap

## Phase 0 — Browser foundation
- [x] Create project brief and technical architecture
- [x] Replace the root page's PlayCanvas dependency with a standalone Babylon.js browser runtime
- [x] Add a procedural city blockout, roads and named service buildings
- [x] Add basic character movement, collision-boundary checks and touch controls
- [x] Add basic sedan movement, enter/exit and camera mode
- [x] Add guide NPC, interaction points and a discovery objective
- [x] Add local browser save/load
- [ ] Run the page in GitHub Pages and verify browser console/runtime
- [ ] Test desktop and mobile browsers

## Phase 1 — Playable roleplay slice
- [ ] Replace blockout buildings, character and car with licensed optimized 3D assets
- [ ] Build enterable market and dealership interiors
- [ ] Implement inventory, vehicle purchase/ownership and garage
- [ ] Add complete dialogue, mission progression and server-validated rewards
- [ ] Add robust character collision and animation
- [ ] Add rigid-body vehicle physics, suspension and traffic
- [ ] Add sound, lighting polish and accessibility settings

## Phase 2 — Large world
- [ ] Implement district streaming, spawn management and memory budgets
- [ ] Add pedestrian navigation, schedules and traffic AI
- [ ] Expand the city with modular districts and interiors
- [ ] Profile and optimize on real Android and desktop devices

## Phase 3 — Online systems
- [ ] Deploy and verify Back4App Cloud Code if retained for account/chat services
- [ ] Implement a dedicated authoritative realtime server behind HTTPS/WSS
- [ ] Add account/session lifecycle, reconnect handling and server persistence
- [ ] Add server-authoritative economy, inventory and vehicle ownership
- [ ] Add moderation, reporting, rate limits, backups and abuse tests
- [ ] Run load, latency and reconnect tests

## Phase 4 — Release readiness
- [ ] Verify GitHub Pages deployment and public URL
- [ ] Complete desktop/mobile compatibility and performance passes
- [ ] Complete security and privacy review
- [ ] Run a closed playtest and resolve critical bugs
- [ ] Public release only after stability checks

## Status rule
A source file is not a finished game feature. A checkbox for integration, deployment or testing is completed only after that exact work has been performed and verified. The current procedural world is a prototype and is not yet a realistic production open world.
