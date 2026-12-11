// Week 14 Friday lab: a simple Node.js server using only the built-in http module (+ dotenv)
require('dotenv').config();              // step 6: read PORT from the .env file
const http = require('http');
const fs = require('fs/promises');
const path = require('path');

const PORT = process.env.PORT || 3000;

// CORS headers so my homework page on GitHub Pages can call this server from the browser
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};

function send(res, status, type, body) {
  res.writeHead(status, { 'Content-Type': type, ...CORS });
  res.end(body);
}

const server = http.createServer(async (req, res) => {
  console.log(`${req.method} ${req.url}`);
  if (req.method === 'OPTIONS') { res.writeHead(204, CORS); return res.end(); }

  if (req.method === 'GET' && req.url === '/') {
    return send(res, 200, 'text/plain; charset=utf-8', 'Welcome');
  }

  if (req.method === 'GET' && req.url === '/time') {
    return send(res, 200, 'application/json', JSON.stringify({ time: new Date().toISOString() }));
  }

  // Bonus: read a JSON file with fs and return it
  if (req.method === 'GET' && req.url === '/data') {
    try {
      const raw = await fs.readFile(path.join(__dirname, 'data.json'), 'utf8');
      return send(res, 200, 'application/json', raw);
    } catch (err) {
      return send(res, 500, 'application/json', JSON.stringify({ error: 'Could not read data.json' }));
    }
  }

  send(res, 404, 'text/plain; charset=utf-8', 'Not Found');
});

server.listen(PORT, '0.0.0.0', () => console.log(`Server running on http://localhost:${PORT}`));
