import { prisma } from '../config/prisma';
import { RegisterInput, LoginInput } from '../validators/auth.validator';
import { hashPassword, comparePassword } from '../utils/password.util';
import { generateToken } from '../utils/jwt.util';
import { AppError } from '../middlewares/error.middleware';
import { Role } from '@prisma/client';

export class AuthService {
  static async register(input: RegisterInput) {
    const existingUser = await prisma.user.findUnique({
      where: { email: input.email },
    });

    if (existingUser) {
      throw new AppError('Email is already registered', 400);
    }

    const hashedPassword = await hashPassword(input.password);
    const role = input.role || Role.MEMBER;

    const user = await prisma.user.create({
      data: {
        email: input.email,
        password: hashedPassword,
        role,
        ...(role === Role.MEMBER && {
          member: {
            create: {
              fullName: input.fullName,
              phone: input.phone,
              address: input.address,
              emergencyContact: input.emergencyContact,
            },
          },
        }),
        ...(role === Role.TRAINER && {
          trainer: {
            create: {
              fullName: input.fullName,
              phone: input.phone,
            },
          },
        }),
      },
      include: {
        member: true,
        trainer: true,
      },
    });

    const tokenPayload = {
      userId: user.id,
      email: user.email,
      role: user.role,
      memberId: user.member?.id,
      trainerId: user.trainer?.id,
    };

    const token = generateToken(tokenPayload);

    return {
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        member: user.member,
        trainer: user.trainer,
      },
      token,
    };
  }

  static async login(input: LoginInput) {
    const user = await prisma.user.findUnique({
      where: { email: input.email },
      include: {
        member: true,
        trainer: true,
      },
    });

    if (!user) {
      throw new AppError('Invalid email or password', 401);
    }

    const isMatch = await comparePassword(input.password, user.password);
    if (!isMatch) {
      throw new AppError('Invalid email or password', 401);
    }

    const tokenPayload = {
      userId: user.id,
      email: user.email,
      role: user.role,
      memberId: user.member?.id,
      trainerId: user.trainer?.id,
    };

    const token = generateToken(tokenPayload);

    return {
      user: {
        id: user.id,
        email: user.email,
        role: user.role,
        member: user.member,
        trainer: user.trainer,
      },
      token,
    };
  }

  static async getMe(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        email: true,
        role: true,
        createdAt: true,
        member: {
          include: {
            memberships: {
              include: { plan: true },
              orderBy: { createdAt: 'desc' },
              take: 1,
            },
          },
        },
        trainer: true,
      },
    });

    if (!user) {
      throw new AppError('User not found', 404);
    }

    return user;
  }
}
