const express = require('express');
const router = express.Router();
const { upload } = require('../middleware/upload');
const uploadController = require('../controllers/uploadController');
const { protect } = require('../middleware/auth');

// POST /api/upload/image
router.post('/image', protect, upload.single('image'), uploadController.uploadImage);

module.exports = router;
