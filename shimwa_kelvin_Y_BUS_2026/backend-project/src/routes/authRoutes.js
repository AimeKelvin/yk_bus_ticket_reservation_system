import { Router } from 'express';
import { asyncHandler } from '../utils/asyncHandler.js';
import { login, logout, me, register } from '../controllers/authController.js';
const router=Router();
router.post('/register',asyncHandler(register));
router.post('/login',asyncHandler(login));
router.get('/me',me);
router.post('/logout',logout);
export default router;
