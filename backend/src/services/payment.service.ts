import { prisma } from '../config/prisma';
import { CreatePaymentInput } from '../validators/payment.validator';
import { AppError } from '../middlewares/error.middleware';
import { PaymentStatus, MembershipStatus } from '@prisma/client';

export class PaymentService {
  static async createPayment(input: CreatePaymentInput, actingMemberId?: string) {
    const membership = await prisma.membership.findUnique({
      where: { id: input.membershipId },
      include: { plan: true },
    });

    if (!membership) {
      throw new AppError('Membership tidak ditemukan', 404);
    }

    const memberId = input.memberId || actingMemberId || membership.memberId;

    const isPaid = input.status === PaymentStatus.PAID;

    // Use Prisma transaction to ensure payment recording & membership activation are atomic
    const [payment] = await prisma.$transaction(async (tx) => {
      const newPayment = await tx.payment.create({
        data: {
          memberId,
          membershipId: membership.id,
          amount: input.amount,
          paymentMethod: input.paymentMethod,
          status: input.status,
          paidAt: isPaid ? new Date() : null,
        },
        include: {
          member: true,
          membership: { include: { plan: true } },
        },
      });

      // If status is PAID, activate the membership
      if (isPaid) {
        const start = new Date();
        const end = new Date(start);
        end.setDate(end.getDate() + membership.plan.durationInDays);

        await tx.membership.update({
          where: { id: membership.id },
          data: {
            status: MembershipStatus.ACTIVE,
            startDate: start,
            endDate: end,
          },
        });
      }

      return [newPayment];
    });

    return payment;
  }

  static async getAllPayments(page = 1, limit = 20) {
    const skip = (page - 1) * limit;

    const [payments, total] = await Promise.all([
      prisma.payment.findMany({
        include: {
          member: {
            include: { user: { select: { email: true } } },
          },
          membership: {
            include: { plan: true },
          },
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      prisma.payment.count(),
    ]);

    return {
      payments,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  static async getMyPayments(memberId: string) {
    return prisma.payment.findMany({
      where: { memberId },
      include: {
        membership: {
          include: { plan: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  static async updatePaymentStatus(id: string, status: PaymentStatus) {
    const payment = await prisma.payment.findUnique({
      where: { id },
      include: { membership: { include: { plan: true } } },
    });

    if (!payment) throw new AppError('Pembayaran tidak ditemukan', 404);

    return prisma.$transaction(async (tx) => {
      const updatedPayment = await tx.payment.update({
        where: { id },
        data: {
          status,
          paidAt: status === PaymentStatus.PAID ? new Date() : payment.paidAt,
        },
        include: {
          member: true,
          membership: { include: { plan: true } },
        },
      });

      if (status === PaymentStatus.PAID && payment.membership) {
        const start = new Date();
        const end = new Date(start);
        end.setDate(end.getDate() + payment.membership.plan.durationInDays);

        await tx.membership.update({
          where: { id: payment.membership.id },
          data: {
            status: MembershipStatus.ACTIVE,
            startDate: start,
            endDate: end,
          },
        });
      }

      return updatedPayment;
    });
  }
}
