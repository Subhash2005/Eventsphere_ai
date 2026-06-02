const mongoose = require('mongoose');

const ShopSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  category: { 
    type: String, 
    enum: ['Venue', 'Catering', 'Decoration', 'DJ & Sound', 'Photography', 'Invitation', 'Make-up Artist', 'Transportation', 'Entertainment'], 
    required: true 
  },
  location: { type: String, required: true },
  image: { type: String, default: '/images/venue.png' },
  rating: { type: Number, default: 0 },
  reviews: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Shop', ShopSchema);
