import { z } from 'zod';

export const oilGasRfqSchema = z.object({
  contactOfficer: z
    .string()
    .trim()
    .min(2, 'Please enter the contact officer name.'),
  companyName: z
    .string()
    .trim()
    .min(2, 'Please enter your company or JV contractor name.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid official corporate email address.'),
  phone: z
    .string()
    .trim()
    .min(7, 'Please provide a direct phone or WhatsApp number.'),
  stagingSite: z
    .string()
    .trim()
    .min(1, 'Please select a delivery or staging site.'),
  supplyCategory: z
    .string()
    .trim()
    .min(1, 'Please select a primary supply category.'),
  details: z.string().trim().optional(),
});

export type OilGasRfqFormValues = z.infer<typeof oilGasRfqSchema>;
