import { prisma } from '../config/prisma';
import { MembershipStatus, PaymentStatus, BookingStatus } from '@prisma/client';

export class DashboardService {
  // Admin & Staff Dashboard Stats
  static async getAdminStats() {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const sevenDaysFromNow = new Date();
    sevenDaysFromNow.setDate(sevenDaysFromNow.getDate() + 7);

    const [
      totalMembers,
      activeMembershipsCount,
      todayAttendancesCount,
      monthlyPayments,
      expiringMemberships,
      recentPayments,
      classes,
    ] = await Promise.all([
      prisma.member.count(),
      prisma.membership.count({
        where: {
          status: MembershipStatus.ACTIVE,
          endDate: { gte: now },
        },
      }),
      prisma.attendance.count({
        where: {
          checkInTime: { gte: todayStart },
        },
      }),
      prisma.payment.findMany({
        where: {
          status: PaymentStatus.PAID,
          createdAt: { gte: startOfMonth },
        },
        select: { amount: true },
      }),
      prisma.membership.findMany({
        where: {
          status: MembershipStatus.ACTIVE,
          endDate: {
            gte: now,
            lte: sevenDaysFromNow,
          },
        },
        include: {
          member: {
            include: { user: { select: { email: true } } },
          },
          plan: true,
        },
        take: 5,
        orderBy: { endDate: 'asc' },
      }),
      prisma.payment.findMany({
        include: {
          member: true,
          membership: { include: { plan: true } },
        },
        orderBy: { createdAt: 'desc' },
        take: 5,
      }),
      prisma.class.findMany({
        include: {
          schedules: {
            include: {
              _count: {
                select: { bookings: { where: { status: BookingStatus.BOOKED } } },
              },
            },
          },
        },
        take: 4,
      }),
    ]);

    const totalRevenueMonth = monthlyPayments.reduce(
      (acc, curr) => acc + Number(curr.amount),
      0
    );

    return {
      metrics: {
        totalMembers,
        activeMembers: activeMembershipsCount,
        retentionRate: totalMembers > 0 ? ((activeMembershipsCount / totalMembers) * 100).toFixed(1) + '%' : '0%',
        todayCheckIns: todayAttendancesCount,
        monthlyRevenue: totalRevenueMonth,
        formattedMonthlyRevenue: new Intl.NumberFormat('id-ID', {
          style: 'currency',
          currency: 'IDR',
          maximumFractionDigits: 0,
        }).format(totalRevenueMonth),
      },
      expiringMemberships: expiringMemberships.map((m) => {
        const daysLeft = m.endDate ? Math.ceil((m.endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)) : 0;
        return {
          id: m.id,
          name: m.member.fullName,
          email: m.member.user?.email,
          phone: m.member.phone,
          planName: m.plan.name,
          endDate: m.endDate ? m.endDate.toLocaleDateString('id-ID') : '-',
          daysLeft: `${daysLeft} Hari Lagi`,
        };
      }),
      recentPayments: recentPayments.map((p) => ({
        id: p.id,
        member: p.member.fullName,
        plan: p.membership.plan.name,
        amount: new Intl.NumberFormat('id-ID', {
          style: 'currency',
          currency: 'IDR',
          maximumFractionDigits: 0,
        }).format(Number(p.amount)),
        rawAmount: Number(p.amount),
        method: p.paymentMethod,
        status: p.status,
        date: p.createdAt.toLocaleDateString('id-ID'),
      })),
      classOccupancy: classes.map((c) => {
        const totalCapacity = c.capacity * (c.schedules.length || 1);
        const totalBooked = c.schedules.reduce((acc, s) => acc + s._count.bookings, 0);
        const percentage = totalCapacity > 0 ? Math.round((totalBooked / totalCapacity) * 100) : 0;
        return {
          id: c.id,
          name: c.name,
          capacity: c.capacity,
          booked: totalBooked,
          percentage: `${percentage}%`,
        };
      }),
    };
  }

  // Member Dashboard Live Stats
  static async getMemberStats(memberId: string) {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

    const [member, monthAttendancesCount, upcomingBookings, recentPayments] = await Promise.all([
      prisma.member.findUnique({
        where: { id: memberId },
        include: {
          user: { select: { email: true } },
          memberships: {
            include: { plan: true },
            orderBy: { createdAt: 'desc' },
            take: 1,
          },
        },
      }),
      prisma.attendance.count({
        where: {
          memberId,
          checkInTime: { gte: startOfMonth },
        },
      }),
      prisma.classBooking.findMany({
        where: {
          memberId,
          status: BookingStatus.BOOKED,
        },
        include: {
          schedule: {
            include: { class: true, trainer: true },
          },
        },
        orderBy: { bookingDate: 'asc' },
      }),
      prisma.payment.findMany({
        where: { memberId },
        include: {
          membership: { include: { plan: true } },
        },
        orderBy: { createdAt: 'desc' },
        take: 5,
      }),
    ]);

    if (!member) return null;

    const currentMembership = member.memberships[0] || null;
    let daysRemaining = 0;
    let isExpired = false;

    if (currentMembership?.endDate) {
      daysRemaining = Math.max(0, Math.ceil((currentMembership.endDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));
      isExpired = now > currentMembership.endDate;
    }

    return {
      member: {
        id: member.id,
        fullName: member.fullName,
        email: member.user?.email,
        phone: member.phone,
        membership: currentMembership
          ? {
              id: currentMembership.id,
              planName: currentMembership.plan.name,
              status: isExpired ? 'EXPIRED' : currentMembership.status,
              startDate: currentMembership.startDate?.toLocaleDateString('id-ID'),
              endDate: currentMembership.endDate?.toLocaleDateString('id-ID'),
              daysRemaining,
            }
          : null,
      },
      stats: {
        monthVisits: monthAttendancesCount,
        activeClassesCount: upcomingBookings.length,
      },
      upcomingBookings: upcomingBookings.map((b) => ({
        id: b.id,
        className: b.schedule.class.name,
        trainerName: b.schedule.trainer.fullName,
        dayOfWeek: b.schedule.dayOfWeek,
        time: `${b.schedule.startTime} — ${b.schedule.endTime} WIB`,
        bookingDate: b.bookingDate.toLocaleDateString('id-ID'),
        status: b.status,
      })),
      recentPayments: recentPayments.map((p) => ({
        id: p.id,
        planName: p.membership.plan.name,
        amount: new Intl.NumberFormat('id-ID', {
          style: 'currency',
          currency: 'IDR',
          maximumFractionDigits: 0,
        }).format(Number(p.amount)),
        paymentMethod: p.paymentMethod,
        status: p.status,
        date: p.createdAt.toLocaleDateString('id-ID'),
      })),
    };
  }

  // Trainer Dashboard Live Stats
  static async getTrainerStats(trainerId: string) {
    const trainer = await prisma.trainer.findUnique({
      where: { id: trainerId },
      include: {
        user: { select: { email: true } },
        schedules: {
          include: {
            class: true,
            bookings: {
              where: { status: BookingStatus.BOOKED },
              include: {
                member: {
                  include: {
                    memberships: {
                      include: { plan: true },
                      take: 1,
                    },
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!trainer) return null;

    return {
      trainer: {
        id: trainer.id,
        fullName: trainer.fullName,
        specialization: trainer.specialization,
        bio: trainer.bio,
      },
      schedules: trainer.schedules.map((s) => ({
        id: s.id,
        className: s.class.name,
        capacity: s.class.capacity,
        dayOfWeek: s.dayOfWeek,
        time: `${s.startTime} — ${s.endTime} WIB`,
        bookedCount: s.bookings.length,
        availableSlots: Math.max(0, s.class.capacity - s.bookings.length),
        roster: s.bookings.map((b, idx) => ({
          number: idx + 1,
          bookingId: b.id,
          memberName: b.member.fullName,
          planName: b.member.memberships[0]?.plan.name || 'Member',
          status: b.status,
        })),
      })),
    };
  }
}
