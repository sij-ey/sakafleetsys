const router = require('express').Router();

const trackingController = require('../controllers/trackingController');

router.post( '/location', trackingController.receiveLocation);
router.get( '/live', trackingController.getLiveVehicles);
router.get( '/history/:vehicleId', trackingController.getVehicleHistory);

module.exports = router;