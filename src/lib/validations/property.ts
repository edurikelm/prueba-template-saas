import { z } from "zod";

const basePropertySchema = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
  address: z.string().optional(),
  description: z.string().optional(),
  price: z.coerce.number().positive("El precio debe ser positivo"),
});

export const createPropertySchema = basePropertySchema;
export const updatePropertySchema = basePropertySchema.partial().extend({ id: z.string().cuid() });

export type CreatePropertyInput = z.infer<typeof createPropertySchema>;
export type UpdatePropertyInput = z.infer<typeof updatePropertySchema>;