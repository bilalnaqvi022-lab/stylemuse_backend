const express = require('express');
const router = express.Router();
const outfitController = require('../controllers/outfitController');
const { protect } = require('../middleware/auth');

// Optional auth middleware — attaches user if token present
const optionalAuth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (token) {
      const jwt = require('jsonwebtoken');
      const User = require('../models/User');
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
    }
  } catch (_) {}
  next();
};

router.get('/', optionalAuth, outfitController.getOutfits);
router.get('/trending', optionalAuth, outfitController.getTrending);
router.get('/saved', protect, outfitController.getSavedOutfits);
router.get('/:id', optionalAuth, outfitController.getOutfitById);
router.post('/saved/:outfitId', protect, outfitController.saveOutfit);
router.delete('/saved/:outfitId', protect, outfitController.unsaveOutfit);

module.exports = router;
