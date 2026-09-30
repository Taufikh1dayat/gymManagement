import { prisma } from '../config/prisma';
import { CreateMembershipPlanInput, UpdateMembershipPlanInput, SubscribeMembershipInput } from '../validators/membership.validator';
import { AppError } from '../middlewares/error.middleware';
import { MembershipStatus } from '@prisma/client';

export class MembershipService {
  // Plan Services
  static async getAllPlans(activeOnly = false) {
    return prisma.membershipPlan.findMany({
      where: activeOnly ? { isActive: true } : {},
      orderBy: { price: 'asc' },
    });
  }

  static async getPlanById(id: string) {
    const plan = await prisma.membershipPlan.findUnique({ where: { id } });
    if (!plan) throw new AppError('Paket membership tidak ditemukan', 404);
    return plan;
  }

  static async createPlan(input: CreateMembershipPlanInput) {
    return prisma.membershipPlan.create({
      data: input,
    });
  }

  static async updatePlan(id: string, input: UpdateMembershipPlanInput) {
    await this.getPlanById(id);
    return prisma.membershipPlan.update({
      where: { id },
      data: input,
    });
  }

  static async deletePlan(id: string) {
    await this.getPlanById(id);
    return prisma.membershipPlan.update({
      where: { id },
      data: { isActive: false },
    });
  }

  // Membership Subscription Services
  static async subscribe(input: SubscribeMembershipInput, actingMemberId?: string, userRole?: string) {
    let targetMemberId = actingMemberId;
    if (userRole === 'ADMIN' || userRole === 'STAFF') {
      targetMemberId = input.memberId || actingMemberId;
    } else if (input.memberId && input.memberId !== actingMemberId) {
      throw new AppError('Anda tidak memiliki izin untuk mendaftarkan membership untuk akun lain', 403);
    }

    if (!targetMemberId) {
      throw new AppError('ID Member harus disediakan', 400);
    }

    const member = await prisma.member.findUnique({ where: { id: targetMemberId } });
    if (!member) {
      throw new AppError('Member tidak ditemukan', 404);
    }

    const plan = await this.getPlanById(input.planId);
    if (!plan.isActive) {
      throw new AppError('Paket membership sudah tidak aktif', 400);
    }

    const start = input.startDate ? new Date(input.startDate) : new Date();
    const end = new Date(start);
    end.setDate(end.getDate() + plan.durationInDays);

    const membership = await prisma.membership.create({
      data: {
        memberId: targetMemberId,
        planId: plan.id,
        startDate: start,
        endDate: end,
        status: MembershipStatus.PENDING, // Will become ACTIVE once payment is marked PAID
      },
      include: {
        plan: true,
        member: true,
      },
    });

    return membership;
  }

  static async getMyMembership(memberId: string) {
    const membership = await prisma.membership.findFirst({
      where: { memberId },
      include: {
        plan: true,
        payments: { orderBy: { createdAt: 'desc' } },
      },
      orderBy: { createdAt: 'desc' },
    });

    if (!membership) {
      return null;
    }

    // Auto calculate if expired
    if (membership.status === MembershipStatus.ACTIVE && membership.endDate) {
      const now = new Date();
      if (now > membership.endDate) {
        await prisma.membership.update({
          where: { id: membership.id },
          data: { status: MembershipStatus.EXPIRED },
        });
        membership.status = MembershipStatus.EXPIRED;
      }
    }

    return membership;
  }

  static async getAllMemberships(status?: MembershipStatus, page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const where: any = status ? { status } : {};

    const [memberships, total] = await Promise.all([
      prisma.membership.findMany({
        where,
        include: {
          member: {
            include: { user: { select: { email: true } } },
          },
          plan: true,
          payments: true,
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      prisma.membership.count({ where }),
    ]);

    return {
      memberships,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  static async updateMembershipStatus(id: string, status: MembershipStatus) {
    const membership = await prisma.membership.findUnique({ where: { id } });
    if (!membership) throw new AppError('Membership tidak ditemukan', 404);

    return prisma.membership.update({
      where: { id },
      data: { status },
      include: { plan: true, member: true },
    });
  }
}
