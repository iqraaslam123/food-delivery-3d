import { Router } from 'express';
import {
  getFoods,
  getFood,
  createFood,
  updateFood,
  deleteFood,
} from '../controllers/foodController.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

router.get('/', asyncHandler(getFoods));
router.get('/:id', asyncHandler(getFood));
router.post('/', protect, adminOnly, asyncHandler(createFood));
router.put('/:id', protect, adminOnly, asyncHandler(updateFood));
router.delete('/:id', protect, adminOnly, asyncHandler(deleteFood));

export default router;
