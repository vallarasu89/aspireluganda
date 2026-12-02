import { z } from 'zod';

export const requestQuoteSchema = z.object({
  customerType: z.string().min(1, 'Please select your customer type'),
  industry: z.string().min(1, 'Please select your industry sector'),
  country: z.string().min(1, 'Please select your country'),
  productServiceInterest: z.string().min(1, 'Please select a product or service line'),
  fullName: z.string().trim().min(2, 'Please enter your full name'),
  organization: z.string().trim().min(2, 'Please enter your company or organisation'),
  email: z.string().trim().email('Please enter a valid work email address'),
  phone: z.string().trim().min(7, 'Please enter a valid phone or WhatsApp number'),
  requirementDetails: z
    .string()
    .trim()
    .min(15, 'Please provide item specifications, quantities, or delivery location'),
});

export type RequestQuoteFormValues = z.infer<typeof requestQuoteSchema>;
