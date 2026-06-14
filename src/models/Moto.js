const mongoose = require('mongoose');

const MotoSchema = new mongoose.Schema({
  marca: { type: String, required: true },
  modelo: { type: String, required: true },
  cilindrada: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Moto', MotoSchema);