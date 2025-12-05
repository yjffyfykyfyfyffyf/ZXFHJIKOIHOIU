const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, 'users.json');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Read DB
function readDB() {
  try {
    if (fs.existsSync(DB_FILE)) {
      return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
    }
  } catch (err) {
    console.error('Error reading DB:', err.message);
  }
  return { users: [] };
}

// Write DB
function writeDB(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error('Error writing DB:', err.message);
  }
}

// POST /register
app.post('/register', (req, res) => {
  const { username, password } = req.body;
  console.log(`POST /register - username: ${username}`);
  
  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Username and password required' });
  }

  const db = readDB();
  if (db.users.some(u => u.username === username)) {
    return res.json({ success: false, message: 'User already exists' });
  }

  db.users.push({ username, password });
  writeDB(db);
  console.log(`Registered user: ${username}`);
  
  res.json({ success: true, message: 'Registration successful' });
});

// POST /login
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  console.log(`POST /login - username: ${username}`);
  
  if (!username || !password) {
    return res.status(400).json({ success: false, message: 'Username and password required' });
  }

  const db = readDB();
  const user = db.users.find(u => u.username === username);

  if (!user) {
    return res.json({ success: false, message: 'User not found' });
  }

  if (user.password !== password) {
    return res.json({ success: false, message: 'Wrong password' });
  }

  console.log(`Login success for: ${username}`);
  res.json({ success: true, message: 'Login successful' });
});

// GET /
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Auth server running' });
});


// GET /api/users
app.get('/api/users', (req, res) => {
  const db = readDB();
  res.json({ success: true, users: db.users.map(u => ({ username: u.username })) });
});

// DELETE /api/users/:username
app.delete('/api/users/:username', (req, res) => {
  const { username } = req.params;
  console.log(`DELETE /api/users/${username}`);
  
  const db = readDB();
  const index = db.users.findIndex(u => u.username === username);

  if (index === -1) {
    return res.json({ success: false, message: 'User not found' });
  }

  db.users.splice(index, 1);
  writeDB(db);
  console.log(`Deleted user: ${username}`);
  
  res.json({ success: true, message: 'User deleted' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Auth server running on http://localhost:${PORT}`);
});
