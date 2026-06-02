const mongoose = require('mongoose');

const ItemSchema = new mongoose.Schema({
  shop: { type: mongoose.Schema.Types.ObjectId, ref: 'Shop', required: true },
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  unit: { type: String, default: 'per item' } // e.g. "per plate", "per day"
}, { timestamps: true });

module.exports = mongoose.model('Item', ItemSchema);
