const router = require('express').Router();

const driverController = require('../controllers/driverController');

router.get('/', driverController.getDrivers);

router.post('/', driverController.createDriver);

module.exports = router;