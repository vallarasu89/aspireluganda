import { z } from 'zod';

export const officeEventRfqSchema = z.object({
  organization: z
    .string()
    .trim()
    .min(2, 'Please enter your company or organization name'),
  contactOfficer: z
    .string()
    .trim()
    .min(2, 'Please enter the contact officer name'),
  email: z.string().trim().email('Please enter a valid official email address'),
  phone: z.string().trim().min(7, 'Please enter a valid phone or WhatsApp number'),
  categories: z.array(z.string()).min(1, 'Select at least one category'),
  specifications: z
    .string()
    .trim()
    .min(5, 'Please paste item codes, quantities, or event details'),
});

export type OfficeEventRfqFormValues = z.infer<typeof officeEventRfqSchema>;
