const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

// Create a new booking
router.post('/', async (req, res) => {
  try {
    const { customerId, teamId, eventName, eventType, budget, comboName, date, location } = req.body;
    const booking = new Booking({
      customerId,
      teamId,
      eventName,
      eventType,
      budget,
      comboName,
      date,
      location
    });
    await booking.save();
    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create booking', details: error.message });
  }
});

// Get bookings (filtered by customerId or teamId)
router.get('/', async (req, res) => {
  try {
    const { customerId, teamId } = req.query;
    let filter = {};
    if (customerId) filter.customerId = customerId;
    if (teamId) filter.teamId = teamId;
    
    // In a real app we'd populate customer/team details
    const bookings = await Booking.find(filter).sort({ createdAt: -1 });
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch bookings', details: error.message });
  }
});

module.exports = router;
