import { z } from 'zod';
import { PaymentStatus } from '@prisma/client';

export const createPaymentSchema = z.object({
  body: z.object({
    memberId: z.string().uuid('ID member tidak valid').optional(),
    membershipId: z.string().uuid('ID membership tidak valid'),
    amount: z.number().positive('Jumlah pembayaran harus lebih dari 0'),
    paymentMethod: z.string().default('CASH'),
    status: z.nativeEnum(PaymentStatus).default(PaymentStatus.PAID),
  }),
});

export const updatePaymentStatusSchema = z.object({
  params: z.object({
    id: z.string().uuid('ID payment tidak valid'),
  }),
  body: z.object({
    status: z.nativeEnum(PaymentStatus),
  }),
});

export type CreatePaymentInput = z.infer<typeof createPaymentSchema>['body'];
