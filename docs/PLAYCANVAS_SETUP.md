# Browser Runtime and PlayCanvas Editor Setup

## A. Open the browser game page
The repository root now contains `index.html`. It loads the PlayCanvas engine from its CDN and builds a browser-side city prototype. The page uses `config/back4app.js` for public client configuration. It is not a saved scene inside your PlayCanvas account.

GitHub stores the source files. It does not automatically edit or synchronize your PlayCanvas scene.

## B. Run the separate PlayCanvas Editor greybox prototype
1. Open your EN GAMING RP project in PlayCanvas Editor.
2. Create a JavaScript Script asset named `en-gaming-rp-bootstrap.js`.
3. Copy the full contents of `playcanvas/scripts/en-gaming-rp-bootstrap.js` into it.
4. Create an empty entity named `GameBootstrap`, add a Script Component, attach the asset and select `enGamingRpBootstrap`.
5. Save and click Launch.

Expected first result: blockout city, player capsule, follow camera, HUD and keyboard/touch movement.

## C. Additional prototype scripts (not yet wired to the bootstrap scene)
The following scripts are separate experiments and require scene entities/attributes to be configured:
- `en-grp-world-collision.js`: assign a player entity. It uses hand-authored approximate AABB bounds for the current blockout, not full rigid-body physics or slope handling. Do not attach it alongside the bootstrap movement until the controllers are integrated; both currently process keyboard movement.
- `en-grp-vehicle.js`: assign a vehicle entity and optionally a camera entity. Press E to toggle driving; WASD/arrows steer and move. This is an arcade prototype without wheel colliders, suspension, traffic rules or vehicle entry proximity checks.
- `en-grp-npc.js`: attach to an NPC entity and assign the player entity. Press F near the NPC for a placeholder greeting. This is not pathfinding or a quest system.
- `en-grp-district-streamer.js`: assign the player entity and district root entities. It toggles entity visibility by distance; it does not fetch assets from the network or unload memory.

These scripts are source implementations only. They have not yet been validated in a PlayCanvas scene.

## D. Back4App and multiplayer backend
The Back4App Cloud Code entry point is `back4app/cloud/main.js`. Deploy it through the Back4App dashboard. Its first `gameBootstrap` call saves seed records, which causes Parse to create the data classes and fields automatically. Read `back4app/README.md` for the class list and deployment steps.

The browser page connects to Back4App for anonymous sessions, profile creation, player-state snapshots, global chat, job completion and vehicle snapshots. Nearby player positions are polled; this is not yet a high-frequency authoritative multiplayer server. The existing Node.js WebSocket source in `server/` remains a separate undeployed prototype.
1. Use a separate server environment with Node.js 20+.
2. In the `server` directory run `npm install`, then `npm start`.
3. The HTTP health endpoint is `/`; WebSocket endpoint is `/.` on the same host/port.

The Node.js server is not connected to the browser client and is not deployed. Back4App functions are also source-only until you deploy them in the dashboard and verify the first login. Do not treat anonymous user IDs as strong account authentication.

## Troubleshooting
- Check the browser developer console and send the first error.
- Confirm the Script Component references the exact script name.
- Save before Launch.
- Do not attach multiple movement controllers to the same player until they have been integrated.

## Current boundary
The repository connector can commit source files, but cannot directly create/edit scenes in your PlayCanvas account. GitHub commits do not sync to PlayCanvas unless you configure an integration.
