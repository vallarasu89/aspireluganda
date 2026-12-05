import { z } from 'zod';

export const boqFastTrackSchema = z.object({
  contactName: z
    .string()
    .trim()
    .min(2, 'Please enter the contact person name.'),
  organization: z
    .string()
    .trim()
    .min(2, 'Please enter your organization or contractor name.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid corporate email address.'),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone or WhatsApp number.'),
  procurementScope: z
    .string()
    .min(1, 'Please select a procurement scope.'),
  deliveryLocation: z.string().optional(),
  notes: z.string().optional(),
});

export type BoqFastTrackFormValues = z.infer<typeof boqFastTrackSchema>;
