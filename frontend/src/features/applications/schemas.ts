import { z } from 'zod';

export const applySchema = z.object({
  message: z.string().trim().max(1000, 'Use at most 1000 characters'),
});
export type ApplyValues = z.infer<typeof applySchema>;
