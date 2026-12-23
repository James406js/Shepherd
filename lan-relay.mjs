import { WebSocketServer } from 'ws';
const PORT = process.env.PORT || 4747;
const wss = new WebSocketServer({ port: PORT });
const rooms = new Map();

wss.on('connection', (ws) => {
  let activePin = null;
  ws.on('message', (raw) => {
    try {
      const msg = JSON.parse(raw.toString());
      if (msg.type === 'join' && msg.pin) {
        activePin = String(msg.pin);
        if (!rooms.has(activePin)) rooms.set(activePin, new Set());
        rooms.get(activePin).add(ws);
        ws.send(JSON.stringify({ type: 'joined', pin: activePin }));
        return;
      }
      if (activePin && rooms.has(activePin)) {
        for (const client of rooms.get(activePin)) {
          if (client !== ws && client.readyState === 1) client.send(raw.toString());
        }
      }
    } catch {}
  });
  ws.on('close', () => {
    if (activePin && rooms.has(activePin)) {
      rooms.get(activePin).delete(ws);
      if (rooms.get(activePin).size === 0) rooms.delete(activePin);
    }
  });
});

console.log(`Shepherd LAN Relay running on ws://0.0.0.0:${PORT}`);
