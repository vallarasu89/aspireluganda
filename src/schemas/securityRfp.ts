import { z } from 'zod';

export const securityRfpSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name'),
  organization: z.string().trim().min(2, 'Please enter your company or organization'),
  email: z.string().trim().email('Please enter a valid work email address'),
  phone: z.string().trim().min(7, 'Please enter a valid phone or WhatsApp number'),
  equipmentRequirement: z.string().min(1, 'Please select an equipment category'),
  procurementTimeline: z.string().optional(),
  specifications: z
    .string()
    .trim()
    .min(10, 'Please provide equipment specifications, quantity, or site details'),
});

export type SecurityRfpFormValues = z.infer<typeof securityRfpSchema>;
