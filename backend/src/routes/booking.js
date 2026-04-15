import express from 'express';
import pool from '../config/db.js';
import authMiddleware from '../middleware/auth.js';

const router = express.Router();

// GET /api/bookings - semua booking milik user yang login
router.get('/', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM bookings WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user.id]
    );
    res.json({ bookings: result.rows });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /api/bookings - buat booking baru
router.post('/', authMiddleware, async (req, res) => {
  const { tanggal, poli, dokter, keluhan, document_url } = req.body;

  if (!tanggal || !poli || !dokter || !keluhan) {
    return res.status(400).json({ error: 'tanggal, poli, dokter, dan keluhan wajib diisi' });
  }

  try {
    const result = await pool.query(
      'INSERT INTO bookings (user_id, tanggal, poli, dokter, keluhan, document_url) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [req.user.id, tanggal, poli, dokter, keluhan, document_url || null]
    );
    res.status(201).json({ booking: result.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /api/bookings/:id - detail satu booking
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM bookings WHERE id = $1 AND user_id = $2',
      [req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Booking tidak ditemukan' });
    }

    res.json({ booking: result.rows[0] });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
