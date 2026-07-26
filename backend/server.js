const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// ---------- Mock data (replace with a real database in production) ----------

const courses = [
  { name: 'ADCA', icon: '🖥' },
  { name: 'DCA', icon: '🖥' },
  { name: 'PGDCA', icon: '🎓' },
  { name: 'CCC', icon: '🖱' },
  { name: 'Tally Prime', icon: '📊' },
  { name: 'GST', icon: '🧾' },
  { name: 'Income Tax (ITR)', icon: '💰' },
  { name: 'Advanced Excel', icon: '📈' },
  { name: 'MS Office', icon: '🗂' },
  { name: 'Accounting', icon: '🧮' },
  { name: 'Typing', icon: '⌨' },
  { name: 'Spoken English', icon: '🗣' }
];

const stats = [
  { value: '5000+', label: 'Happy Students' },
  { value: '20+', label: 'Professional Courses' },
  { value: '95%', label: 'Success Rate' },
  { value: '100%', label: 'Practical Training' }
];

const notices = [
  { title: 'Admission Open for 2026-27 Session', date: '01 Jul 2026' },
  { title: 'New Tally Prime Batch Starting Soon', date: '28 Jun 2026' },
  { title: 'GST Practitioner Batch Available', date: '20 Jun 2026' },
  { title: 'Holiday Notice', date: '15 Jun 2026' }
];

// Sample certificate records — replace with real DB lookup
const certificates = {
  'CTA2026001': { studentName: 'Aarav Kumar', course: 'Tally Prime', year: '2026' },
  'CTA2026002': { studentName: 'Priya Singh', course: 'ADCA', year: '2026' }
};

// ---------- Routes ----------

app.get('/api/courses', (req, res) => res.json(courses));
app.get('/api/stats', (req, res) => res.json(stats));
app.get('/api/notices', (req, res) => res.json(notices));

app.post('/api/verify-certificate', (req, res) => {
  const { certNo } = req.body;
  const record = certificates[(certNo || '').toUpperCase()];
  if (record) {
    res.json({ valid: true, ...record });
  } else {
    res.json({ valid: false });
  }
});

app.post('/api/login', (req, res) => {
  const { role, id, password } = req.body;
  if (!id || !password) {
    return res.status(400).json({ message: 'Please enter both ID and password.' });
  }
  // Demo-only auth. Replace with real credential checking + hashing + sessions.
  res.json({ message: `${role === 'admin' ? 'Admin' : 'Branch'} login received for "${id}". Connect this to your real authentication system.` });
});

app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'All fields are required.' });
  }
  // In production: save to DB or send an email notification
  console.log('New contact message:', { name, email, message });
  res.json({ message: 'Thanks! We will get back to you soon.' });
});

app.listen(PORT, () => {
  console.log(`CompuTax Academy site running at http://localhost:${PORT}`);
});
