import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { PLANS, toPlanSlug, type PlanSlug } from "@/lib/plan-config";

export { type PlanSlug } from "@/lib/plan-config";

export const FREE_TRIAL_DAYS = 14;

/**
 * Runtime limits derived from the single canonical plan config.
 * `users` is kept for the legacy gating helper; workspaces are the main unit.
 */
export const PLAN_LIMITS = {
  free: {
    ...PLANS.free,
    limits: { users: 1, workspaces: 1, integrations: 2 },
    lemonSqueezyVariantId: PLANS.free.variantId,
  },
  founder: {
    ...PLANS.founder,
    limits: { users: 1, workspaces: 1, integrations: 1 },
    lemonSqueezyVariantId: PLANS.founder.variantId,
  },
  growth: {
    ...PLANS.growth,
    limits: { users: 3, workspaces: 3, integrations: 3 },
    lemonSqueezyVariantId: PLANS.growth.variantId,
  },
};

export type Plan = (typeof PLAN_LIMITS)[PlanSlug];

export function getPlanBySlug(slug: string): Plan | undefined {
  return PLAN_LIMITS[toPlanSlug(slug)];
}

export function getPlanByVariantId(variantId: string): Plan | undefined {
  return Object.values(PLAN_LIMITS).find(
    (p) => p.lemonSqueezyVariantId && p.lemonSqueezyVariantId === variantId,
  );
}

export function isFeatureAllowed(planSlug: string, feature: string): boolean {
  const plan = getPlanBySlug(planSlug);
  if (!plan) return false;
  return plan.features.some((f) => f.toLowerCase().includes(feature.toLowerCase()));
}

export function checkLimit(planSlug: string, limitKey: keyof Plan["limits"], currentValue: number): boolean {
  const plan = getPlanBySlug(planSlug);
  if (!plan) return false;
  const limit = plan.limits[limitKey];
  return currentValue < limit;
}

export async function getUserPlan(userId: string): Promise<Plan> {
  const result = await db.select({ plan: users.plan }).from(users).where(eq(users.id, userId)).limit(1);
  return PLAN_LIMITS[toPlanSlug(result[0]?.plan)];
}

export function requirePlan(minPlan: PlanSlug) {
  return async (userId: string): Promise<boolean> => {
    const userPlan = await getUserPlan(userId);
    const planOrder: PlanSlug[] = ["free", "founder", "growth"];
    const userIndex = planOrder.indexOf(userPlan.slug as PlanSlug);
    const requiredIndex = planOrder.indexOf(minPlan);
    return userIndex >= requiredIndex;
  };
}
