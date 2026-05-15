const mongoose = require('mongoose');

const busPassSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  passNumber: { type: String, required: true, unique: true },
  validity: { type: Date, required: true },
  route: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('BusPass', busPassSchema);
