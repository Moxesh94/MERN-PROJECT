const express = require('express');
const router = express.Router();
const { register, login, forgotPassword, resetPassword, changePassword } = require('../controllers/authController');
const { protect } = require('../middleware/auth');

// public routes
router.post('/register', register);
router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password/:token', resetPassword);

// protected route
router.put('/change-password', protect, changePassword);

module.exports = router;
