const express = require('express');
const Articulo = require('../models/Articulo');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    const doc = new Articulo({ ...req.body, createdBy: req.user._id });
    await doc.save();
    res.status(201).json(doc);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error servidor');
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const articulos = await Articulo.find().sort({ createdAt: -1 });
    res.json(articulos);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error servidor');
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    const articulo = await Articulo.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!articulo) return res.status(404).json({ msg: 'No encontrado' });
    res.json(articulo);
  } catch (err) {
    console.error(err);
    res.status(500).send('Error servidor');
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const articulo = await Articulo.findByIdAndDelete(req.params.id);
    if (!articulo) return res.status(404).json({ msg: 'No encontrado' });
    res.json({ msg: 'Eliminado' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error servidor');
  }
});

module.exports = router;
