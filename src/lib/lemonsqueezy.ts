import { lemonSqueezySetup, listProducts, listVariants } from '@lemonsqueezy/lemonsqueezy.js';
import { PAID_PLANS } from './plan-config';

export function configureLemonSqueezy() {
  const apiKey = process.env.LEMONSQUEEZY_API_KEY;
  if (!apiKey) throw new Error('LEMONSQUEEZY_API_KEY is not set');
  lemonSqueezySetup({ apiKey });
}

// Paid plan data comes from the single canonical config in @/lib/plan-config.
// Legacy variant IDs are kept so existing checkouts keep working.
export const PLANS = PAID_PLANS.map((plan) => ({
  name: plan.name,
  description: plan.description,
  price: `$${plan.price}`,
  period: '/month',
  variantId: plan.variantId ?? '',
  checkoutUrl: plan.checkoutUrl,
  features: plan.features,
  highlighted: plan.highlighted,
}));

export type Plan = typeof PLANS[0];
