// Week 15 Monday · Express.js exercises — run with: npm install && node server.js
const express = require('express');
const app = express();

// Exercise 4: express.json() must come BEFORE any route that reads req.body
app.use(express.json());

// Exercise 1: a middleware must call next() or send a response, or the request hangs
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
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
  const newUser = { id: users.length + 1, name, email };
  users.push(newUser);
  res.status(201).json(newUser);
});

// The hanging middleware from Exercise 1 (only on this test route)
app.get('/api/hang', (req, res, next) => { /* forgot next() */ });

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server on http://localhost:${PORT}`));
