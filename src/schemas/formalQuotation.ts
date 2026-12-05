import { z } from 'zod';

export const formalQuotationSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name.'),
  organization: z
    .string()
    .trim()
    .min(2, 'Please enter your organization or company name.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid official email address.'),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone or WhatsApp number.'),
  category: z
    .string()
    .min(1, 'Please select a primary product or service category.'),
  location: z.string().optional(),
  requirements: z
    .string()
    .trim()
    .min(5, 'Please describe your item requirements or specifications.'),
  consent: z
    .boolean()
    .refine((val) => val === true, 'You must consent to data processing for tender generation.'),
});

export type FormalQuotationFormValues = z.infer<typeof formalQuotationSchema>;
