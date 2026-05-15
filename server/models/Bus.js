const mongoose = require('mongoose');

const busSchema = new mongoose.Schema({
  busNumber: { type: String, required: true, unique: true },
  routeName: { type: String, required: true },
  driverName: { type: String },
  driverId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  capacity: { type: Number, default: 50 },
  currentLocation: {
    lat: { type: Number, default: 0 },
    lng: { type: Number, default: 0 }
  },
  status: { type: String, enum: ['active', 'inactive', 'maintenance'], default: 'inactive' }
}, { timestamps: true });

module.exports = mongoose.model('Bus', busSchema);
