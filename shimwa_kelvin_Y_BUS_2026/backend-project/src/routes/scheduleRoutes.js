import { Router } from 'express';
import { createSchedule, deleteSchedule, getActiveSchedules, getSchedules, getSeats, updateSchedule } from '../controllers/scheduleController.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';
const router=Router(); router.get('/active',requireAuth,asyncHandler(getActiveSchedules)); router.get('/',requireRole('manager'),asyncHandler(getSchedules)); router.get('/:id/seats',requireAuth,asyncHandler(getSeats)); router.post('/',requireRole('manager'),asyncHandler(createSchedule)); router.put('/:id',requireRole('manager'),asyncHandler(updateSchedule)); router.delete('/:id',requireRole('manager'),asyncHandler(deleteSchedule)); export default router;
