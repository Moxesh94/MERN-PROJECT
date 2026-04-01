const express = require('express');
const router = express.Router();
const { createBooking, getAllBookings, getMyBookings, updateBookingStatus, cancelBooking, makePayment, getStats } = require('../controllers/bookingController');
const { protect, authorize } = require('../middleware/auth');

// all booking routes need authentication
router.use(protect);

// stats route must come before /:id routes to avoid conflict
router.get('/stats', authorize('staff', 'admin'), getStats);

// customer routes
router.post('/', authorize('customer'), createBooking);
router.get('/my', authorize('customer'), getMyBookings);
router.put('/:id/cancel', authorize('customer'), cancelBooking);
router.put('/:id/pay', authorize('customer'), makePayment);

// staff/admin routes
router.get('/', authorize('staff', 'admin'), getAllBookings);
router.put('/:id/status', authorize('staff', 'admin'), updateBookingStatus);

module.exports = router;
