import { User } from '@prisma/client';
import { prisma } from '../config/database';
import { hashPassword, comparePassword } from '../utils/password.util';
import { CreateUserDto, UserResponse } from '../types/user.types';
import { UserRole, UserStatus } from '../constants/user.constants';

export class UserService {
  async createUser(data: CreateUserDto): Promise<User> {
    const existingUser = await prisma.user.findUnique({
      where: { email: data.email },
    });

    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    const hashedPassword = await hashPassword(data.password);

    return prisma.user.create({
      data: {
        firstName: data.firstName,
        lastName: data.lastName,
        middleName: data.middleName,
        dateOfBirth: new Date(data.dateOfBirth),
        email: data.email,
        password: hashedPassword,
        role: UserRole.USER as string,
        status: UserStatus.ACTIVE as string,
      },
    });
  }

  async findUserByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: { email },
    });
  }

  async findUserById(id: string): Promise<User | null> {
    return prisma.user.findUnique({
      where: { id },
    });
  }

  async getAllUsers(): Promise<UserResponse[]> {
    const users = await prisma.user.findMany();

    return users.map(user => this.toUserResponse(user));
  }

  async toggleUserStatus(id: string): Promise<UserResponse> {
    const user = await prisma.user.findUnique({
      where: { id },
    });

    if (!user) {
      throw new Error('User not found');
    }

    const newStatus = user.status === UserStatus.ACTIVE ? (UserStatus.INACTIVE as string) : (UserStatus.ACTIVE as string);

    const updatedUser = await prisma.user.update({
      where: { id },
      data: { status: newStatus },
    });

    return this.toUserResponse(updatedUser);
  }

  async verifyPassword(user: User, password: string): Promise<boolean> {
    return comparePassword(password, user.password);
  }

  toUserResponse(user: User): UserResponse {
    return {
      id: user.id,
      firstName: user.firstName,
      lastName: user.lastName,
      middleName: user.middleName,
      dateOfBirth: user.dateOfBirth,
      email: user.email,
      role: user.role,
      status: user.status,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}

export const userService = new UserService();

