import { z } from 'zod';

export const PARTNER_SECTOR_OPTIONS = [
  'Water Treatment & Chemicals',
  'Electrical, Power & Lighting',
  'Design & Engineering Software',
  'Engineering & Construction Materials',
  'Industrial Logistics & General Trading',
] as const;

export const partnerInquirySchema = z.object({
  companyName: z
    .string()
    .trim()
    .min(2, 'Please enter your company or manufacturer name.'),
  contactPerson: z
    .string()
    .trim()
    .min(2, 'Please enter the primary contact person.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid corporate email address.'),
  country: z
    .string()
    .trim()
    .min(2, 'Please enter your headquarters or origin country.'),
  sector: z
    .string()
    .trim()
    .min(2, 'Please select a primary sector.'),
  productOverview: z
    .string()
    .trim()
    .min(10, 'Please provide a brief overview of your product line or partnership goal.'),
});

export type PartnerInquiryFormData = z.infer<typeof partnerInquirySchema>;
