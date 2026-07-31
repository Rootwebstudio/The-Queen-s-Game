const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = Number(process.env.PORT || 3000);
const rooms = new Map();

function initialState() {
  return { players: {}, gameStarted: false, isGameOver: false,
    board: [['r','n','b','q','q','b','n','r'],['p','p','p','p','p','p','p','p'],['','','','','','','',''],['','','','','','','',''],['','','','','','','',''],['','','','','','','',''],['P','P','P','P','P','P','P','P'],['R','N','B','Q','Q','B','N','R']],
    turn: 0, moves: [], lastMove: null, timeRemaining: [300,300,300,300], lastTickerUpdate: Date.now(), scores: { alpha: 0, beta: 0 }, winner: null, chat: [], retreatRequest: null, retreatOutcome: null };
}

function getRoom(id) {
  if (!rooms.has(id)) rooms.set(id, { state: initialState(), clients: new Set() });
  return rooms.get(id);
}

function send(socket, message) {
  if (socket.destroyed) return;
  const data = Buffer.from(JSON.stringify(message));
  const length = data.length;
  const header = length < 126 ? Buffer.from([0x81, length]) : Buffer.from([0x81, 126, length >> 8, length & 255]);
  socket.write(Buffer.concat([header, data]));
}

function broadcast(room, message) { room.clients.forEach(client => send(client, message)); }

function leaveRoom(socket) {
  if (!socket.roomId) return;
  const room = rooms.get(socket.roomId);
  if (room) room.clients.delete(socket);
  socket.roomId = null;
}

function handleMessage(socket, text) {
  let message;
  try { message = JSON.parse(text); } catch { return; }
  if (!/^ROOM-[A-Z0-9]{6}$/i.test(message.roomId || '')) return;
  const roomId = message.roomId.toUpperCase();
  if (message.type === 'join') {
    leaveRoom(socket);
    socket.roomId = roomId;
    const room = getRoom(roomId);
    room.clients.add(socket);
    send(socket, { type: 'state', roomId, state: room.state });
    return;
  }
  if (socket.roomId !== roomId) return;
  const room = getRoom(roomId);
  if (message.type === 'claim-seat') {
    const seat = Number(message.seat);
    if (!Number.isInteger(seat) || seat < 0 || seat > 3 || room.state.players[seat]) {
      send(socket, { type: 'seat-unavailable', roomId, seat });
      return;
    }
    const name = String(message.player?.name || ['Striker','Guardian','Warlock','Rogue'][seat]).trim().slice(0, 20);
    room.state.players[seat] = { id: seat, name, avatarIdx: Number(message.player?.avatarIdx) || 0, owner: true };
    socket.seats ||= new Set(); socket.seats.add(seat);
    broadcast(room, { type: 'state', roomId, state: room.state });
    send(socket, { type: 'seat-claimed', roomId, seat, player: room.state.players[seat] });
    return;
  }
  if (message.type === 'state' && message.state && typeof message.state === 'object') {
    room.state = message.state;
    broadcast(room, { type: 'state', roomId, state: room.state });
  }
}

function parseFrames(socket, data) {
  socket.buffer = Buffer.concat([socket.buffer || Buffer.alloc(0), data]);
  while (socket.buffer.length >= 2) {
    const first = socket.buffer[0], second = socket.buffer[1];
    const length = second & 127;
    if (length === 126 || length === 127) { socket.destroy(); return; }
    const frameLength = 2 + 4 + length;
    if (socket.buffer.length < frameLength) return;
    const mask = socket.buffer.subarray(2, 6), payload = socket.buffer.subarray(6, frameLength);
    socket.buffer = socket.buffer.subarray(frameLength);
    for (let i = 0; i < payload.length; i++) payload[i] ^= mask[i % 4];
    if ((first & 15) === 8) { socket.end(); return; }
    if ((first & 15) === 1) handleMessage(socket, payload.toString());
  }
}

const server = http.createServer((req, res) => {
  if (req.url !== '/' && req.url !== '/index.html' && !req.url.startsWith('/?')) { res.writeHead(404); return res.end('Not found'); }
  fs.createReadStream(path.join(__dirname, 'index.html')).pipe(res);
});
server.on('upgrade', (req, socket) => {
  if (req.headers.upgrade?.toLowerCase() !== 'websocket' || !req.headers['sec-websocket-key']) return socket.destroy();
  const accept = crypto.createHash('sha1').update(req.headers['sec-websocket-key'] + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11').digest('base64');
  socket.write(`HTTP/1.1 101 Switching Protocols\r\nUpgrade: websocket\r\nConnection: Upgrade\r\nSec-WebSocket-Accept: ${accept}\r\n\r\n`);
  socket.on('data', data => parseFrames(socket, data));
  socket.on('close', () => leaveRoom(socket));
  socket.on('error', () => leaveRoom(socket));
});
server.listen(PORT, () => console.log(`Chromatic Gambit server: http://localhost:${PORT}`));
