import { prisma } from '../config/prisma';
import { CreateTrainerInput, UpdateTrainerInput } from '../validators/trainer.validator';
import { AppError } from '../middlewares/error.middleware';
import { hashPassword } from '../utils/password.util';
import { Role } from '@prisma/client';

export class TrainerService {
  static async getAllTrainers() {
    return prisma.trainer.findMany({
      include: {
        user: { select: { email: true } },
        schedules: {
          include: {
            class: true,
          },
        },
      },
      orderBy: { fullName: 'asc' },
    });
  }

  static async getTrainerById(id: string) {
    const trainer = await prisma.trainer.findUnique({
      where: { id },
      include: {
        user: { select: { email: true } },
        schedules: {
          include: {
            class: true,
            bookings: {
              include: {
                member: true,
              },
            },
          },
        },
      },
    });

    if (!trainer) throw new AppError('Trainer tidak ditemukan', 404);
    return trainer;
  }

  static async createTrainer(input: CreateTrainerInput) {
    const existing = await prisma.user.findUnique({ where: { email: input.email } });
    if (existing) throw new AppError('Email sudah terdaftar', 400);

    const hashedPassword = await hashPassword(input.password);

    const user = await prisma.user.create({
      data: {
        email: input.email,
        password: hashedPassword,
        role: Role.TRAINER,
        trainer: {
          create: {
            fullName: input.fullName,
            phone: input.phone,
            bio: input.bio,
            specialization: input.specialization,
            profilePicture: input.profilePicture,
          },
        },
      },
      include: {
        trainer: true,
      },
    });

    return user.trainer;
  }

  static async updateTrainer(id: string, input: UpdateTrainerInput) {
    await this.getTrainerById(id);
    return prisma.trainer.update({
      where: { id },
      data: input,
      include: { user: { select: { email: true } } },
    });
  }

  static async deleteTrainer(id: string) {
    const trainer = await this.getTrainerById(id);
    if (trainer.userId) {
      await prisma.user.delete({ where: { id: trainer.userId } });
    } else {
      await prisma.trainer.delete({ where: { id } });
    }
    return { message: 'Trainer berhasil dihapus' };
  }
}
