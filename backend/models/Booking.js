const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  customerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  teamId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Optional, assigned if booked directly with a team
  eventName: { type: String, required: true },
  eventType: { type: String, required: true },
  budget: { type: Number, required: true },
  comboName: { type: String, required: true },
  status: { type: String, default: 'Confirmed' },
  date: { type: String, required: true },
  location: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);
