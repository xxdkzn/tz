import { Router } from 'express';
import { userController } from '../controllers/user.controller';
import { authenticate, requireAdmin, requireOwnerOrAdmin } from '../middleware/auth.middleware';

const router = Router();

// Порядок важен: более специфичные маршруты должны быть определены первыми
router.get(
  '/',
  authenticate,
  requireAdmin,
  userController.getAllUsers.bind(userController)
);

router.get(
  '/:id',
  authenticate,
  requireOwnerOrAdmin,
  userController.getUserById.bind(userController)
);

router.patch(
  '/:id/status',
  authenticate,
  requireOwnerOrAdmin,
  userController.toggleUserStatus.bind(userController)
);

export default router;

