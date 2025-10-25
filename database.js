
import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';

const db = new Database('arvolution.db');

// Create users table
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    password TEXT
  )
`);

// Create registrations table
db.exec(`
  CREATE TABLE IF NOT EXISTS registrations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    phone TEXT,
    address TEXT,
    competition TEXT,
    google_id TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Add google_id column if it doesn't exist (for existing databases)
try {
  db.exec(`ALTER TABLE registrations ADD COLUMN google_id TEXT;`);
} catch (error) {
  // Column might already exist, ignore error
}

// Insert admin user if not exists
const adminUser = db.prepare('SELECT * FROM users WHERE username = ?').get('admin');
if (!adminUser) {
  const hashedPassword = bcrypt.hashSync('admin', 10);
  db.prepare('INSERT INTO users (username, password) VALUES (?, ?)')
    .run('admin', hashedPassword);
}

export default db;
