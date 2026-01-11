const express = require('express');
const Salon = require('../models/Saloon');
const { authMiddleware, authorizeRoles } = require('../middleware/auth');
const router = express.Router();


router.post('/', async (req, res) => {
  try {
    const salon = new Salon(req.body);
    await salon.save();
    res.status(201).json({ message: 'Salon created', salon });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error', error: err });
  }
});


router.get('/', async (req, res) => {
  try {
    const salons = await Salon.find();
    res.json(salons);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err });
  }
});




router.put('/:id', authMiddleware, authorizeRoles('Admin', 'SalonOwner'), async (req, res) => {
  try {
    const salon = await Salon.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!salon) return res.status(404).json({ message: 'Salon not found' });
    res.json({ message: 'Salon updated', salon });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err });
  }
});


router.delete('/:id', async (req, res) => {
  try {
    const salon = await Salon.findByIdAndDelete(req.params.id);
    if (!salon) return res.status(404).json({ message: 'Salon not found' });
    res.json({ message: 'Salon deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err });
  }
});

//adding nearby route
// GET nearby salons
// ?lat=28.6692&lng=77.4538&radius=5
router.get('/nearby', async (req, res) => {
  try {
    const { lat, lng, radius } = req.query;

    if (!lat || !lng || !radius) {
      return res.status(400).json({ message: "lat, lng, and radius are required" });
    }

    const latitude = parseFloat(lat);
    const longitude = parseFloat(lng);
    const distanceInKm = parseFloat(radius);

    // Geo query assuming your Salon schema has location: { type: "Point", coordinates: [lng, lat] }
    const salons = await Salon.find({
      location: {
        $geoWithin: {
          $centerSphere: [[longitude, latitude], distanceInKm / 6378.1] // radius in radians
        }
      }
    });

    res.json(salons);
  } catch (err) {
    console.error("Error in /nearby:", err);
    res.status(500).json({ message: "Server error" });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const salon = await Salon.findById(req.params.id);
    if (!salon) return res.status(404).json({ message: 'Salon not found' });
    res.json(salon);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err });
  }
});


module.exports = router;
