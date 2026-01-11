const mongoose = require('mongoose');
const salonSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  ownerName: { type: String, required: true },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  address: { type: String, required: true },
  location: {
    type: {
      type: String,
      enum: ['Point'], // GeoJSON type
      required: true,
      default: 'Point'
    },
    coordinates: {
      type: [Number], // [longitude, latitude]
      required: true,
      index: '2dsphere'
    }
  },
  openingTime: { type: String, required: true },
  closingTime: { type: String, required: true }
}, { timestamps: true });

const Salon = mongoose.model('Salon', salonSchema);
module.exports = Salon;
