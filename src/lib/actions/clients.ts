"use server";

import { createClient } from "@/lib/supabase/server";
import { prisma } from "@/lib/db";
import { logger } from "@/lib/logger";
import { createClientSchema } from "@/lib/validations";
import type { CreateClientInput } from "@/lib/validations";

export async function getClients(userId: string) {
  try {
    const clients = await prisma.client.findMany({ where: { userId, deletedAt: null }, orderBy: { name: "asc" } });
    return { success: true as const, data: clients };
  } catch (error) {
    logger.error("Failed to fetch clients", { error, userId });
    return { success: false as const, error: "Error al obtener los clientes" };
  }
}

export async function getClientById(id: string, userId: string) {
  try {
    const client = await prisma.client.findFirst({ where: { id, userId, deletedAt: null } });
    if (!client) return { success: false as const, error: "Cliente no encontrado" };
    return { success: true as const, data: client };
  } catch (error) {
    logger.error("Failed to fetch client", { error, clientId: id, userId });
    return { success: false as const, error: "Error al obtener el cliente" };
  }
}

export async function createClient(userId: string, data: CreateClientInput) {
  const parsed = createClientSchema.safeParse(data);
  if (!parsed.success) return { success: false as const, error: parsed.error.message };

  try {
    const client = await prisma.client.create({ data: { ...parsed.data, userId } });
    logger.info("Client created", { clientId: client.id, userId });
    return { success: true as const, data: client };
  } catch (error) {
    logger.error("Failed to create client", { error, userId });
    return { success: false as const, error: "Error al crear el cliente" };
  }
}

export async function updateClient(id: string, userId: string, data: Partial<CreateClientInput>) {
  const parsed = createClientSchema.partial().safeParse(data);
  if (!parsed.success) return { success: false as const, error: parsed.error.message };

  try {
    const client = await prisma.client.update({ where: { id }, data: parsed.data });
    logger.info("Client updated", { clientId: id, userId });
    return { success: true as const, data: client };
  } catch (error) {
    logger.error("Failed to update client", { error, clientId: id, userId });
    return { success: false as const, error: "Error al actualizar el cliente" };
  }
}

export async function deleteClient(id: string, userId: string) {
  try {
    await prisma.client.update({ where: { id }, data: { deletedAt: new Date() } });
    logger.info("Client deleted (soft)", { clientId: id, userId });
    return { success: true as const };
  } catch (error) {
    logger.error("Failed to delete client", { error, clientId: id, userId });
    return { success: false as const, error: "Error al eliminar el cliente" };
  }
}