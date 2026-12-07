import { z } from 'zod';

export const clientReferenceRequestSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name.'),
  organization: z
    .string()
    .trim()
    .min(2, 'Please enter your organization or agency name.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid official business email.'),
  tenderReference: z.string().trim().optional(),
  targetSector: z
    .string()
    .trim()
    .min(1, 'Please select a target sector dossier.'),
  requirements: z.string().trim().optional(),
});

export type ClientReferenceRequestFormValues = z.infer<
  typeof clientReferenceRequestSchema
>;
