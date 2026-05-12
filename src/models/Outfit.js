const mongoose = require('mongoose');

const outfitItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  brand: { type: String, default: null },
  price: { type: String, default: null },
}, { _id: false });

const outfitSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  styleTag: {
    type: String,
    required: true,
    enum: ['Casual','Formal','Bohemian','Streetwear','Minimal','Evening',
           'Resort','Athleisure','Academic','Feminine','Seasonal'],
  },
  imageUrl: { type: String, required: true },
  items: [outfitItemSchema],
  isTrending: { type: Boolean, default: false },
  tags: [String],
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
});

outfitSchema.index({ styleTag: 1 });
outfitSchema.index({ isTrending: 1 });

module.exports = mongoose.model('Outfit', outfitSchema);
