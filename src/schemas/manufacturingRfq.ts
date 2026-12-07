import { z } from 'zod';

export const manufacturingRfqSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name'),
  companyName: z.string().trim().min(2, 'Please enter your company or factory name'),
  email: z.string().trim().email('Please enter a valid work email address'),
  phone: z.string().trim().min(7, 'Please enter a valid phone or WhatsApp number'),
  category: z.string().trim().min(1, 'Please select a primary category'),
  specifications: z
    .string()
    .trim()
    .min(5, 'Please provide specifications, OEM part numbers, or requirements'),
});

export type ManufacturingRfqFormValues = z.infer<typeof manufacturingRfqSchema>;
