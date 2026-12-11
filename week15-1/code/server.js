// Week 15 Monday · Express.js exercises — run with: npm install && node server.js
const express = require('express');
const app = express();

// CORS so my homework page on GitHub Pages can call this API from the browser
app.use((req, res, next) => {
  res.set({
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  });
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// Exercise 4 demo: this route is registered BEFORE express.json(), so req.body is still undefined here
app.post('/api/order/wrong', (req, res) => res.json({ route: 'registered before express.json()', body: req.body ?? 'undefined' }));

// Exercise 4: express.json() must come BEFORE any route that reads req.body
app.use(express.json());

// ...and this one is registered AFTER it, so req.body is filled in
app.post('/api/order/right', (req, res) => res.json({ route: 'registered after express.json()', body: req.body }));

// Exercise 1: a middleware must call next() or send a response, or the request hangs
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get('/', (req, res) => {
  res.json({ message: 'Week 15 Monday exercises by Ankhaa (202637470)', routes: ['GET /api/users?name=', 'GET /api/users/:id', 'POST /api/users', 'GET /api/hang (forgets next())', 'POST /api/order/wrong', 'POST /api/order/right'] });
});

const users = [{ id: 1, name: 'Ankhaa', email: 'ankhaa@example.com' }];

// Exercise 3: req.query (?name=...), req.params (:id), req.body (JSON)
app.get('/api/users', (req, res) => {
  const { name } = req.query;
  res.json(name ? users.filter((u) => u.name.toLowerCase().includes(name.toLowerCase())) : users);
});

app.get('/api/users/:id', (req, res) => {
  const user = users.find((u) => u.id === Number(req.params.id));
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

// Exercise 2: 400 if name or email is missing, otherwise 201 + the new user
app.post('/api/users', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: 'name and email are required' });
  }
  if (users.length >= 50) return res.status(400).json({ error: 'This demo keeps at most 50 users' });
  const newUser = { id: users.length + 1, name, email };
  users.push(newUser);
  res.status(201).json(newUser);
});

// The hanging middleware from Exercise 1 (only on this test route)
app.get('/api/hang', (req, res, next) => {
  /* forgot next(), so this request never gets an answer */
  // (only so the public server doesn't keep the connection open forever:
  //  after 10 s the socket is closed WITHOUT a response, which is what a hang looks like)
  setTimeout(() => req.socket.destroy(), 10000);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => console.log(`Server on http://localhost:${PORT}`));
