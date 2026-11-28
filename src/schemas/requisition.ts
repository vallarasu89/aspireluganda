import { z } from 'zod';

export const requisitionSchema = z.object({
  organization: z
    .string()
    .trim()
    .min(2, 'Please enter your full name or organization.')
    .max(120, 'Organization name must be under 120 characters.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid corporate email address.'),
  requirements: z
    .string()
    .trim()
    .min(10, 'Please specify the items, software seats, or BOQ reference.')
    .max(1500, 'Requirements must be under 1500 characters.'),
});

export type RequisitionFormValues = z.infer<typeof requisitionSchema>;
