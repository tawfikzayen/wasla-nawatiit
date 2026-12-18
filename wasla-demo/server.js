// Wasla live demo: a tiny server with no dependencies.
// Run:  node server.js     then open http://localhost:3000/board on the projector.
// The jury scans the QR code on the board (same Wi-Fi as the laptop) and books a seat.
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = Number(process.env.PORT) || 3000;
const SEATS = 8;
const DIR = __dirname;

let state = fresh();
let departTimer = null;
const clients = new Set();

function fresh() {
  return { seats: Array(SEATS).fill(null), departed: false, startedAt: Date.now() };
}

function lanIp() {
  const forced = (process.argv[2] || process.env.HOST_IP || '').trim();   // `node server.js 192.168.x.x`
  if (forced) return forced;
  const virtual = /virtual|vbox|vmware|vethernet|hyper-v|wsl|docker|loopback|bluetooth/i;
  const found = [];
  for (const [name, list] of Object.entries(os.networkInterfaces())) {
    for (const a of list || []) {
      if (a.family !== 'IPv4' || a.internal || a.address.startsWith('169.254')) continue;
      if (virtual.test(name) || a.address.startsWith('192.168.56.')) continue;   // 192.168.56.x = VirtualBox host-only
      found.push({ name, address: a.address });
    }
  }
  const hotspot = found.find(f => f.address === '192.168.137.1');   // Windows mobile hotspot: phones are on it, not on the Wi-Fi
  const wifi = found.find(f => /wi-?fi|wlan|wireless/i.test(f.name));
  return (hotspot || wifi || found[0] || { address: 'localhost' }).address;
}

function broadcast() {
  const msg = `data: ${JSON.stringify(state)}\n\n`;
  for (const res of clients) res.write(msg);
}

function cleanName(s) {
  return String(s || '').replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 18) || 'Voyageur';
}

function book(name, seat) {
  if (state.departed) return { ok: false, error: 'Ce louage est déjà parti.' };
  let i = Number.isInteger(seat) ? seat : -1;
  if (i < 0 || i >= SEATS || state.seats[i]) i = state.seats.findIndex(s => !s);
  if (i < 0) return { ok: false, error: 'Complet : plus aucune place.' };
  state.seats[i] = { name: cleanName(name), at: Date.now() };
  if (state.seats.every(Boolean)) {
    // full: the board plays the departure, then the server marks it departed
    departTimer = setTimeout(() => { state.departed = true; broadcast(); }, 2500);
  }
  broadcast();
  return { ok: true, seat: i };
}

const SIM_NAMES = ['Rania', 'Yassine', 'Amira', 'Karim', 'Sarra', 'Mehdi', 'Ines', 'Hamza', 'Nour', 'Aziz'];

function readBody(req) {
  return new Promise(resolve => {
    let b = '';
    req.on('data', c => { b += c; if (b.length > 2000) req.destroy(); });
    req.on('end', () => { try { resolve(JSON.parse(b || '{}')); } catch { resolve({}); } });
  });
}

const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml' };

function sendFile(res, file) {
  fs.readFile(path.join(DIR, file), (err, data) => {
    if (err) { res.writeHead(404); return res.end('Introuvable'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(data);
  });
}

function json(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(obj));
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const p = url.pathname;
  if (req.method === 'GET' && (p === '/' || p === '/reserver')) return sendFile(res, 'phone.html');
  if (req.method === 'GET' && p === '/board') return sendFile(res, 'board.html');
  if (req.method === 'GET' && p === '/reveal') return sendFile(res, 'reveal.html');
  if (req.method === 'GET' && (p === '/qr.js' || p === '/shared.css')) return sendFile(res, p.slice(1));
  if (req.method === 'GET' && p === '/api/info') {
    // once deployed, set PUBLIC_URL (e.g. https://wasla-demo.onrender.com/) so the QR points to the public address
    const phoneUrl = process.env.PUBLIC_URL || `http://${lanIp()}:${PORT}/`;
    return json(res, 200, { phoneUrl, seats: SEATS });
  }
  if (req.method === 'GET' && p === '/api/state') return json(res, 200, state);
  if (req.method === 'GET' && p === '/events') {
    res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-store', Connection: 'keep-alive' });
    res.write(`data: ${JSON.stringify(state)}\n\n`);
    clients.add(res);
    const ping = setInterval(() => res.write(': ping\n\n'), 15000);
    req.on('close', () => { clearInterval(ping); clients.delete(res); });
    return;
  }
  if (req.method === 'POST' && p === '/api/book') {
    const b = await readBody(req);
    const r = book(b.name, Number.isInteger(b.seat) ? b.seat : undefined);
    return json(res, r.ok ? 200 : 409, r);
  }
  if (req.method === 'POST' && p === '/api/simulate') {
    const used = new Set(state.seats.filter(Boolean).map(s => s.name));
    const name = SIM_NAMES.find(n => !used.has(n)) || 'Voyageur';
    return json(res, 200, book(name));
  }
  if (req.method === 'POST' && p === '/api/reset') { clearTimeout(departTimer); state = fresh(); broadcast(); return json(res, 200, { ok: true }); }
  res.writeHead(404); res.end('Introuvable');
});
server.on('error', e => {
  if (e.code !== 'EADDRINUSE') throw e;
  console.error(`\nLa démo tourne déjà (port ${PORT} occupé). Ouvrir http://localhost:${PORT}/board, ou fermer l’autre terminal puis relancer.\n`);
  process.exit(1);
});
server.listen(PORT, '0.0.0.0', () => {
  console.log('\nWasla · démo en direct');
  console.log(`  Grand écran : http://localhost:${PORT}/board`);
  console.log(`  Téléphones  : http://${lanIp()}:${PORT}/   (même Wi-Fi que l’ordinateur)\n`);
});
