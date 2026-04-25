import { z } from "zod";

export const createReservationSchema = z.object({
  propertyId: z.string().cuid(),
  clientId: z.string().cuid(),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  notes: z.string().optional(),
}).refine((data) => data.endDate > data.startDate, {
  message: "La fecha de fin debe ser mayor a la fecha de inicio",
  path: ["endDate"],
});

export const updateReservationSchema = z.object({
  id: z.string().cuid(),
  status: z.enum(["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED"]).optional(),
  startDate: z.coerce.date().optional(),
  endDate: z.coerce.date().optional(),
  notes: z.string().optional(),
});

export type CreateReservationInput = z.infer<typeof createReservationSchema>;
export type UpdateReservationInput = z.infer<typeof updateReservationSchema>;