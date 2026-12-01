# Technical Architecture

## Current browser runtime
The root `index.html` is a standalone Babylon.js browser application. It loads Babylon.js from the public CDN and creates the current procedural prototype in JavaScript. No PlayCanvas editor or local Node.js installation is required to open the page.

## Runtime layers
1. **Presentation:** Babylon.js scene, PBR-style placeholder materials, lighting, browser HUD and touch controls.
2. **Gameplay prototype:** keyboard/touch character movement, approximate building-boundary checks, arcade sedan movement, NPC guide interaction and a discovery objective.
3. **World prototype:** procedurally generated road grid, building blocks and named service locations. The current world is not streamed and does not contain production asset packs or enterable interiors.
4. **Optional services:** Back4App Parse anonymous session/bootstrap and chat calls. These require deployed Cloud Code and working configuration.
5. **Persistence:** current browser save uses localStorage. It is local to that browser/device; it is not cloud character persistence.
6. **Networking:** authoritative multiplayer is not implemented in the current Babylon page. GitHub Pages is static hosting, not a realtime game server.

## Client/server trust boundary
The browser client is untrusted. Never place secrets in client scripts. When multiplayer is introduced, the server must validate movement limits, interactions, inventory/economy changes, ownership and session identity. Do not let a client decide authoritative currency, inventory, or other players' state.

## World strategy
- Replace the current generated blockout with licensed modular city assets.
- Divide the city into spatial cells and load/unload distant content.
- Use instancing, level-of-detail, baked/static lighting where appropriate, texture atlases and optimized collision meshes.
- Keep interiors separate from the outdoor scene where possible.
- Profile on real mid-range Android devices before increasing density.

## Performance budgets (targets, not verified)
- Aim for responsive 30 FPS on supported mid-range mobile devices before adding visual complexity.
- Keep initial download small; load optional district assets progressively.
- Avoid excessive real-time lights, transparent materials, physics bodies and draw calls.
- No performance result is claimed until tested on target devices.

## Security and privacy
- No API keys or credentials in repository files.
- Collect only data needed for gameplay.
- Provide reporting/blocking and moderation before public multiplayer.
- Validate and rate-limit every server action.
- Use HTTPS and secure session handling in production.
