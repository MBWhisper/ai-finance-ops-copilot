/**
 * SINGLE SOURCE OF TRUTH for plan names, prices, limits and comparison values.
 *
 * Pricing cards, the "What's included" table, FAQ answers, docs and any other
 * surface must read from here so they can never disagree.
 *
 * Owner-approved canonical plans (December 2026):
 *   Free    $0/mo
 *   Founder $29/mo  (annual $23/mo, $278/year)
 *   Growth  $79/mo  (annual $63/mo, $758/year)
 * Annual billing saves 20%.
 */

export const ANNUAL_SAVINGS_PERCENT = 20

export type PlanSlug = 'free' | 'founder' | 'growth'
/** Backwards-compatible type name used by older settings components. */
export type PlanKey = PlanSlug

export interface PlanConfig {
  slug: PlanSlug
  name: string
  description: string
  /** Monthly-billed price in USD. */
  price: number
  /** Effective monthly price when paid annually. */
  annualMonthlyPrice: number
  /** Total charged once per year. */
  annualTotalPrice: number
  features: string[]
  highlighted: boolean
  checkoutUrl: string
  variantId?: string
  comparison: ComparisonValues
}

export interface ComparisonValues {
  mrrArr: string
  churn: string
  ltv: string
  cashFlow: string
  runway: string
  connectedAccounts: string
  workspaces: string
  smartArReminders: string
  aiCopilot: string
  churnAlerts: string
  automatedReports: string
  exportReports: string
  support: string
}

const YES = '✅'
const NO = '❌'

export const PLANS: Record<PlanSlug, PlanConfig> = {
  free: {
    slug: 'free',
    name: 'Free',
    description: 'For founders exploring their numbers',
    price: 0,
    annualMonthlyPrice: 0,
    annualTotalPrice: 0,
    features: [
      'Up to 2 connected accounts',
      'MRR/ARR tracking',
      '30-day history',
      'Community support',
    ],
    highlighted: false,
    checkoutUrl: '/register',
    comparison: {
      mrrArr: YES,
      churn: NO,
      ltv: NO,
      cashFlow: NO,
      runway: NO,
      connectedAccounts: 'Up to 2',
      workspaces: '1',
      smartArReminders: NO,
      aiCopilot: NO,
      churnAlerts: NO,
      automatedReports: NO,
      exportReports: NO,
      support: 'Community',
    },
  },
  founder: {
    slug: 'founder',
    name: 'Founder',
    description: 'For solo founders getting started',
    price: 29,
    annualMonthlyPrice: 23,
    annualTotalPrice: 278,
    features: [
      '1 workspace',
      'KPI dashboard (MRR, ARR, churn)',
      '30-day cash-flow forecast',
      'Single billing integration',
      'Email support',
    ],
    highlighted: true,
    checkoutUrl: 'https://ai-finance-ops.lemonsqueezy.com/checkout/buy/8d014d41-35a8-4d91-87a8-fbd63080e700',
    variantId: '1046512',
    comparison: {
      mrrArr: YES,
      churn: YES,
      ltv: YES,
      cashFlow: '30-day',
      runway: YES,
      connectedAccounts: '1',
      workspaces: '1',
      smartArReminders: NO,
      aiCopilot: YES,
      churnAlerts: YES,
      automatedReports: YES,
      exportReports: YES,
      support: 'Email',
    },
  },
  growth: {
    slug: 'growth',
    name: 'Growth',
    description: 'For growing SaaS teams',
    price: 79,
    annualMonthlyPrice: 63,
    annualTotalPrice: 758,
    features: [
      '3 workspaces',
      'Everything in Founder',
      '90-day P50/P80/P95 forecast',
      'Multiple billing integrations',
      'Smart AR reminders',
      'Priority support',
    ],
    highlighted: false,
    checkoutUrl: 'https://ai-finance-ops.lemonsqueezy.com/checkout/buy/4aa74f04-b732-410d-a862-d96573728dd4',
    variantId: '1046520',
    comparison: {
      mrrArr: YES,
      churn: YES,
      ltv: YES,
      cashFlow: '90-day P50/P80/P95',
      runway: YES,
      connectedAccounts: 'Multiple',
      workspaces: '3',
      smartArReminders: YES,
      aiCopilot: YES,
      churnAlerts: YES,
      automatedReports: YES,
      exportReports: YES,
      support: 'Priority',
    },
  },
}

export const PLAN_LIST: PlanConfig[] = [PLANS.free, PLANS.founder, PLANS.growth]
export const PAID_PLANS: PlanConfig[] = [PLANS.founder, PLANS.growth]

export type ComparisonKey = keyof ComparisonValues

export const COMPARISON_FEATURES: { key: ComparisonKey; label: string }[] = [
  { key: 'mrrArr', label: 'MRR & ARR tracking' },
  { key: 'churn', label: 'Churn analytics' },
  { key: 'ltv', label: 'LTV' },
  { key: 'cashFlow', label: 'Cash-flow forecast' },
  { key: 'runway', label: 'Runway tracker' },
  { key: 'connectedAccounts', label: 'Connected accounts' },
  { key: 'workspaces', label: 'Workspaces' },
  { key: 'smartArReminders', label: 'Smart AR reminders' },
  { key: 'aiCopilot', label: 'AI Copilot' },
  { key: 'churnAlerts', label: 'Churn alerts' },
  { key: 'automatedReports', label: 'Automated reports' },
  { key: 'exportReports', label: 'Export reports' },
  { key: 'support', label: 'Support' },
]

/**
 * Legacy identifiers still stored in existing database rows / old links.
 * These are internal keys only — never render them to users as plan names.
 */
export const LEGACY_PLAN_SLUGS: Record<string, PlanSlug> = {
  free: 'free',
  founder: 'founder',
  growth: 'growth',
  starter: 'founder',
  pro: 'growth',
}

export function toPlanSlug(value: string | undefined | null): PlanSlug {
  return (value && LEGACY_PLAN_SLUGS[value]) || 'free'
}

export function planPriceLabel(slug: PlanSlug): string {
  const plan = PLANS[slug]
  return `$${plan.price}/mo`
}
