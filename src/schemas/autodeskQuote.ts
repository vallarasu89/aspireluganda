import { z } from 'zod';

export const autodeskQuoteSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name and title.')
    .max(120, 'Name must be under 120 characters.'),
  company: z
    .string()
    .trim()
    .min(2, 'Please enter your company or organization name.')
    .max(150, 'Company name must be under 150 characters.'),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone or WhatsApp number.')
    .max(30, 'Phone number is too long.'),
  collection: z.enum([
    'AEC Collection',
    'PD&M Collection',
    'Autodesk Forma',
    'M&E Collection',
    'AutoCAD / AutoCAD LT',
  ]),
  details: z
    .string()
    .trim()
    .min(10, 'Please describe the seats or license requirements.')
    .max(1500, 'Details must be under 1500 characters.'),
});

export type AutodeskQuoteFormValues = z.infer<typeof autodeskQuoteSchema>;
