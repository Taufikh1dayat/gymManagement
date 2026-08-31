import { z } from 'zod';

export const createMemberSchema = z.object({
  body: z.object({
    email: z.string().email('Email harus valid, contoh: nama@gmail.com'),
    password: z.string().min(6, 'Password minimal 6 karakter'),
    fullName: z.string().min(2, 'Nama lengkap minimal 2 karakter'),
    phone: z.string().optional(),
    address: z.string().optional(),
    emergencyContact: z.string().optional(),
  }),
});

export const updateMemberSchema = z.object({
  params: z.object({
    id: z.string().uuid('ID member tidak valid'),
  }),
  body: z.object({
    fullName: z.string().min(2, 'Nama lengkap minimal 2 karakter').optional(),
    phone: z.string().optional(),
    address: z.string().optional(),
    emergencyContact: z.string().optional(),
    profilePicture: z.string().url().optional(),
  }),
});

export const getMemberByIdSchema = z.object({
  params: z.object({
    id: z.string().uuid('ID member tidak valid'),
  }),
});

export type CreateMemberInput = z.infer<typeof createMemberSchema>['body'];
export type UpdateMemberInput = z.infer<typeof updateMemberSchema>['body'];
