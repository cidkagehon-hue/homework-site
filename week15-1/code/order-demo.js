// Week 15 Monday · Exercise 4 — what goes wrong when express.json() is registered too late
const express = require('express');
const app = express();

app.post('/wrong', (req, res) => res.json({ body: req.body ?? 'undefined' })); // route BEFORE express.json()
app.use(express.json());
app.post('/right', (req, res) => res.json({ body: req.body }));                 // route AFTER express.json()

app.listen(3001, () => console.log('order demo on http://localhost:3001'));
