// Week 14 Friday challenge, web version: the same grade calculator running as a server
// so it can be tried online. The CLI (node grades.js) still works the same way.
//   GET  /grades  → reads students.json, calculates, writes grades.json, returns the results
//   POST /grades  → send your own [{ name, scores: [..] }] and get the grades back
const http = require('http');
const fs = require('fs/promises');
const { calculate, INPUT, OUTPUT } = require('./grades');

const PORT = process.env.PORT || 3000;
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type'
};

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json', ...CORS });
  res.end(JSON.stringify(data, null, 2));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 100000) { reject(new Error('Body too large')); req.destroy(); }
    });
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}

function isValid(students) {
  return Array.isArray(students) && students.length > 0 && students.length <= 50 &&
    students.every((s) => s && typeof s.name === 'string' && s.name.trim() &&
      Array.isArray(s.scores) && s.scores.length > 0 &&
      s.scores.every((n) => typeof n === 'number' && n >= 0 && n <= 100));
}

const server = http.createServer(async (req, res) => {
  console.log(`${req.method} ${req.url}`);
  if (req.method === 'OPTIONS') { res.writeHead(204, CORS); return res.end(); }

  try {
    if (req.method === 'GET' && req.url === '/') {
      return sendJson(res, 200, { message: 'Grade calculator API', routes: ['GET /grades', 'POST /grades'] });
    }
    if (req.method === 'GET' && req.url === '/grades') {
      const students = JSON.parse(await fs.readFile(INPUT, 'utf8'));
      const results = calculate(students);
      await fs.writeFile(OUTPUT, JSON.stringify(results, null, 2) + '\n');
      return sendJson(res, 200, { source: 'students.json', savedTo: 'grades.json', results });
    }
    if (req.method === 'POST' && req.url === '/grades') {
      let students;
      try { students = JSON.parse(await readBody(req)); } catch { return sendJson(res, 400, { error: 'Body must be valid JSON' }); }
      if (!isValid(students)) {
        return sendJson(res, 400, { error: 'Send an array of { name, scores: [numbers 0-100] } (1 to 50 students)' });
      }
      return sendJson(res, 200, { results: calculate(students) });
    }
    sendJson(res, 404, { error: 'Not Found' });
  } catch (err) {
    sendJson(res, 500, { error: err.message });
  }
});

server.listen(PORT, '0.0.0.0', () => console.log(`Grade calculator server on http://localhost:${PORT}`));
