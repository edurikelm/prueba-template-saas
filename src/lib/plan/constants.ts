import type { PlanType } from "@prisma/client";

export const PLAN_LIMITS = {
  FREE: { maxProperties: 3, maxClients: 5, canExport: false, canUseChannelManager: false, canUseAdvancedReports: false },
  PRO: { maxProperties: Infinity, maxClients: Infinity, canExport: true, canUseChannelManager: true, canUseAdvancedReports: true },
} as const;

export type PlanFeatures = typeof PLAN_LIMITS.FREE | typeof PLAN_LIMITS.PRO;

export function getPlanLimits(plan: PlanType): PlanFeatures {
  return PLAN_LIMITS[plan];
}

export function getPlanName(plan: PlanType): string {
  switch (plan) {
    case "FREE": return "Gratuito";
    case "PRO": return "Pro";
    default: return "Desconocido";
  }
}

export const PLAN_PRICES = { FREE: 0, PRO: 29 } as const;