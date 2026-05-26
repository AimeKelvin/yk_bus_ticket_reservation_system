import bcrypt from 'bcryptjs';
import { pool } from '../config/db.js';
import { loginSchema, registerSchema } from '../utils/validators.js';

export async function register(req, res) {
  const data = registerSchema.parse(req.body);
  const hashed = await bcrypt.hash(data.password, 10);
  const [result] = await pool.query('INSERT INTO yk_users (username, password, userrole) VALUES (?, ?, ?)', [data.username, hashed, data.userrole]);
  res.status(201).json({ success: true, message: 'Account created', user: { userid: result.insertId, username: data.username, userrole: data.userrole } });
}
export async function login(req, res) {
  const data = loginSchema.parse(req.body);
  const [rows] = await pool.query('SELECT * FROM yk_users WHERE username = ?', [data.username]);
  if (!rows.length) return res.status(401).json({ success: false, message: 'Invalid username or password' });
  const user = rows[0];
  const ok = await bcrypt.compare(data.password, user.password);
  if (!ok) return res.status(401).json({ success: false, message: 'Invalid username or password' });
  req.session.user = { userid: user.userid, username: user.username, userrole: user.userrole };
  res.json({ success: true, message: 'Login successful', user: req.session.user });
}

export function me(req, res) { res.json({ success: true, user: req.session.user || null }); }
export function logout(req, res) { req.session.destroy(() => res.clearCookie('yk.sid').json({ success: true, message: 'Logged out' })); }
