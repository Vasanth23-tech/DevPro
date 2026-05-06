const express = require('express');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const path = require('path');
const fs = require('fs');
const Database = require('better-sqlite3');

const app = express();
const PORT = process.env.PORT || 3000;

// Database setup FIX
const dataDir = path.join(__dirname, 'data');

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir);
}

const db = new Database(path.join(dataDir, 'app.db'));

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'user',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Insert default admin if not exists
const adminExists = db.prepare("SELECT id FROM users WHERE email = 'admin@demo.com'").get();
if (!adminExists) {
  const hash = bcrypt.hashSync('admin123', 10);
  db.prepare("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)").run('Admin', 'admin@demo.com', hash, 'admin');
}

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(session({
  secret: 'mySecret123',
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 3600000 }
}));

// Auth middleware
function requireAuth(req, res, next) {
  if (req.session.user) return next();
  res.redirect('/login.html');
}
function requireAdmin(req, res, next) {
  if (req.session.user && req.session.user.role === 'admin') return next();
  res.redirect('/login.html');
}

// Serve HTML pages
const pages = ['index', 'about', 'services', 'blog', 'contact', 'login', 'register', 'dashboard', 'admin'];
pages.forEach(page => {
  app.get(`/${page === 'index' ? '' : page}`, (req, res) => {
    if (page === 'dashboard' && !req.session.user) return res.redirect('/login.html');
    if (page === 'admin' && (!req.session.user || req.session.user.role !== 'admin')) return res.redirect('/login.html');
    res.sendFile(path.join(__dirname, 'public', `${page}.html`));
  });
});

// API: Register
app.post('/api/register', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.json({ success: false, message: 'All fields required' });
  if (password.length < 6) return res.json({ success: false, message: 'Password must be at least 6 characters' });
  
  try {
    const hash = bcrypt.hashSync(password, 10);
    db.prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)").run(name, email, hash);
    res.json({ success: true, message: 'Registration successful! Please login.' });
  } catch (e) {
    res.json({ success: false, message: 'Email already registered' });
  }
});

// API: Login
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
  if (!user || !bcrypt.compareSync(password, user.password)) {
    return res.json({ success: false, message: 'Invalid email or password' });
  }
  req.session.user = { id: user.id, name: user.name, email: user.email, role: user.role };
  res.json({ success: true, message: 'Login successful', role: user.role });
});

// API: Logout
app.post('/api/logout', (req, res) => {
  req.session.destroy();
  res.json({ success: true });
});

// API: Session check
app.get('/api/session', (req, res) => {
  res.json({ user: req.session.user || null });
});

// API: Contact form
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !subject || !message) return res.json({ success: false, message: 'All fields required' });
  db.prepare("INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)").run(name, email, subject, message);
  res.json({ success: true, message: 'Message sent successfully!' });
});

// API: Get dashboard data (user)
app.get('/api/dashboard', (req, res) => {
  if (!req.session.user) return res.json({ success: false });
  res.json({ success: true, user: req.session.user });
});

// API: Admin - get all contacts
app.get('/api/admin/contacts', (req, res) => {
  if (!req.session.user || req.session.user.role !== 'admin') return res.json({ success: false });
  const contacts = db.prepare("SELECT * FROM contacts ORDER BY created_at DESC").all();
  res.json({ success: true, contacts });
});

// API: Admin - delete contact
app.delete('/api/admin/contacts/:id', (req, res) => {
  if (!req.session.user || req.session.user.role !== 'admin') return res.json({ success: false });
  db.prepare("DELETE FROM contacts WHERE id = ?").run(req.params.id);
  res.json({ success: true });
});

// API: Admin - get all users
app.get('/api/admin/users', (req, res) => {
  if (!req.session.user || req.session.user.role !== 'admin') return res.json({ success: false });
  const users = db.prepare("SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC").all();
  res.json({ success: true, users });
});

// API: Admin - delete user
app.delete('/api/admin/users/:id', (req, res) => {
  if (!req.session.user || req.session.user.role !== 'admin') return res.json({ success: false });
  if (req.params.id == req.session.user.id) return res.json({ success: false, message: "Cannot delete yourself" });
  db.prepare("DELETE FROM users WHERE id = ?").run(req.params.id);
  res.json({ success: true });
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
