import { NextRequest, NextResponse } from 'next/server'
import { PLANS } from '@/lib/plan-config'

// Keys map to the canonical plan config. Legacy keys are accepted so old
// links/bookmarks keep working, but their display names come from one source.
const CHECKOUT_URLS: Record<string, string> = {
  founder: PLANS.founder.checkoutUrl,
  growth: PLANS.growth.checkoutUrl,
  starter: PLANS.founder.checkoutUrl,
  pro: PLANS.growth.checkoutUrl,
}

export async function GET(req: NextRequest) {
  const plan = req.nextUrl.searchParams.get('plan')
  if (!plan || !CHECKOUT_URLS[plan]) {
    return NextResponse.json({ error: 'Invalid plan' }, { status: 400 })
  }
  return NextResponse.redirect(CHECKOUT_URLS[plan])
}

export async function POST(req: NextRequest) {
  try {
    const { plan, email } = await req.json()
    if (!plan || !CHECKOUT_URLS[plan]) {
      return NextResponse.json({ error: 'Invalid plan' }, { status: 400 })
    }
    let url = CHECKOUT_URLS[plan]
    if (email) url += `?checkout%5Bemail%5D=${encodeURIComponent(email)}`
    return NextResponse.json({ url })
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
}
