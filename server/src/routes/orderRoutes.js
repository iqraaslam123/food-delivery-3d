import { Router } from 'express';
import {
  createOrder,
  getMyOrders,
  getOrder,
  getAllOrders,
  updateOrderStatus,
} from '../controllers/orderController.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const router = Router();

router.post('/', protect, asyncHandler(createOrder));
router.get('/mine', protect, asyncHandler(getMyOrders));
router.get('/all', protect, adminOnly, asyncHandler(getAllOrders));
router.get('/:id', protect, asyncHandler(getOrder));
router.put('/:id/status', protect, adminOnly, asyncHandler(updateOrderStatus));

export default router;
