const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // Simple plain text for now as no bcrypt installed, but can upgrade later
  role: { 
    type: String, 
    enum: ['customer', 'team', 'vendor'], 
    required: true 
  },
  shopId: { type: mongoose.Schema.Types.ObjectId, ref: 'Shop' } // Only for vendors
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
