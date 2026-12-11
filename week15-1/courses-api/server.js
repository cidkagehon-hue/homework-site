// Week 15 Monday practice challenge: Courses REST API for Gachon University
// Run: npm install && npm start   (then test with curl)
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Bonus: logger middleware, prints method + url + status + response time for every request
app.use((req, res, next) => {
  const start = process.hrtime.bigint();
  res.on('finish', () => {
    const ms = Number(process.hrtime.bigint() - start) / 1e6;
    console.log(`${req.method} ${req.originalUrl} → ${res.statusCode} (${ms.toFixed(1)} ms)`);
  });
  next();
});

let courses = [
  { code: 'CS101', name: 'Introduction to Computer Science', credits: 3, dept: 'CS', instructor: 'Dr. Toshpulatov' },
  { code: 'CS205', name: 'Web Programming', credits: 3, dept: 'CS', instructor: 'Dr. Toshpulatov' },
  { code: 'MA110', name: 'Discrete Mathematics', credits: 3, dept: 'MATH', instructor: 'Dr. Kim' },
  { code: 'BA120', name: 'Principles of Management', credits: 2, dept: 'BUS', instructor: 'Dr. Lee' }
];

const findCourse = (code) => courses.find((c) => c.code.toLowerCase() === code.toLowerCase());

// GET /api/courses  (supports ?dept=CS)
app.get('/api/courses', (req, res) => {
  const { dept } = req.query;
  const list = dept ? courses.filter((c) => c.dept.toLowerCase() === dept.toLowerCase()) : courses;
  res.json(list);
});

// GET /api/courses/:code
app.get('/api/courses/:code', (req, res) => {
  const course = findCourse(req.params.code);
  if (!course) return res.status(404).json({ error: `Course ${req.params.code} not found` });
  res.json(course);
});

// POST /api/courses  (code, name and credits are required)
app.post('/api/courses', (req, res) => {
  const { code, name, credits, dept = 'CS', instructor = 'TBA' } = req.body ?? {};
  const missing = ['code', 'name', 'credits'].filter((f) => req.body?.[f] === undefined || req.body?.[f] === '');
  if (missing.length) return res.status(400).json({ error: `Missing required field(s): ${missing.join(', ')}` });
  if (!Number.isInteger(credits) || credits < 1 || credits > 6) {
    return res.status(400).json({ error: 'credits must be a whole number from 1 to 6' });
  }
  if (findCourse(code)) return res.status(409).json({ error: `Course ${code} already exists` });
  const course = { code: code.toUpperCase(), name, credits, dept: dept.toUpperCase(), instructor };
  courses.push(course);
  res.status(201).json(course);
});

// PATCH /api/courses/:code  (update only the fields that are sent)
app.patch('/api/courses/:code', (req, res) => {
  const course = findCourse(req.params.code);
  if (!course) return res.status(404).json({ error: `Course ${req.params.code} not found` });
  const allowed = ['name', 'credits', 'dept', 'instructor'];
  const updates = Object.fromEntries(Object.entries(req.body ?? {}).filter(([k]) => allowed.includes(k)));
  if (updates.credits !== undefined && (!Number.isInteger(updates.credits) || updates.credits < 1 || updates.credits > 6)) {
    return res.status(400).json({ error: 'credits must be a whole number from 1 to 6' });
  }
  Object.assign(course, updates);
  res.json(course);
});

// DELETE /api/courses/:code
app.delete('/api/courses/:code', (req, res) => {
  const course = findCourse(req.params.code);
  if (!course) return res.status(404).json({ error: `Course ${req.params.code} not found` });
  courses = courses.filter((c) => c !== course);
  res.status(204).send();
});

// Unknown routes and errors
app.use((req, res) => res.status(404).json({ error: 'Route not found' }));
app.use((err, req, res, next) => res.status(err.status || 500).json({ error: err.message || 'Server error' }));

app.listen(PORT, () => console.log(`Courses API on http://localhost:${PORT}`));
