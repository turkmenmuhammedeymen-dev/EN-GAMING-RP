# Development Roadmap

## Phase 0 — Foundation
- [x] Create project brief, architecture and setup instructions
- [x] Add first PlayCanvas bootstrap prototype (source committed; editor run not verified)
- [ ] Import script into the PlayCanvas Editor
- [ ] Confirm the scene launches without console errors

## Phase 1 — Vertical slice
- [x] Add an experimental AABB collision controller (not integrated or tested in scene)
- [x] Add an arcade vehicle controller prototype (not integrated or tested in scene)
- [x] Add an NPC patrol/interaction prototype (not integrated or tested in scene)
- [ ] Integrate one movement controller and validate collisions in PlayCanvas
- [ ] Add camera collision and polish touch controls
- [ ] Build one detailed small city district
- [ ] Complete one roleplay activity
- [ ] Add and test local prototype save/load

## Phase 2 — World systems
- [x] Add distance-based district visibility prototype (not asset streaming; not tested)
- [ ] Implement actual asset streaming, spawn management and memory budgets
- [ ] Optimize buildings, roads, props and lighting
- [ ] Add NPC navigation, schedules and tested interactions
- [ ] Add vehicle physics, entry/exit, traffic and collision tests
- [ ] Add audio zones and accessibility settings

## Phase 3 — Online foundation
- [x] Add a minimal authoritative WebSocket movement server source prototype (not deployed or client-connected)
- [ ] Connect PlayCanvas client to the server
- [ ] Deploy behind HTTPS/WSS
- [ ] Add authentication and session lifecycle
- [ ] Add persistent profiles and validated character state
- [ ] Add moderation, reporting, rate limits and backups
- [ ] Run load, latency, reconnect and abuse tests

## Phase 4 — Production readiness
- [ ] Android browser performance pass
- [ ] Desktop browser compatibility pass
- [ ] Security and privacy review
- [ ] Closed playtest and bug triage
- [ ] Public release only after stability checks

**Status rule:** a source file is not a finished game feature. A checkbox for integration, deployment or testing is completed only after that exact work has been performed and verified.
