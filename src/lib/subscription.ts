import { createClient } from '@/lib/supabase/server'
import { toPlanSlug, type PlanSlug } from '@/lib/plan-config'

export type PlanId = PlanSlug | 'admin'

export interface SubscriptionInfo {
  plan: PlanId
  status: string | null
  isActive: boolean
  isFree: boolean
  isFounder: boolean
  isGrowth: boolean
  isAdmin: boolean
}

const ACTIVE_STATUSES = ['active', 'on_trial']

export async function getUserSubscription(userId: string): Promise<SubscriptionInfo> {
  const supabase = await createClient()

  // Check admin role first via user metadata
  const { data: { user } } = await supabase.auth.getUser()
  if (user?.user_metadata?.role === 'admin' || user?.app_metadata?.role === 'admin') {
    return {
      plan: 'admin',
      status: 'active',
      isActive: true,
      isFree: false,
      isFounder: false,
      isGrowth: false,
      isAdmin: true,
    }
  }

  const { data: subscription } = await supabase
    .from('subscriptions')
    .select('plan, status')
    .eq('user_id', userId)
    .in('status', ACTIVE_STATUSES)
    .order('created_at', { ascending: false })
    .limit(1)
    .single()

  // Legacy database values are translated once, here, to canonical slugs.
  const plan: PlanId = subscription?.plan === 'admin' ? 'admin' : toPlanSlug(subscription?.plan)
  const status = subscription?.status ?? null
  const isActive = ACTIVE_STATUSES.includes(status ?? '')

  return {
    plan,
    status,
    isActive,
    isFree: plan === 'free' || !isActive,
    isFounder: isActive && plan === 'founder',
    isGrowth: isActive && plan === 'growth',
    isAdmin: false,
  }
}

// Derived from the canonical plan config — no team-member tier, workspaces
// are the main unit.
export const PLAN_FEATURES = {
  stripeConnections: { free: 2, founder: 1, growth: 3 },
  forecastDays:      { free: 0, founder: 30, growth: 90 },
  workspaces:        { free: 1, founder: 1, growth: 3 },
  aiCopilot:         { free: false, founder: true, growth: true },
  csvExport:         { free: false, founder: true, growth: true },
} as const
