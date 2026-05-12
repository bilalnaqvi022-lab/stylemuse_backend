const CalendarEntry = require('../models/CalendarEntry');

// @GET /api/calendar — get all entries for user
exports.getEntries = async (req, res, next) => {
  try {
    const { month, year } = req.query;
    const filter = { user: req.user._id };

    if (month && year) {
      const monthStr = String(month).padStart(2, '0');
      filter.date = { $regex: `^${year}-${monthStr}` };
    }

    const entries = await CalendarEntry.find(filter).sort({ date: -1 });
    res.json({ success: true, entries });
  } catch (err) {
    next(err);
  }
};

// @POST /api/calendar — log or update outfit for a date
exports.logOutfit = async (req, res, next) => {
  try {
    const { date, outfitId, outfitTitle, outfitImageUrl, styleTag, note } = req.body;

    if (!date) {
      return res.status(400).json({ success: false, message: 'Date is required (YYYY-MM-DD)' });
    }

    const entry = await CalendarEntry.findOneAndUpdate(
      { user: req.user._id, date },
      { user: req.user._id, date, outfitId, outfitTitle, outfitImageUrl, styleTag, note },
      { upsert: true, new: true, runValidators: true }
    );

    res.json({ success: true, entry });
  } catch (err) {
    next(err);
  }
};

// @DELETE /api/calendar/:date — remove entry for a date
exports.deleteEntry = async (req, res, next) => {
  try {
    const { date } = req.params;

    await CalendarEntry.findOneAndDelete({ user: req.user._id, date });
    res.json({ success: true, message: 'Calendar entry removed' });
  } catch (err) {
    next(err);
  }
};
