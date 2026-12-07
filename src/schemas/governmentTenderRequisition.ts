import { z } from 'zod';

export const governmentTenderRequisitionSchema = z.object({
  agencyName: z
    .string()
    .trim()
    .min(2, 'Please enter your agency, ministry, or authority name.'),
  contactOfficer: z
    .string()
    .trim()
    .min(2, 'Please enter the contact officer name and title.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid official institutional email address.'),
  phone: z
    .string()
    .trim()
    .min(7, 'Please provide a direct phone or WhatsApp number.'),
  tenderReference: z.string().trim().optional(),
});

export type GovernmentTenderRequisitionFormValues = z.infer<
  typeof governmentTenderRequisitionSchema
>;
