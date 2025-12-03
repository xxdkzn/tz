import { Request, Response } from 'express';
import { userService } from '../services/user.service';

export class UserController {
  async getUserById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const user = await userService.findUserById(id);

      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      const userResponse = userService.toUserResponse(user);

      return res.status(200).json({
        message: 'User retrieved successfully',
        data: userResponse,
      });
    } catch (error: any) {
      return res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getAllUsers(req: Request, res: Response) {
    try {
      const users = await userService.getAllUsers();

      return res.status(200).json({
        message: 'Users retrieved successfully',
        data: users,
        count: users.length,
      });
    } catch (error: any) {
      return res.status(500).json({ error: 'Internal server error' });
    }
  }

  async toggleUserStatus(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const user = await userService.toggleUserStatus(id);

      return res.status(200).json({
        message: 'User status updated successfully',
        data: user,
      });
    } catch (error: any) {
      if (error.message === 'User not found') {
        return res.status(404).json({ error: error.message });
      }

      return res.status(500).json({ error: 'Internal server error' });
    }
  }
}

export const userController = new UserController();

