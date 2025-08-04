const express = require('express');
const router = express.Router();
const { authenticate, requireAdmin, requireUser } = require('../middleware/auth');
const {
  getProfile,
  updateProfile,
  changePassword,
  getAllUsers,
  getUserById,
  updateUserById,
  deleteUserById,
  deactivateAccount
} = require('../controllers/userController');

// User profile routes (authenticated users)
router.get('/profile', authenticate, getProfile);
router.put('/profile', authenticate, updateProfile);
router.put('/change-password', authenticate, changePassword);
router.put('/deactivate', authenticate, deactivateAccount);

// Admin routes (admin only)
router.get('/', authenticate, requireAdmin, getAllUsers);
router.get('/:id', authenticate, requireAdmin, getUserById);
router.put('/:id', authenticate, requireAdmin, updateUserById);
router.delete('/:id', authenticate, requireAdmin, deleteUserById);

module.exports = router; 