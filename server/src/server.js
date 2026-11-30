'use strict';
const http = require('node:http');
const { WebSocketServer } = require('ws');
const PORT = Number(process.env.PORT || 8080);
const TICK_MS = 50;
const MAX_PLAYERS = 64;
const players = new Map();
const server = http.createServer((_req, res) => {
  res.writeHead(200, { 'content-type': 'application/json' });
  res.end(JSON.stringify({ name: 'EN GAMING RP server', status: 'ok', players: players.size }));
});
const wss = new WebSocketServer({ server, maxPayload: 2048 });
function send(ws, data) { if (ws.readyState === 1) ws.send(JSON.stringify(data)); }
wss.on('connection', (ws) => {
  if (players.size >= MAX_PLAYERS) { ws.close(1013, 'Server full'); return; }
  const id = cryptoId();
  const state = { id, x: 0, z: 18, yaw: 0, input: { x: 0, z: 0 }, lastInput: Date.now() };
  players.set(id, state);
  send(ws, { type: 'welcome', id, snapshot: [...players.values()].map(publicState) });
  ws.on('message', (raw) => {
    let msg; try { msg = JSON.parse(raw.toString()); } catch { return; }
    if (msg.type !== 'input') return;
    const x = Number(msg.x), z = Number(msg.z);
    if (!Number.isFinite(x) || !Number.isFinite(z) || Math.abs(x) > 1 || Math.abs(z) > 1) return;
    const length = Math.hypot(x, z) || 1;
    state.input = { x: x / length, z: z / length };
    state.lastInput = Date.now();
  });
  ws.on('close', () => players.delete(id));
  ws.on('error', () => players.delete(id));
});
function publicState(p) { return { id: p.id, x: p.x, z: p.z, yaw: p.yaw }; }
function cryptoId() { return require('node:crypto').randomUUID(); }
setInterval(() => {
  const dt = TICK_MS / 1000;
  for (const p of players.values()) {
    if (Date.now() - p.lastInput > 1500) p.input = { x: 0, z: 0 };
    p.x = Math.max(-84, Math.min(84, p.x + p.input.x * 7 * dt));
    p.z = Math.max(-84, Math.min(84, p.z + p.input.z * 7 * dt));
    if (p.input.x || p.input.z) p.yaw = Math.atan2(p.input.x, p.input.z) * 180 / Math.PI;
  }
  const snapshot = { type: 'snapshot', players: [...players.values()].map(publicState) };
  for (const client of wss.clients) send(client, snapshot);
}, TICK_MS).unref();
server.listen(PORT, '0.0.0.0', () => console.log('EN GAMING RP server listening on ' + PORT));
