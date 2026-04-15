import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import pool from '../config/db.js';

const router = express.Router();

// POST /api/auth/register
router.post('/register', async (req, res) => {
  const { nama, email, password, phone, nik } = req.body;

  // Debug: log which fields are missing
  const missing = [];
  if (!nama) missing.push('nama');
  if (!email) missing.push('email');
  if (!password) missing.push('password');
  if (!phone) missing.push('phone');
  if (!nik) missing.push('nik');

  if (missing.length > 0) {
    console.log('Missing fields:', missing, 'Received:', req.body);
    return res.status(400).json({ error: 'Semua field wajib diisi', missing });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
      'INSERT INTO users (nama, email, password, phone, nik) VALUES ($1, $2, $3, $4, $5) RETURNING id, nama, email, phone, nik, created_at',
      [nama, email, hashedPassword, phone, nik]
    );
    res.status(201).json({ user: result.rows[0] });
  } catch (error) {
    if (error.code === '23505') {
      return res.status(409).json({ error: 'Email sudah terdaftar' });
    }
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email dan password wajib diisi' });
  }

  try {
    const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    const user = result.rows[0];

    if (!user) {
      return res.status(401).json({ error: 'Email atau password salah' });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ error: 'Email atau password salah' });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ token, user: { id: user.id, nama: user.nama, email: user.email } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
