import { z } from 'zod';

export const corporateNgoRequisitionSchema = z.object({
  contactPerson: z.string().trim().min(2, 'Please enter the contact person name'),
  organization: z.string().trim().min(2, 'Please enter your organization or institution'),
  email: z.string().trim().email('Please enter a valid corporate email address'),
  phone: z.string().trim().min(7, 'Please enter a valid phone or WhatsApp number'),
  category: z.string().trim().min(1, 'Please select a primary category'),
  details: z.string().trim().optional(),
});

export type CorporateNgoRequisitionFormValues = z.infer<typeof corporateNgoRequisitionSchema>;
