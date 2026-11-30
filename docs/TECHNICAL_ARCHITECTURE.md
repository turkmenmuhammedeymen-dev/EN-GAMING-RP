# Technical Architecture

## Product constraints
EN GAMING RP targets browser play on desktop and Android. A large, realistic open world is an ambition, not a current capability. Start with a compact, streamed, performant vertical slice and expand only after profiling.

## Runtime layers
1. **Presentation:** PlayCanvas scene, materials, lighting, UI and audio.
2. **Gameplay:** player controller, interaction, vehicles, NPC behaviours and mission/roleplay systems.
3. **World:** districts, roads, interiors, spawn points, streaming cells and environment state.
4. **Networking (future):** authoritative game server; clients send input intent, not trusted world outcomes.
5. **Persistence (future):** server-side profiles, character state and economy records with validation and backups.
6. **Operations:** telemetry with privacy minimization, moderation/reporting, rate limiting and deployment monitoring.

## Client/server trust boundary
The browser client is untrusted. Never place secrets in client scripts. When multiplayer is introduced, the server must validate movement limits, interactions, inventory/economy changes, ownership and session identity. Do not let a client decide authoritative currency, inventory, or other players' state.

## World strategy
- Build a small greybox district first.
- Divide the city into spatial cells and load/unload distant content.
- Use instancing, level-of-detail, baked/static lighting where appropriate, texture atlases and sensible collision meshes.
- Keep interiors separate from the outdoor scene where possible.
- Profile on a mid-range Android device before increasing density.

## Performance budgets (initial targets, to be measured)
- Aim for responsive 30 FPS on supported mid-range mobile devices before adding visual complexity.
- Keep initial download small; load optional district assets progressively.
- Avoid excessive real-time lights, transparent materials, physics bodies and draw calls.
- Treat these as targets, not verified performance claims.

## Security and privacy
- No API keys or credentials in repository files.
- Collect only data needed for gameplay.
- Provide reporting/blocking and moderation before public multiplayer.
- Validate and rate-limit every server action.
- Use HTTPS and secure session handling in production.
