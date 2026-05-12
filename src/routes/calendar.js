const express = require('express');
const router = express.Router();
const calendarController = require('../controllers/calendarController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/', calendarController.getEntries);
router.post('/', calendarController.logOutfit);
router.delete('/:date', calendarController.deleteEntry);

module.exports = router;
