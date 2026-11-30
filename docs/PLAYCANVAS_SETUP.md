# PlayCanvas Editor Setup

GitHub stores the source files. It does not automatically edit or synchronize your PlayCanvas scene.

## A. Run the current greybox prototype
1. Open your EN GAMING RP project in PlayCanvas Editor.
2. Create a JavaScript Script asset named `en-gaming-rp-bootstrap.js`.
3. Copy the full contents of `playcanvas/scripts/en-gaming-rp-bootstrap.js` into it.
4. Create an empty entity named `GameBootstrap`, add a Script Component, attach the asset and select `enGamingRpBootstrap`.
5. Save and click Launch.

Expected first result: blockout city, player capsule, follow camera, HUD and keyboard/touch movement.

## B. Additional prototype scripts (not yet wired to the bootstrap scene)
The following scripts are separate experiments and require scene entities/attributes to be configured:
- `en-grp-world-collision.js`: assign a player entity. It uses hand-authored approximate AABB bounds for the current blockout, not full rigid-body physics or slope handling. Do not attach it alongside the bootstrap movement until the controllers are integrated; both currently process keyboard movement.
- `en-grp-vehicle.js`: assign a vehicle entity and optionally a camera entity. Press E to toggle driving; WASD/arrows steer and move. This is an arcade prototype without wheel colliders, suspension, traffic rules or vehicle entry proximity checks.
- `en-grp-npc.js`: attach to an NPC entity and assign the player entity. Press F near the NPC for a placeholder greeting. This is not pathfinding or a quest system.
- `en-grp-district-streamer.js`: assign the player entity and district root entities. It toggles entity visibility by distance; it does not fetch assets from the network or unload memory.

These scripts are source implementations only. They have not yet been validated in a PlayCanvas scene.

## C. Multiplayer server prototype
The Node.js WebSocket server is in `server/`.
1. Use a separate server environment with Node.js 20+.
2. In the `server` directory run `npm install`, then `npm start`.
3. The HTTP health endpoint is `/`; WebSocket endpoint is `/.` on the same host/port.

This is not yet connected to the PlayCanvas client and is not deployed. It has no accounts, database, character persistence, chat, economy, moderation or production anti-cheat. Do not treat the prototype session ID as authentication.

## Troubleshooting
- Check the browser developer console and send the first error.
- Confirm the Script Component references the exact script name.
- Save before Launch.
- Do not attach multiple movement controllers to the same player until they have been integrated.

## Current boundary
The repository connector can commit source files, but cannot directly create/edit scenes in your PlayCanvas account. GitHub commits do not sync to PlayCanvas unless you configure an integration.
