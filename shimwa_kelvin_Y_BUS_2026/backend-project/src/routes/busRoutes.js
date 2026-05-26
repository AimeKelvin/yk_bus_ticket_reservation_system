import { Router } from 'express';
import { createBus, deleteBus, getBuses, updateBus } from '../controllers/busController.js';
import { requireRole } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';
const router=Router(); router.get('/',requireRole('manager'),asyncHandler(getBuses)); router.post('/',requireRole('manager'),asyncHandler(createBus)); router.put('/:id',requireRole('manager'),asyncHandler(updateBus)); router.delete('/:id',requireRole('manager'),asyncHandler(deleteBus)); export default router;
