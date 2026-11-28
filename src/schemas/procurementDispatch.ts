import { z } from 'zod';

export const procurementDispatchSchema = z.object({
  workEmail: z
    .string()
    .trim()
    .min(3, 'Please enter your work email or organization name'),
});

export type ProcurementDispatchFormValues = z.infer<
  typeof procurementDispatchSchema
>;
