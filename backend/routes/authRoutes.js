import express from 'express';
import { loginUser, registerUser, getAllStudents, getAllUsers } from '../controllers/authController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/login', loginUser);
router.post('/register', registerUser);
router.get('/students', protect, admin, getAllStudents);
router.get('/users', protect, admin, getAllUsers);

export default router;
