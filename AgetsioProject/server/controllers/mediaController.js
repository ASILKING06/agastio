const cloudinary = require('../utils/cloudinary');

exports.uploadMedia = async (req, res) => {
  try {
    const result = await cloudinary.uploader.upload_stream({ resource_type: 'auto' }, (error, result) => {
      if (error) return res.status(500).json({ error });
      res.json({ url: result.secure_url });
    }).end(req.file.buffer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
