import { z } from 'zod';

export const createFeedbackSchema = z.object({
  name: z.string().min(1, 'name_required'),
  comment: z.string().max(1000, 'comment_too_long'),
  rating: z.number().int().min(1).max(5)
});

export const replaceFeedbackSchema = createFeedbackSchema;
export const patchFeedbackSchema = z.object({
  name: z.string().min(1).optional(),
  comment: z.string().max(1000).optional(),
  rating: z.number().int().min(1).max(5).optional()
});
