const router = require('express').Router();

const trackerController = require('../controllers/trackerController');

router.get('/', trackerController.getTrackers);
router.post('/', trackerController.createTracker);

module.exports = router;