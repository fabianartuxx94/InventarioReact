const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET;
const TOKEN_EXPIRES_IN = process.env.TOKEN_EXPIRES_IN || '7d';

router.post('/register', async (req, res) => {
  const { username, password, nombre } = req.body;
  if (!username || !password) return res.status(400).json({ msg: 'Faltan datos' });

  try {
    const existing = await User.findOne({ username });
    if (existing) return res.status(400).json({ msg: 'Usuario ya existe' });

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const user = new User({ username, passwordHash, nombre });
    await user.save();

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: TOKEN_EXPIRES_IN });
    res.json({ token, user: { id: user._id, username: user.username, nombre: user.nombre } });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error servidor');
  }
});

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ msg: 'Faltan datos' });

  try {
    const user = await User.findOne({ username });
    if (!user) return res.status(400).json({ msg: 'Usuario o contraseña inválidos' });

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) return res.status(400).json({ msg: 'Usuario o contraseña inválidos' });

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: TOKEN_EXPIRES_IN });
    res.json({ token, user: { id: user._id, username: user.username, nombre: user.nombre } });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error servidor');
  }
});

module.exports = router;
