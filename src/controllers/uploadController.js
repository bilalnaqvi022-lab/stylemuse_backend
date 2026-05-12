const { uploadToCloudinary } = require('../middleware/upload');

// POST /api/upload/image
exports.uploadImage = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No image file provided' });
    }

    const folder = req.body.folder || 'stylemuse/closet';
    const url = await uploadToCloudinary(req.file.buffer, folder);

    res.json({
      success: true,
      url,
      message: 'Image uploaded successfully',
    });
  } catch (err) {
    console.error('Cloudinary upload error:', err);
    next(err);
  }
};
