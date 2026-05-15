const express = require('express');
const router = express.Router();
const { getBuses, getBusById, updateBusLocation, createBus, updateBusStatus } = require('../controllers/busController');
const { protect, admin, driver } = require('../middleware/auth');

router.route('/')
  .get(getBuses)
  .post(protect, admin, createBus);

router.route('/:id')
  .get(getBusById);

router.route('/:id/location')
  .put(protect, driver, updateBusLocation);

router.route('/:id/status')
  .put(protect, driver, updateBusStatus);

module.exports = router;
