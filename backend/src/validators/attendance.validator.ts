import { z } from 'zod';

export const checkInSchema = z.object({
  body: z.object({
    identifier: z.string().min(1, 'ID Member, Email, atau Barcode harus diisi'), // can be memberId or email or barcode format
    notes: z.string().optional(),
  }),
});

export type CheckInInput = z.infer<typeof checkInSchema>['body'];
