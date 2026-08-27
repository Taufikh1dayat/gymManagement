import { z } from 'zod';
import { MembershipStatus } from '@prisma/client';

export const createMembershipPlanSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Nama paket minimal 2 karakter'),
    description: z.string().optional(),
    durationInDays: z.number().int().positive('Durasi harus lebih dari 0 hari'),
    price: z.number().positive('Harga harus lebih dari 0'),
    isActive: z.boolean().optional().default(true),
  }),
});

export const updateMembershipPlanSchema = z.object({
  params: z.object({
    id: z.string().uuid('ID plan tidak valid'),
  }),
  body: z.object({
    name: z.string().min(2).optional(),
    description: z.string().optional(),
    durationInDays: z.number().int().positive().optional(),
    price: z.number().positive().optional(),
    isActive: z.boolean().optional(),
  }),
});

export const subscribeMembershipSchema = z.object({
  body: z.object({
    memberId: z.string().uuid('ID member tidak valid').optional(), // If staff/admin creates for member
    planId: z.string().uuid('ID paket tidak valid'),
    startDate: z.string().datetime().optional().or(z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional()),
  }),
});

export const updateMembershipStatusSchema = z.object({
  params: z.object({
    id: z.string().uuid('ID membership tidak valid'),
  }),
  body: z.object({
    status: z.nativeEnum(MembershipStatus),
  }),
});

export type CreateMembershipPlanInput = z.infer<typeof createMembershipPlanSchema>['body'];
export type UpdateMembershipPlanInput = z.infer<typeof updateMembershipPlanSchema>['body'];
export type SubscribeMembershipInput = z.infer<typeof subscribeMembershipSchema>['body'];
