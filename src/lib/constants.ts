// Plan data lives in one place only: @/lib/plan-config.
// Re-exported here for older imports so there is a single source of truth.
export { PLANS, type PlanKey, type PlanSlug } from "./plan-config";

export const FREE_TRIAL_DAYS = 14;

export const FORECAST_PERIODS = [30, 60, 90] as const;

export const MAX_REMINDER_COUNT = 3;

export const CACHE_TTL_HOURS = 6;
