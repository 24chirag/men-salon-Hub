const mongoose = require('mongoose');


const serviceSchema = new mongoose.Schema({
  salonId: { type: mongoose.Schema.Types.ObjectId, ref: 'Salon', required: true },
  name: { type: String, required: true, trim: true },   // e.g., Haircut, Beard Trim
  category: { type: String, enum: ['haircut', 'beard', 'facial', 'massage'], required: true },
  price: { type: Number, required: true },
  duration: { type: Number, required: true }  // duration in minutes
}, { timestamps: true });

const Service = mongoose.model('Service', serviceSchema);
module.exports = Service;
