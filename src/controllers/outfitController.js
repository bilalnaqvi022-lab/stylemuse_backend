const Outfit = require('../models/Outfit');
const SavedOutfit = require('../models/SavedOutfit');

// @GET /api/outfits
exports.getOutfits = async (req, res, next) => {
  try {
    const { styleTag, search, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (styleTag && styleTag !== 'All') filter.styleTag = styleTag;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { styleTag: { $regex: search, $options: 'i' } },
      ];
    }

    const outfits = await Outfit.find(filter)
      .sort({ isTrending: -1, createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Outfit.countDocuments(filter);

    // Get saved outfits for this user
    const savedIds = req.user
      ? (await SavedOutfit.find({ user: req.user._id }).select('outfit')).map(s => s.outfit.toString())
      : [];

    const outfitsWithSaved = outfits.map(o => ({
      ...o.toJSON(),
      isSaved: savedIds.includes(o._id.toString()),
    }));

    res.json({ success: true, outfits: outfitsWithSaved, total, page: Number(page) });
  } catch (err) {
    next(err);
  }
};

// @GET /api/outfits/trending
exports.getTrending = async (req, res, next) => {
  try {
    const outfits = await Outfit.find({ isTrending: true }).limit(8);

    const savedIds = req.user
      ? (await SavedOutfit.find({ user: req.user._id }).select('outfit')).map(s => s.outfit.toString())
      : [];

    const result = outfits.map(o => ({
      ...o.toJSON(),
      isSaved: savedIds.includes(o._id.toString()),
    }));

    res.json({ success: true, outfits: result });
  } catch (err) {
    next(err);
  }
};

// @GET /api/outfits/:id
exports.getOutfitById = async (req, res, next) => {
  try {
    const outfit = await Outfit.findById(req.params.id);
    if (!outfit) {
      return res.status(404).json({ success: false, message: 'Outfit not found' });
    }

    const isSaved = req.user
      ? !!(await SavedOutfit.findOne({ user: req.user._id, outfit: outfit._id }))
      : false;

    res.json({ success: true, outfit: { ...outfit.toJSON(), isSaved } });
  } catch (err) {
    next(err);
  }
};

// @GET /api/outfits/saved
exports.getSavedOutfits = async (req, res, next) => {
  try {
    const saved = await SavedOutfit.find({ user: req.user._id })
      .populate('outfit')
      .sort({ createdAt: -1 });

    const outfits = saved
      .filter(s => s.outfit)
      .map(s => ({ ...s.outfit.toJSON(), isSaved: true }));

    res.json({ success: true, outfits });
  } catch (err) {
    next(err);
  }
};

// @POST /api/outfits/saved/:outfitId
exports.saveOutfit = async (req, res, next) => {
  try {
    const outfit = await Outfit.findById(req.params.outfitId);
    if (!outfit) {
      return res.status(404).json({ success: false, message: 'Outfit not found' });
    }

    await SavedOutfit.findOneAndUpdate(
      { user: req.user._id, outfit: outfit._id },
      { user: req.user._id, outfit: outfit._id },
      { upsert: true, new: true }
    );

    res.json({ success: true, message: 'Outfit saved to closet' });
  } catch (err) {
    next(err);
  }
};

// @DELETE /api/outfits/saved/:outfitId
exports.unsaveOutfit = async (req, res, next) => {
  try {
    await SavedOutfit.findOneAndDelete({ user: req.user._id, outfit: req.params.outfitId });
    res.json({ success: true, message: 'Outfit removed from closet' });
  } catch (err) {
    next(err);
  }
};
