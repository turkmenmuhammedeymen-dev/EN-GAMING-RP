# EN GAMING RP — multiplayer server prototype

This is a small authoritative movement prototype, not a production-ready public RP backend.

## Run
- Install Node.js 20+ on a server or development environment.
- In this folder run `npm install`, then `npm start`.
- Health check: `GET /`; WebSocket endpoint: `ws://HOST:8080` (use WSS behind HTTPS reverse proxy in production).

## Protocol
- Server sends `welcome` with a generated session ID and initial snapshot.
- Client sends `{"type":"input","x":-1..1,"z":-1..1}`.
- Server validates input bounds, simulates movement at a fixed tick, and broadcasts snapshots.
- Inputs time out after 1.5 seconds. Maximum prototype population: 64.

## Not production-ready
No account authentication, database persistence, moderation, chat, economy, inventory, anti-cheat beyond basic input validation, TLS termination, rate-limit policy, or load testing is included. Do not expose this prototype as a public game server until those are implemented and reviewed. The session ID is not an account credential.
