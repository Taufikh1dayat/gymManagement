import { prisma } from '../config/prisma';
import { AppError } from '../middlewares/error.middleware';
import { MembershipStatus } from '@prisma/client';

export class AttendanceService {
  static async checkIn(identifier: string, notes?: string) {
    // 1. Search member by member ID or user email
    let member = await prisma.member.findFirst({
      where: {
        OR: [
          { id: identifier },
          { user: { email: identifier } },
        ],
      },
      include: {
        user: { select: { email: true } },
        memberships: {
          include: { plan: true },
          orderBy: { createdAt: 'desc' },
          take: 1,
        },
      },
    });

    if (!member) {
      throw new AppError('Member tidak ditemukan dalam sistem', 404);
    }

    const latestMembership = member.memberships[0];

    // 2. Validate membership status
    if (!latestMembership) {
      throw new AppError(`Akses Ditolak: Member ${member.fullName} belum memiliki paket membership terdaftar.`, 403);
    }

    const now = new Date();

    if (latestMembership.status !== MembershipStatus.ACTIVE) {
      throw new AppError(`Akses Ditolak: Membership ${member.fullName} berstatus ${latestMembership.status} (Belum Aktif).`, 403);
    }

    if (latestMembership.endDate && latestMembership.endDate < now) {
      // Mark as expired
      await prisma.membership.update({
        where: { id: latestMembership.id },
        data: { status: MembershipStatus.EXPIRED },
      });
      throw new AppError(`Akses Ditolak: Masa aktif membership ${member.fullName} telah kedaluwarsa pada ${latestMembership.endDate.toLocaleDateString('id-ID')}. Silakan lakukan perpanjangan.`, 403);
    }

    // 3. Record attendance
    const attendance = await prisma.attendance.create({
      data: {
        memberId: member.id,
        checkInTime: now,
        notes: notes || `Check-in via ${latestMembership.plan.name}`,
      },
      include: {
        member: {
          include: {
            user: { select: { email: true } },
          },
        },
      },
    });

    const daysRemaining = latestMembership.endDate
      ? Math.max(0, Math.ceil((latestMembership.endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)))
      : 0;

    return {
      attendance,
      member: {
        id: member.id,
        fullName: member.fullName,
        email: member.user?.email,
        planName: latestMembership.plan.name,
        expiresIn: `${daysRemaining} Hari Lagi`,
        checkInTime: now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB',
      },
    };
  }

  static async getTodayAttendances() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return prisma.attendance.findMany({
      where: {
        checkInTime: { gte: today },
      },
      include: {
        member: {
          include: {
            user: { select: { email: true } },
            memberships: {
              include: { plan: true },
              orderBy: { createdAt: 'desc' },
              take: 1,
            },
          },
        },
      },
      orderBy: { checkInTime: 'desc' },
    });
  }

  static async getMyAttendances(memberId: string) {
    return prisma.attendance.findMany({
      where: { memberId },
      orderBy: { checkInTime: 'desc' },
      take: 50,
    });
  }

  static async getAllAttendances(page = 1, limit = 20, search?: string, date?: string) {
    const skip = (page - 1) * limit;

    const where: any = {};
    if (date) {
      const d = new Date(date);
      d.setHours(0, 0, 0, 0);
      const next = new Date(d);
      next.setDate(next.getDate() + 1);
      where.checkInTime = { gte: d, lt: next };
    }
    if (search) {
      where.member = {
        OR: [
          { fullName: { contains: search } },
          { user: { email: { contains: search } } },
        ],
      };
    }

    const [attendances, total] = await Promise.all([
      prisma.attendance.findMany({
        where,
        include: {
          member: {
            include: {
              user: { select: { email: true } },
            },
          },
        },
        orderBy: { checkInTime: 'desc' },
        skip,
        take: limit,
      }),
      prisma.attendance.count({ where }),
    ]);

    return {
      attendances,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }
}
