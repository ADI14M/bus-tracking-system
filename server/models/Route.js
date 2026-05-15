const mongoose = require('mongoose');

const routeSchema = new mongoose.Schema({
  routeName: { type: String, required: true, unique: true },
  stops: [{ type: String }],
  coordinates: [{
    lat: { type: Number },
    lng: { type: Number }
  }]
}, { timestamps: true });

module.exports = mongoose.model('Route', routeSchema);
