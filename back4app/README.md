# Back4App setup — EN GAMING RP

1. Open the Back4App app that matches the App ID in `config/back4app.js`.
2. Open **Cloud Code** and upload/deploy `back4app/cloud/main.js` as the Cloud Code entry point.
3. Deploy Cloud Code, then open the browser game page.
4. The game signs in with an anonymous Parse user and calls `gameBootstrap`.
5. That call creates the initial records. Parse automatically creates each database class when its first object is saved.

## Automatically created classes

- `GamePlayerProfile`: player display name and credits
- `GamePlayerState`: latest position, direction, district and vehicle mode
- `GameChatMessage`: global chat messages (Cloud Code-only reads)
- `GameVehicle`: player's saved vehicle state
- `GameJob`: seeded starter jobs
- `GameJobProgress`: per-player job completion and rewards
- `GameWorldConfig`: world metadata and spawn settings

Fields are created by Parse from the values written by Cloud Code; no manual column creation is required. Parse uses dynamic fields, not SQL columns.

## Security

- App ID and JavaScript Key are public client identifiers. They are not admin credentials.
- Never put the Back4App Master Key in the browser, GitHub, or this repository.
- Player state, rewards, profiles, and chat are written through Cloud Code.
- Chat is read through Cloud Code; clients cannot query the chat class directly.
- For a public production game, add moderation, abuse reporting, stronger rate limits, account recovery, server-side movement validation, and operational monitoring.

## Current limits

This is a backend prototype, not a production multiplayer server. Position updates are saved and nearby-player snapshots are polled and rendered by the browser client. This is delayed snapshot multiplayer, not smooth authoritative real-time movement. Client-submitted positions can still be spoofed, so rewards and movement must not be trusted for a public competitive economy. Parse Cloud Code is not a dedicated high-frequency game-loop server. Use a separate authoritative realtime server for production-scale multiplayer.
