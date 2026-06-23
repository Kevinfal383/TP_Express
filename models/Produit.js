const mongoose = require('mongoose');

const itemSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  prix: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Item', itemSchema);