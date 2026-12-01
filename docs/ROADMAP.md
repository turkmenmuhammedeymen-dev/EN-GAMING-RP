# Development Roadmap

## Phase 0 — Foundation
- [x] Create project brief, architecture and setup instructions
- [x] Add first PlayCanvas bootstrap prototype (source committed; editor run not verified)
- [x] Add a root browser entry page using the PlayCanvas engine
- [ ] Deploy the static page with GitHub Pages and verify its public URL
- [ ] Import/sync source into the separate PlayCanvas Editor project
- [ ] Confirm both browser runtime and editor scene launch without console errors

## Phase 1 — Vertical slice
- [x] Add an experimental AABB collision controller (not integrated or tested in scene)
- [x] Add an arcade vehicle controller prototype (not integrated or tested in scene)
- [x] Add an NPC patrol/interaction prototype (not integrated or tested in scene)
- [x] Add approximate building AABB blocking in browser runtime
- [ ] Integrate one movement controller and validate collisions in the PlayCanvas Editor
- [ ] Add camera collision and polish touch controls
- [ ] Build one detailed small city district
- [ ] Complete one roleplay activity
- [ ] Add and test local prototype save/load
- [ ] Import a consistent first asset set: road, modular building, street prop, player, one car
- [ ] Build one enterable shop and one small interior

## Phase 2 — World systems
- [x] Add distance-based district visibility prototype (not asset streaming; not tested)
- [ ] Implement actual asset streaming, spawn management and memory budgets
- [ ] Optimize buildings, roads, props and lighting
- [x] Add a basic NPC greeting interaction
- [ ] Add NPC navigation, schedules, dialogue and tested quest interactions
- [x] Add a basic arcade vehicle entry/exit prototype
- [ ] Add rigid-body vehicle physics, traffic and collision tests
- [ ] Add audio zones and accessibility settings
- [ ] Add reusable shop, home, dealership and garage templates
- [ ] Expand the city with modular district kits and interior loading

## Phase 3 — Online foundation
- [x] Add a minimal authoritative WebSocket movement server source prototype (not deployed or client-connected)
- [x] Connect browser prototype to Back4App Cloud Functions for saved state/chat/jobs
- [x] Add polling-based nearby-player snapshots
- [ ] Deploy Back4App Cloud Code and verify client connectivity
- [ ] Add a dedicated authoritative realtime server and deploy behind HTTPS/WSS
- [ ] Add authentication and session lifecycle
- [x] Add Back4App Cloud Code source for profiles, player state, chat, jobs and vehicle state
- [ ] Deploy Cloud Code and verify automatic Parse class/field creation
- [ ] Add server-authoritative movement validation and production account lifecycle
- [ ] Add moderation, reporting, rate limits and backups
- [ ] Run load, latency, reconnect and abuse tests

## Phase 4 — Production readiness
- [ ] Android browser performance pass
- [ ] Desktop browser compatibility pass
- [ ] Verify GitHub Pages workflow and live browser build
- [ ] Security and privacy review
- [ ] Closed playtest and bug triage
- [ ] Public release only after stability checks

## Asset and legal policy
See [Asset Catalog & Acquisition Plan](ASSET_CATALOG_AND_ACQUISITION.md) and [PlayCanvas World Build Plan](PLAYCANVAS_WORLD_BUILD_PLAN.md). Production assets must have verified source/licence records and pass import, scale, performance and device tests. Do not mark an asset acquired or integrated until it is actually in the PlayCanvas project and verified.

**Status rule:** a source file is not a finished game feature. A checkbox for integration, deployment or testing is completed only after that exact work has been performed and verified.
