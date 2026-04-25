"use server";

import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/db";
import { logger } from "@/lib/logger";
import { createPropertySchema } from "@/lib/validations";
import type { CreatePropertyInput } from "@/lib/validations";

export async function getProperties(userId: string) {
  try {
    const properties = await prisma.property.findMany({ where: { userId, deletedAt: null }, orderBy: { createdAt: "desc" } });
    return { success: true as const, data: properties };
  } catch (error) {
    logger.error("Failed to fetch properties", { error, userId });
    return { success: false as const, error: "Error al obtener las propiedades" };
  }
}

export async function getPropertyById(id: string, userId: string) {
  try {
    const property = await prisma.property.findFirst({ where: { id, userId, deletedAt: null } });
    if (!property) return { success: false as const, error: "Propiedad no encontrada" };
    return { success: true as const, data: property };
  } catch (error) {
    logger.error("Failed to fetch property", { error, propertyId: id, userId });
    return { success: false as const, error: "Error al obtener la propiedad" };
  }
}

export async function createProperty(userId: string, data: CreatePropertyInput) {
  const parsed = createPropertySchema.safeParse(data);
  if (!parsed.success) return { success: false as const, error: parsed.error.message };

  try {
    const property = await prisma.property.create({ data: { ...parsed.data, userId } });
    logger.info("Property created", { propertyId: property.id, userId });
    return { success: true as const, data: property };
  } catch (error) {
    logger.error("Failed to create property", { error, userId });
    return { success: false as const, error: "Error al crear la propiedad" };
  }
}

export async function updateProperty(id: string, userId: string, data: Partial<CreatePropertyInput>) {
  const parsed = createPropertySchema.partial().safeParse(data);
  if (!parsed.success) return { success: false as const, error: parsed.error.message };

  try {
    const property = await prisma.property.update({ where: { id }, data: parsed.data });
    logger.info("Property updated", { propertyId: id, userId });
    return { success: true as const, data: property };
  } catch (error) {
    logger.error("Failed to update property", { error, propertyId: id, userId });
    return { success: false as const, error: "Error al actualizar la propiedad" };
  }
}

export async function deleteProperty(id: string, userId: string) {
  try {
    await prisma.property.update({ where: { id }, data: { deletedAt: new Date() } });
    logger.info("Property deleted (soft)", { propertyId: id, userId });
    return { success: true as const };
  } catch (error) {
    logger.error("Failed to delete property", { error, propertyId: id, userId });
    return { success: false as const, error: "Error al eliminar la propiedad" };
  }
}