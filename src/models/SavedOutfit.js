const mongoose = require('mongoose');

const savedOutfitSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  outfit: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Outfit',
    required: true,
  },
}, { timestamps: true });

// Unique per user+outfit
savedOutfitSchema.index({ user: 1, outfit: 1 }, { unique: true });

module.exports = mongoose.model('SavedOutfit', savedOutfitSchema);
