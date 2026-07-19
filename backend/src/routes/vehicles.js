const express = require('express');
const router = express.Router();
const { logVehicle, getAllVehicles, logVehicleExit } = require('../controllers/vehicleController');

router.post('/', logVehicle);
router.get('/', getAllVehicles);
router.put('/:id/exit', logVehicleExit);

module.exports = router;