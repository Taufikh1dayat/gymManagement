import { z } from 'zod';

export const createTrainerSchema = z.object({
  body: z.object({
    email: z.string().email('Email harus valid, contoh: nama@gmail.com'),
    password: z.string().min(6, 'Password minimal 6 karakter'),
    fullName: z.string().min(2, 'Nama lengkap minimal 2 karakter'),
    phone: z.string().optional(),
    bio: z.string().optional(),
    specialization: z.string().optional(),
    profilePicture: z.string().url().optional(),
  }),
});

export const updateTrainerSchema = z.object({
  params: z.object({
    id: z.string().uuid('ID trainer tidak valid'),
  }),
  body: z.object({
    fullName: z.string().min(2).optional(),
    phone: z.string().optional(),
    bio: z.string().optional(),
    specialization: z.string().optional(),
    profilePicture: z.string().url().optional(),
  }),
});

export type CreateTrainerInput = z.infer<typeof createTrainerSchema>['body'];
export type UpdateTrainerInput = z.infer<typeof updateTrainerSchema>['body'];
