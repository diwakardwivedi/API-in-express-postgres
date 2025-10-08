import express from 'express';
import { pool } from '../db.js';
const router = express.Router();

router.post('/add', async (req, res) => {
    try {
        const { name, address } = req.body;
        if (!name || !address) {
        return res.status(400).json({ error: 'Name and address are required' });
        }

        const result = await pool.query(
        'INSERT INTO users (name, address) VALUES ($1, $2) RETURNING *',
        [name, address]
        );

        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Database error' });
    }
});

export default router;
