const mongoose = require('mongoose');

const MarcaRoupaSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  paisOrigem: { type: String, required: true },
  estiloPrincipal: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('MarcaRoupa', MarcaRoupaSchema);