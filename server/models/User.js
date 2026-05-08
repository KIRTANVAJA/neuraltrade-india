const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, unique: true },
  password: { type: String, required: true },
  balance: { type: Number, default: 1000000 },
  holdings: [
    {
      symbol: String,
      qty: Number,
      avgPrice: Number,
      type: { type: String, enum: ['equity', 'crypto', 'commodity'] }
    }
  ],
  watchlist: [String],
  connectedBrokers: [
    {
      name: String,
      accessToken: String,
      lastSync: Date
    }
  ],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
