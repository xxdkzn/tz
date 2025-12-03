import { Request, Response } from 'express';
import { authService } from '../services/auth.service';
import { CreateUserDto, LoginDto } from '../types/user.types';

export class AuthController {
  async register(req: Request, res: Response) {
    try {
      const userData: CreateUserDto = req.body;
      const result = await authService.register(userData);

      return res.status(201).json({
        message: 'User registered successfully',
        data: result,
      });
    } catch (error: any) {
      if (error.message === 'User with this email already exists') {
        return res.status(409).json({ error: error.message });
      }

      return res.status(500).json({ error: 'Internal server error' });
    }
  }

  async login(req: Request, res: Response) {
    try {
      const loginData: LoginDto = req.body;
      const result = await authService.login(loginData);

      return res.status(200).json({
        message: 'Login successful',
        data: result,
      });
    } catch (error: any) {
      if (
        error.message === 'Invalid email or password' ||
        error.message === 'User account is inactive'
      ) {
        return res.status(401).json({ error: error.message });
      }

      return res.status(500).json({ error: 'Internal server error' });
    }
  }
}

export const authController = new AuthController();

