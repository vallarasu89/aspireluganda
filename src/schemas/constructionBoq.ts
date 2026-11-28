import { z } from 'zod';

export const constructionBoqSchema = z.object({
  companyName: z
    .string()
    .trim()
    .min(2, 'Please enter your contractor or company name.'),
  contactPerson: z
    .string()
    .trim()
    .min(2, 'Please enter the contact person and title.'),
  email: z.string().trim().email('Please enter a valid work email address.'),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone or WhatsApp number.'),
  location: z
    .string()
    .trim()
    .min(2, 'Please enter the project location and region.'),
  categories: z
    .array(z.string())
    .min(1, 'Please select at least one supply category.'),
});

export type ConstructionBoqFormValues = z.infer<typeof constructionBoqSchema>;
