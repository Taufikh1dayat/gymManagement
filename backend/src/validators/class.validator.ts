import { z } from 'zod';
import { DayOfWeek } from '@prisma/client';

export const createClassSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'Nama kelas minimal 2 karakter'),
    description: z.string().optional(),
    capacity: z.number().int().positive('Kapasitas harus lebih dari 0').default(20),
    imageUrl: z.string().url().optional(),
  }),
});

export const updateClassSchema = z.object({
  params: z.object({
    id: z.string().uuid('ID class tidak valid'),
  }),
  body: z.object({
    name: z.string().min(2).optional(),
    description: z.string().optional(),
    capacity: z.number().int().positive().optional(),
    imageUrl: z.string().url().optional(),
  }),
});

export const createScheduleSchema = z.object({
  body: z.object({
    classId: z.string().uuid('ID class tidak valid'),
    trainerId: z.string().uuid('ID trainer tidak valid'),
    dayOfWeek: z.nativeEnum(DayOfWeek),
    startTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Format jam harus HH:mm (contoh: 08:00)'),
    endTime: z.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Format jam harus HH:mm (contoh: 09:30)'),
  }),
});

export const bookClassSchema = z.object({
  body: z.object({
    scheduleId: z.string().uuid('ID schedule tidak valid'),
    bookingDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Format tanggal harus YYYY-MM-DD').optional(),
  }),
});

export type CreateClassInput = z.infer<typeof createClassSchema>['body'];
export type CreateScheduleInput = z.infer<typeof createScheduleSchema>['body'];
export type BookClassInput = z.infer<typeof bookClassSchema>['body'];
