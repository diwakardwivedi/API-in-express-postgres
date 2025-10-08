import express from 'express';
import { pool } from '../db.js';
const router = express.Router();


router.get('/', async (req, res) => {
  try {
    const result = await pool.query(`
        SELECT 
        u.user_id AS user_id,
        p.parent_id AS parent_id,
        u.name AS name,
        u.address AS address
        FROM users u
        LEFT JOIN parent_user p ON u.user_id = p.user_id
        ORDER BY u.user_id;`);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

export default router;
