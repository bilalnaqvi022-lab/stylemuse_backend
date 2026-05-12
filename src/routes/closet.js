const express = require('express');
const router = express.Router();
const closetController = require('../controllers/closetController');
const { protect } = require('../middleware/auth');

router.use(protect);

router.get('/', closetController.getItems);
router.post('/', closetController.addItem);
router.put('/:id', closetController.updateItem);
router.delete('/:id', closetController.deleteItem);
router.post('/:id/wear', closetController.logWear);

module.exports = router;
