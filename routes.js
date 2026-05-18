const express = require('express');
const router = express.Router();
const pool = require('./config');

// GET all users
router.get('/users', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [users] = await connection.query('SELECT * FROM users');
    connection.release();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single user
router.get('/users/:id', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    const [user] = await connection.query('SELECT * FROM users WHERE id = ?', [req.params.id]);
    connection.release();
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE user
router.post('/users', async (req, res) => {
  try {
    const { name, email } = req.body;
    const connection = await pool.getConnection();
    await connection.query('INSERT INTO users (name, email) VALUES (?, ?)', [name, email]);
    connection.release();
    res.status(201).json({ message: 'User created successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE user
router.put('/users/:id', async (req, res) => {
  try {
    const { name, email } = req.body;
    const connection = await pool.getConnection();
    await connection.query('UPDATE users SET name = ?, email = ? WHERE id = ?', [name, email, req.params.id]);
    connection.release();
    res.json({ message: 'User updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE user
router.delete('/users/:id', async (req, res) => {
  try {
    const connection = await pool.getConnection();
    await connection.query('DELETE FROM users WHERE id = ?', [req.params.id]);
    connection.release();
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;