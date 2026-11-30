import { z } from 'zod';

export const industrialQuoteSchema = z.object({
  organization: z
    .string()
    .trim()
    .min(2, 'Please enter your organization or company name'),
  email: z.string().trim().email('Please enter a valid work email'),
  phone: z.string().trim().min(7, 'Please enter a valid phone number'),
  category: z.string().min(1, 'Please select a category'),
  details: z
    .string()
    .trim()
    .min(5, 'Please describe your required items or part numbers'),
});

export type IndustrialQuoteFormValues = z.infer<typeof industrialQuoteSchema>;
