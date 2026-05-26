import { Router } from 'express';
import { createBooking, myBookings, report } from '../controllers/bookingController.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';
const router=Router(); router.post('/',requireRole('customer'),asyncHandler(createBooking)); router.get('/mine',requireRole('customer'),asyncHandler(myBookings)); router.get('/report',requireRole('manager'),asyncHandler(report)); export default router;
