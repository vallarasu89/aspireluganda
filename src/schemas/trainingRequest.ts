import { z } from 'zod';

export const trainingRequestSchema = z.object({
  organization: z.string().trim().min(2, 'Please enter your company or institution name'),
  softwareModule: z.string().trim().min(2, 'Please enter the software title & module'),
  expectedUsers: z.string().trim().min(1, 'Enter expected users'),
});

export type TrainingRequestValues = z.infer<typeof trainingRequestSchema>;
