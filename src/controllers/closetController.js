const ClosetItem = require('../models/ClosetItem');

// @GET /api/closet
exports.getItems = async (req, res, next) => {
  try {
    const { category } = req.query;
    const filter = { user: req.user._id };
    if (category && category !== 'All') filter.category = category;

    const items = await ClosetItem.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, items });
  } catch (err) {
    next(err);
  }
};

// @POST /api/closet
exports.addItem = async (req, res, next) => {
  try {
    const { name, category, imagePath, brand, color, notes, costPrice } = req.body;

    if (!name || !category) {
      return res.status(400).json({ success: false, message: 'Name and category are required' });
    }

    const item = await ClosetItem.create({
      user: req.user._id,
      name: name.trim(),
      category,
      imagePath: imagePath || '',
      brand: brand || null,
      color: color || null,
      notes: notes || null,
      costPrice: costPrice || null,
    });

    res.status(201).json({ success: true, item });
  } catch (err) {
    next(err);
  }
};

// @PUT /api/closet/:id
exports.updateItem = async (req, res, next) => {
  try {
    const item = await ClosetItem.findOne({ _id: req.params.id, user: req.user._id });
    if (!item) {
      return res.status(404).json({ success: false, message: 'Item not found' });
    }

    const { name, category, brand, color, notes, costPrice } = req.body;
    if (name !== undefined) item.name = name.trim();
    if (category !== undefined) item.category = category;
    if (brand !== undefined) item.brand = brand;
    if (color !== undefined) item.color = color;
    if (notes !== undefined) item.notes = notes;
    if (costPrice !== undefined) item.costPrice = costPrice;

    await item.save();
    res.json({ success: true, item });
  } catch (err) {
    next(err);
  }
};

// @DELETE /api/closet/:id
exports.deleteItem = async (req, res, next) => {
  try {
    const item = await ClosetItem.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!item) {
      return res.status(404).json({ success: false, message: 'Item not found' });
    }

    res.json({ success: true, message: 'Item removed from closet' });
  } catch (err) {
    next(err);
  }
};

// @POST /api/closet/:id/wear — increment wear count
exports.logWear = async (req, res, next) => {
  try {
    const item = await ClosetItem.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $inc: { wearCount: 1 }, lastWorn: new Date() },
      { new: true }
    );

    if (!item) {
      return res.status(404).json({ success: false, message: 'Item not found' });
    }

    res.json({ success: true, item });
  } catch (err) {
    next(err);
  }
};
