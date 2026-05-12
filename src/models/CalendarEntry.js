const mongoose = require('mongoose');

const calendarEntrySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  date: { type: String, required: true }, // 'YYYY-MM-DD'
  outfitId: { type: String, default: null },
  outfitTitle: { type: String, default: null },
  outfitImageUrl: { type: String, default: null },
  styleTag: { type: String, default: null },
  note: { type: String, default: null },
}, { timestamps: true });

// One entry per user per date
calendarEntrySchema.index({ user: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('CalendarEntry', calendarEntrySchema);
