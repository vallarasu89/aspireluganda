import { z } from 'zod';

export const technologyQuoteSchema = z.object({
  organization: z
    .string()
    .trim()
    .min(2, 'Please enter your organization or company name.'),
  contactPerson: z
    .string()
    .trim()
    .min(2, 'Please enter the contact person full name.'),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone or WhatsApp number.'),
  productLine: z
    .string()
    .min(1, 'Please select a required product or software line.'),
});

export type TechnologyQuoteFormValues = z.infer<typeof technologyQuoteSchema>;
