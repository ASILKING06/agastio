const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');

router.get('/profile', auth, (req, res) => {
  res.json({ message: 'This is a protected profile route', userId: req.user.id });
});

module.exports = router;
