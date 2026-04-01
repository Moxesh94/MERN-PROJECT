const express = require('express');
const router = express.Router();
const { getCars, getCarById, addCar, updateCar, deleteCar, toggleAvailability } = require('../controllers/carController');
const { protect, authorize } = require('../middleware/auth');

// public routes
router.get('/', getCars);
router.get('/:id', getCarById);

// admin only routes
router.post('/', protect, authorize('admin'), addCar);
router.put('/:id', protect, authorize('admin'), updateCar);
router.delete('/:id', protect, authorize('admin'), deleteCar);

// staff can toggle availability
router.put('/:id/availability', protect, authorize('staff', 'admin'), toggleAvailability);

module.exports = router;
