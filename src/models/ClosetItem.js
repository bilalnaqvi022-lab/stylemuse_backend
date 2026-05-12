const mongoose = require('mongoose');

const closetItemSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  name: { type: String, required: true, trim: true },
  category: {
    type: String,
    required: true,
    enum: ['Tops','Bottoms','Dresses','Outerwear','Shoes','Accessories','Bags'],
  },
  imagePath: { type: String, default: '' },
  brand: { type: String, default: null },
  color: { type: String, default: null },
  notes: { type: String, default: null },
  wearCount: { type: Number, default: 0 },
  lastWorn: { type: Date, default: null },
  costPrice: { type: Number, default: null },
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
});

// Virtual: cost per wear
closetItemSchema.virtual('costPerWear').get(function () {
  if (!this.costPrice || this.wearCount === 0) return null;
  return (this.costPrice / this.wearCount).toFixed(2);
});

closetItemSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.__v;
  return obj;
};

module.exports = mongoose.model('ClosetItem', closetItemSchema);
