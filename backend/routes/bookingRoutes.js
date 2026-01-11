const express = require('express');
const Booking = require('../models/Booking');
const router = express.Router();

// Create booking
const { authMiddleware, authorizeRoles } = require('../middleware/auth');

// Only logged-in users can create booking
router.post('/', authMiddleware, authorizeRoles('customer'), async (req, res) => {
  try {
    // Automatically link booking to logged-in user
    req.body.userId = req.user.id;
    const booking = new Booking(req.body);
    await booking.save();
    res.status(201).json({ message: 'Booking created', booking });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err });
  }
});

// Only salon owners can see/update their own bookings
router.get('/my', authMiddleware, authorizeRoles('SalonOwner'), async (req, res) => {
  try {
    const bookings = await Booking.find({ salonId: req.user.salonId }) // you need to store salonId in JWT for owners
      .populate('userId', 'name email')
      .populate('serviceId', 'name category price');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err });
  }
});

// Get single booking
router.get('/:id', async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('userId', 'name email')
      .populate('salonId', 'name address')
      .populate('serviceId', 'name category price');
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err });
  }
});

// Update booking
router.put('/:id', async (req, res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    res.json({ message: 'Booking updated', booking });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err });
  }
});

// Delete booking
router.delete('/:id', async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    res.json({ message: 'Booking deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err });
  }
});

// Admin routes
router.get('/all', authMiddleware, authorizeRoles('Admin'), async (req, res) => {
  const bookings = await Booking.find()
    .populate('userId', 'name email')
    .populate('salonId', 'name address')
    .populate('serviceId', 'name category price');
  res.json(bookings);
});

module.exports = router;
