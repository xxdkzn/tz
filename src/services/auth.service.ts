import { UserService } from './user.service';
import { generateToken } from '../utils/jwt.util';
import { LoginDto, AuthResponse, UserResponse } from '../types/user.types';
import { UserStatus } from '../constants/user.constants';

export class AuthService {
  constructor(private userService: UserService) {}

  async register(data: {
    firstName: string;
    lastName: string;
    middleName?: string;
    dateOfBirth: string;
    email: string;
    password: string;
  }): Promise<AuthResponse> {
    const user = await this.userService.createUser(data);
    const userResponse = this.userService.toUserResponse(user);

    const token = generateToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      user: userResponse,
      token,
    };
  }

  async login(data: LoginDto): Promise<AuthResponse> {
    const user = await this.userService.findUserByEmail(data.email);

    if (!user) {
      throw new Error('Invalid email or password');
    }

    const isPasswordValid = await this.userService.verifyPassword(user, data.password);

    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }

    if (user.status !== UserStatus.ACTIVE) {
      throw new Error('User account is inactive');
    }

    const userResponse = this.userService.toUserResponse(user);

    const token = generateToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      user: userResponse,
      token,
    };
  }
}

export const authService = new AuthService(new UserService());

