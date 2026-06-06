const router = require("express").Router();
const vehicleController = require("../controllers/vehicleController");

router.get("/", vehicleController.getVehicles);
router.post("/", vehicleController.createVehicle);
router.get("/:plate_number", vehicleController.getVehicleDetails);
router.get("/:plate_number/location", vehicleController.getVehicleLocation);
router.get("/:plate_number/routes", vehicleController.getVehicleRoutes);

module.exports = router;