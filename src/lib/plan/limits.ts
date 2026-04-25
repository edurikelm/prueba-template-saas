import type { PlanType } from "@prisma/client";
import { getPlanLimits } from "./constants";

export class PlanLimitError extends Error {
  constructor(feature: string) {
    super(`Has alcanzado el límite para: ${feature}. Actualiza tu plan para continuar.`);
    this.name = "PlanLimitError";
  }
}

export async function checkPlanLimit(plan: PlanType, feature: keyof typeof PLAN_LIMITS.FREE, _currentCount: number): Promise<void> {
  const limits = getPlanLimits(plan);
  const limit = limits[feature];
  if (limit !== Infinity && _currentCount >= limit) throw new PlanLimitError(feature);
}

export function canExport(plan: PlanType): boolean { return getPlanLimits(plan).canExport; }
export function canUseChannelManager(plan: PlanType): boolean { return getPlanLimits(plan).canUseChannelManager; }
export function canUseAdvancedReports(plan: PlanType): boolean { return getPlanLimits(plan).canUseAdvancedReports; }