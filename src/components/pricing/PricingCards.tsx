'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import Link from 'next/link'
import { PLANS, PAID_PLANS, PLAN_LIST, COMPARISON_FEATURES, ANNUAL_SAVINGS_PERCENT } from '@/lib/plan-config'

function PriceDisplay({ monthly }: { monthly: number }) {
  return <span className="text-5xl font-bold text-white">${monthly}</span>
}

export default function PricingCards() {
  const [annual, setAnnual] = useState(false)
  const free = PLANS.free

  return (
    <>
      <div className="flex items-center justify-center gap-3 mb-12">
        <span className={`text-sm font-medium ${!annual ? 'text-white' : 'text-gray-400'}`}>Monthly</span>
        <button
          onClick={() => setAnnual(!annual)}
          aria-pressed={annual}
          aria-label="Toggle annual billing"
          className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${annual ? 'bg-emerald-500' : 'bg-gray-700'}`}
        >
          <span
            className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${annual ? 'translate-x-6' : 'translate-x-1'}`}
          />
        </button>
        <div className="flex items-center gap-2">
          <span className={`text-sm font-medium ${annual ? 'text-white' : 'text-gray-400'}`}>Annual</span>
          {annual && (
            <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-400">
              Save {ANNUAL_SAVINGS_PERCENT}%
            </span>
          )}
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Free Plan */}
        <div className="relative flex flex-col rounded-2xl border border-gray-800 bg-gray-900/50 p-8 hover:border-emerald-500/50 transition-colors">
          <h3 className="text-xl font-bold text-white">{free.name}</h3>
          <p className="mt-2 text-sm text-gray-400">{free.description}</p>
          <div className="mt-6">
            <span className="text-5xl font-bold text-white">${free.price}</span>
            <span className="text-gray-400">/mo</span>
          </div>
          <ul className="mt-8 flex-1 space-y-4">
            {free.features.map((f) => (
              <li key={f} className="flex items-start gap-3">
                <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-500" />
                <span className="text-sm text-gray-300">{f}</span>
              </li>
            ))}
          </ul>
          <Link href={free.checkoutUrl} className="mt-8 block">
            <span className="flex w-full items-center justify-center rounded-lg border border-gray-700 px-6 py-3 text-sm font-semibold text-gray-300 hover:border-gray-500 hover:text-white transition-all">
              Get Started Free
            </span>
          </Link>
        </div>

        {/* Paid Plans */}
        {PAID_PLANS.map((plan) => {
          const displayPrice = annual ? plan.annualMonthlyPrice : plan.price
          const checkoutUrl = plan.checkoutUrl

          return (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl p-8 ${
                plan.highlighted
                  ? "border-2 border-emerald-500 bg-gray-900 shadow-xl shadow-emerald-500/10"
                  : "border border-gray-800 bg-gray-900/50"
              } hover:border-emerald-500/50 transition-colors`}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-emerald-500 px-4 py-1 text-sm font-semibold text-white">
                  Recommended
                </div>
              )}
              <h3 className="text-xl font-bold text-white">{plan.name}</h3>
              <p className="mt-2 text-sm text-gray-400">{plan.description}</p>
              <div className="mt-6">
                <PriceDisplay monthly={displayPrice} />
                <span className="text-gray-400">/mo</span>
                {annual && (
                  <p className="mt-1 text-xs text-gray-400">
                    ${plan.annualMonthlyPrice}/mo billed annually (${plan.annualTotalPrice}/year, charged upfront)
                  </p>
                )}
              </div>
              <ul className="mt-8 flex-1 space-y-4">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-500" />
                    <span className="text-sm text-gray-300">{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href={checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 block"
              >
                <span
                  className={`flex w-full items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold transition-all ${
                    plan.highlighted
                      ? "bg-emerald-500 text-white hover:bg-emerald-400 shadow-lg shadow-emerald-500/25"
                      : "border border-gray-700 text-gray-300 hover:border-gray-500 hover:text-white"
                  }`}
                >
                  Start Free Trial
                </span>
              </a>
            </div>
          )
        })}
      </div>

      {/* Feature Comparison Table — headers follow the billing toggle */}
      <div className="mt-24">
        <h2 className="text-3xl font-bold text-white text-center mb-12">What&apos;s included in each plan</h2>
        <div className="overflow-x-auto rounded-2xl border border-gray-800 bg-gray-900/50">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-800">
                <th scope="col" className="p-5 text-sm font-semibold text-gray-500">Feature</th>
                {PLAN_LIST.map((plan, index) => (
                  <th
                    key={plan.slug}
                    scope="col"
                    className={`p-5 text-sm font-semibold ${index === 0 ? 'text-emerald-400' : 'text-gray-400'}`}
                  >
                    {plan.name} (${annual ? plan.annualMonthlyPrice : plan.price}/mo{annual && plan.price > 0 ? ', billed annually' : ''})
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-sm">
              {COMPARISON_FEATURES.map((row) => (
                <tr key={row.key} className="border-b border-gray-800/50 last:border-0">
                  <td className="p-5 text-gray-300 font-medium">{row.label}</td>
                  {PLAN_LIST.map((plan) => (
                    <td key={plan.slug} className="p-5 text-gray-400">{plan.comparison[row.key]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
