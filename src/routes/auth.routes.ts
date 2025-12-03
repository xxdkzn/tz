import { Router } from 'express';
import { authController } from '../controllers/auth.controller';
import { registerValidator, loginValidator } from '../validators/user.validator';
import { handleValidationErrors } from '../middleware/validation.middleware';

const router = Router();

router.post(
  '/register',
  registerValidator,
  handleValidationErrors,
  authController.register.bind(authController)
);

router.post(
  '/login',
  loginValidator,
  handleValidationErrors,
  authController.login.bind(authController)
);

export default router;

