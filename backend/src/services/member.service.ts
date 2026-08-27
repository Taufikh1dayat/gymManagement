import { prisma } from '../config/prisma';
import { CreateMemberInput, UpdateMemberInput } from '../validators/member.validator';
import { AppError } from '../middlewares/error.middleware';
import { hashPassword } from '../utils/password.util';
import { Role } from '@prisma/client';

export class MemberService {
  static async getAllMembers(search?: string, page = 1, limit = 20) {
    const skip = (page - 1) * limit;

    const where: any = {};
    if (search) {
      where.OR = [
        { fullName: { contains: search } },
        { phone: { contains: search } },
        { user: { email: { contains: search } } },
      ];
    }

    const [members, total] = await Promise.all([
      prisma.member.findMany({
        where,
        include: {
          user: {
            select: { id: true, email: true, role: true, createdAt: true },
          },
          memberships: {
            include: { plan: true },
            orderBy: { createdAt: 'desc' },
            take: 1,
          },
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      prisma.member.count({ where }),
    ]);

    return {
      members,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  static async getMemberById(id: string) {
    const member = await prisma.member.findUnique({
      where: { id },
      include: {
        user: {
          select: { id: true, email: true, role: true, createdAt: true },
        },
        memberships: {
          include: { plan: true, payments: true },
          orderBy: { createdAt: 'desc' },
        },
        attendances: {
          orderBy: { checkInTime: 'desc' },
          take: 20,
        },
        classBookings: {
          include: {
            schedule: {
              include: { class: true, trainer: true },
            },
          },
          orderBy: { bookingDate: 'desc' },
          take: 10,
        },
      },
    });

    if (!member) {
      throw new AppError('Member tidak ditemukan', 404);
    }

    return member;
  }

  static async createMember(input: CreateMemberInput) {
    const existing = await prisma.user.findUnique({
      where: { email: input.email },
    });

    if (existing) {
      throw new AppError('Email sudah terdaftar', 400);
    }

    const hashedPassword = await hashPassword(input.password);

    const user = await prisma.user.create({
      data: {
        email: input.email,
        password: hashedPassword,
        role: Role.MEMBER,
        member: {
          create: {
            fullName: input.fullName,
            phone: input.phone,
            address: input.address,
            emergencyContact: input.emergencyContact,
          },
        },
      },
      include: {
        member: true,
      },
    });

    return user.member;
  }

  static async updateMember(id: string, input: UpdateMemberInput) {
    const existing = await prisma.member.findUnique({ where: { id } });
    if (!existing) {
      throw new AppError('Member tidak ditemukan', 404);
    }

    const updated = await prisma.member.update({
      where: { id },
      data: input,
      include: {
        user: {
          select: { id: true, email: true, role: true },
        },
      },
    });

    return updated;
  }

  static async deleteMember(id: string) {
    const member = await prisma.member.findUnique({ where: { id } });
    if (!member) {
      throw new AppError('Member tidak ditemukan', 404);
    }

    if (member.userId) {
      await prisma.user.delete({ where: { id: member.userId } });
    } else {
      await prisma.member.delete({ where: { id } });
    }

    return { message: 'Member berhasil dihapus' };
  }
}
