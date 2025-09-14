const mongoose = require('mongoose');

const ArticuloSchema = new mongoose.Schema({
  articulo: { type: String, required: true },
  marca: { type: String },
  serial: { type: String },
  placa: { type: String },
  categoria: { type: String },
  estado: { type: String, enum: ['nuevo', 'dañado', 'funcional'], default: 'funcional' },
  fechaIngreso: { type: Date, default: Date.now },
  stockMinimo: { type: Number, default: 0 },
  cantidadStock: { type: Number, default: 0 },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Articulo', ArticuloSchema);
