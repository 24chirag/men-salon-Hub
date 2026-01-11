const express = require('express');
const Service = require('../models/Services');
const router = express.Router();



// Create a new service
router.post('/', async (req, res) => {
  try {
    const service = new Service(req.body);
    await service.save();
    res.status(201).json({ message: 'Service created', service });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error', error: err });
  }
});
// Get all services
router.get('/', async (req, res) => {
  try {
    const services = await Service.find().populate('salonId', 'name address');
    res.json(services);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err });
  }
});

// Get a service by ID
router.get('/:id', async (req, res) => {
  try {
    const service = await Service.findById(req.params.id).populate('salonId', 'name address');
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.json(service);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err });
  }
});

// Update a service by ID

router.put('/:id', async (req, res) => {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.json({ message: 'Service updated', service });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err });
  }
});

// Delete a service by ID

router.delete('/:id', async (req, res) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.json({ message: 'Service deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err });
  }
});
module.exports = router;