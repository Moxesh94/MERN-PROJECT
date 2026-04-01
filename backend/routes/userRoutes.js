const express = require('express');
const router = express.Router();
const { getUsers, updateUserRole, deleteUser } = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');

// all routes are admin only
router.use(protect);
router.use(authorize('admin'));

router.get('/', getUsers);
router.put('/:id', updateUserRole);
router.delete('/:id', deleteUser);

module.exports = router;
