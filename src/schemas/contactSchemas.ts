import { z } from 'zod';

export const QUOTE_CATEGORY_OPTIONS = [
  'Autodesk Software & BIM Licensing',
  'Technology & Geospatial Solutions',
  'Industrial & Heavy Supplies',
  'Construction & Infrastructure',
  'Corporate Office & Event Assets',
  'Security & Communications',
  'Custom Software Development',
  'Logistics & Consolidation Services',
] as const;

export const CALLBACK_TIME_OPTIONS = [
  'Morning (09:00 - 12:00 EAT)',
  'Afternoon (12:00 - 15:00 EAT)',
  'Late Afternoon (15:00 - 17:30 EAT)',
] as const;

export const CALLBACK_TOPIC_OPTIONS = [
  'Autodesk Licensing & Upgrades',
  'Industrial & Heavy Equipment Tender',
  'Construction & Infrastructure Supply',
  'Enterprise IT & Security Systems',
  'Logistics & East Africa Distribution',
] as const;

export const contactQuoteSchema = z.object({
  customerType: z.string().trim().min(2, 'Please select your customer type.'),
  industry: z.string().trim().min(2, 'Please select your industry.'),
  country: z.string().trim().min(2, 'Please select your country.'),
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  organization: z
    .string()
    .trim()
    .min(2, 'Please enter your organization or company name.'),
  email: z.string().trim().email('Please enter a valid official email address.'),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone or WhatsApp number.'),
  category: z.string().trim().min(2, 'Please select a primary product or service category.'),
  deliveryLocation: z
    .string()
    .trim()
    .min(2, 'Please enter your project or delivery location.'),
  requirements: z
    .string()
    .trim()
    .min(10, 'Please describe your required items, quantities, or specifications.'),
  consent: z.boolean().refine((val) => val === true, {
    message: 'Please confirm consent so our procurement desk can process your quotation.',
  }),
});

export type ContactQuoteFormData = z.infer<typeof contactQuoteSchema>;

export const callbackRequestSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  phone: z.string().trim().min(7, 'Please enter a valid phone number.'),
  bestTime: z.string().trim().min(1),
  topic: z.string().trim().min(1),
});

export type CallbackRequestFormData = z.infer<typeof callbackRequestSchema>;
