"use client"

import { ScrollReveal, FaqAccordion, AnimatedCounter } from "@/components/landing-interactive"
import { Check } from "lucide-react"
import Link from "next/link"
import { MouseSpotlight, GrainOverlay } from "@/components/ui/mouse-spotlight"
import { PLAN_LIST } from "@/lib/plan-config"

export function ProblemSection() {
  return (
    <section className="relative isolate overflow-hidden border-t border-gray-800 px-6 py-24">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-amber-900/08 via-transparent to-transparent" />
        <div className="absolute right-[-10%] top-10 h-[500px] w-[500px] rounded-[45%_55%_60%_40%/_40%_45%_55%_60%] bg-amber-600/06 blur-[70px] animate-aurora-2" />
        <div className="absolute left-[-5%] bottom-10 h-[400px] w-[600px] rounded-full bg-orange-600/04 blur-[80px] animate-aurora-1" />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `repeating-linear-gradient(-12deg, transparent, transparent 32px, rgba(251,146,60,0.35) 32px, rgba(251,146,60,0.35) 33px)`,
          }}
        />
        <GrainOverlay />
      </div>
      <MouseSpotlight />
      <div className="mx-auto max-w-4xl">
        <ScrollReveal>
          <div className="rounded-2xl border border-gray-800 bg-gray-900/50 p-10 md:p-14 text-center backdrop-blur-sm">
            <p className="text-xl text-gray-300 leading-relaxed">
              You&apos;re building a SaaS. You shouldn&apos;t be rebuilding your revenue report every month.
            </p>
            <div className="mt-8 space-y-4 text-left max-w-2xl mx-auto">
              <div className="flex items-start gap-4 rounded-lg border border-gray-800 bg-gray-900/50 p-5">
                <span className="text-xl shrink-0 mt-0.5">📊</span>
                <p className="text-gray-400 text-sm"><strong className="text-gray-200">ChartMogul</strong> is powerful, but designed for established revenue teams — not early-stage founders.</p>
              </div>
              <div className="flex items-start gap-4 rounded-lg border border-gray-800 bg-gray-900/50 p-5">
                <span className="text-xl shrink-0 mt-0.5">💰</span>
                <p className="text-gray-400 text-sm"><strong className="text-gray-200">Baremetrics</strong> is a great product — but priced for teams well beyond the earliest stage.</p>
              </div>
              <div className="flex items-start gap-4 rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-5">
                <span className="text-xl shrink-0 mt-0.5">✅</span>
                <p className="text-emerald-300 text-sm"><strong className="text-emerald-200">aifinanceops</strong> gives you everything you need to run your SaaS finances — and nothing you don&apos;t.</p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export function FeaturesSection() {
  const features = [
    { label: "MRR & ARR", desc: "updated in real-time" },
    { label: "Churn tracking", desc: "know before it's too late" },
    { label: "90-day cash flow forecast", desc: "plan with confidence" },
    { label: "AI revenue insights", desc: "not just data, but direction" },
    { label: "5-minute setup", desc: "connect Stripe and you're done" },
  ]

  return (
    <section id="features" className="relative isolate overflow-hidden border-t border-gray-800 px-6 py-24">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-emerald-900/12 via-transparent to-transparent" />
        <div className="absolute right-1/4 top-1/3 h-[600px] w-[600px] rounded-full bg-emerald-500/05 blur-[70px] animate-aurora-1" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage: `linear-gradient(rgba(16,185,129,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.4) 1px, transparent 1px)`,
            backgroundSize: `32px 32px`,
          }}
        />
        <GrainOverlay />
      </div>
      <MouseSpotlight />
      <div className="mx-auto max-w-4xl">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white">Everything you need. Nothing you don&apos;t.</h2>
            <p className="mt-4 text-lg text-gray-400">No enterprise bloat. Just the metrics that keep your SaaS alive.</p>
          </div>
        </ScrollReveal>
        <div className="grid gap-4 md:grid-cols-2 max-w-2xl mx-auto">
          {features.map((feat, i) => (
            <ScrollReveal key={feat.label} delay={i * 100} className={i === 4 ? 'md:col-span-2' : ''}>
              <div className="flex items-center gap-4 rounded-xl border border-gray-800 bg-gray-900/50 p-5 hover:border-gray-700 transition-colors backdrop-blur-sm">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10">
                  <Check className="h-4 w-4 text-emerald-400" />
                </div>
                <div>
                  <span className="text-sm font-semibold text-white">{feat.label}</span>
                  <span className="text-sm text-gray-400"> — {feat.desc}</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ComparisonTableSection() {
  const rows = [
    { label: "Price", values: ["From $29", "From $79", "From $199"] },
    { label: "Free Plan", values: ["Yes", "No", "No"] },
    { label: "AI Forecasting", values: ["Yes", "No", "No"] },
    { label: "Setup time", values: ["5 minutes", "30 minutes", "2+ hours"] },
    { label: "Built for", values: ["Founders", "SMB teams", "Enterprise"] },
  ]

  return (
    <section className="relative isolate overflow-hidden border-t border-gray-800 px-6 py-24">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/10 via-transparent to-transparent" />
        <div className="absolute left-[-5%] top-10 h-[500px] w-[700px] rounded-[55%_45%_50%_50%/_50%_55%_45%_55%] bg-indigo-600/06 blur-[80px] animate-aurora-2" />
        <div className="absolute right-[-10%] bottom-0 h-[450px] w-[450px] rounded-full bg-violet-600/05 blur-[70px] animate-aurora-1" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(99,102,241,0.4) 1px, transparent 1px)`,
            backgroundSize: `48px 48px`,
          }}
        />
        <GrainOverlay />
      </div>
      <MouseSpotlight />
      <div className="mx-auto max-w-4xl">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white">Compare your options</h2>
            <p className="mt-4 text-lg text-gray-400">Honest pricing. No hidden complexity.</p>
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <div className="overflow-x-auto rounded-xl border border-gray-800/50 bg-gray-900/30 backdrop-blur-sm p-2">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-800">
                  <th scope="col" className="pb-4 pr-4 text-sm font-semibold text-gray-400" />
                  <th scope="col" className="pb-4 px-4 text-sm font-semibold text-emerald-400">AI Finance Ops</th>
                  <th scope="col" className="pb-4 px-4 text-sm font-semibold text-gray-400">Baremetrics</th>
                  <th scope="col" className="pb-4 px-4 text-sm font-semibold text-gray-400">ChartMogul</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.label} className="border-b border-gray-800/50 last:border-0">
                    <td className="py-4 pr-4 text-sm text-gray-400 font-medium">{row.label}</td>
                    {row.values.map((v, i) => (
                      <td
                        key={i}
                        className={`py-4 px-4 text-sm ${i === 0 ? "text-emerald-300 font-medium" : "text-gray-400"}`}
                      >
                        {v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export function ReassuranceSection() {
  return (
    <section className="relative isolate overflow-hidden border-t border-gray-800 px-6 py-24">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-teal-900/10 via-transparent to-transparent" />
        <div className="absolute left-10 top-20 h-[400px] w-[600px] rounded-full bg-teal-600/05 blur-[70px] animate-aurora-1" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(rgba(20,184,166,0.6) 1.2px, transparent 1.2px)`,
            backgroundSize: `28px 28px`,
          }}
        />
        <GrainOverlay />
      </div>
      <MouseSpotlight />
      <div className="mx-auto max-w-4xl">
        <ScrollReveal>
          <div className="rounded-2xl border border-gray-800 bg-gray-900/50 p-10 md:p-14 backdrop-blur-sm">
            <h2 className="text-2xl font-bold text-white mb-2">Built for early-stage SaaS, not enterprises</h2>
            <p className="text-gray-400 mb-10">No sales calls. No implementation teams. No BS.</p>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10">
                  <svg className="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white mb-1">Stripe-native setup</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">Connect your Stripe account and we handle the rest. No CSV exports, no manual mapping.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10">
                  <svg className="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white mb-1">No accounting degree required</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">We translate GAAP into plain English. If you understand MRR and burn, you understand this dashboard.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10">
                  <svg className="h-4 w-4 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white mb-1">Built by a founder, in public</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">No VC pressure, no enterprise roadmap. Just a fellow founder solving a real cash flow problem.</p>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export function PricingSection() {
  // Names, prices and features come from the single canonical plan config.
  const plans = PLAN_LIST.map((plan) => ({
    name: plan.name,
    price: plan.price,
    desc: plan.description,
    features: plan.features,
    highlighted: plan.highlighted,
  }))

  return (
    <section id="pricing" className="relative isolate overflow-hidden border-t border-gray-800 px-6 py-24">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/14 via-gray-950 to-gray-950" />
        <div className="absolute left-1/2 top-0 h-[700px] w-[900px] -translate-x-1/2 rounded-full bg-emerald-600/06 blur-[80px] animate-aurora-1" />
        <div className="absolute right-0 bottom-0 h-[500px] w-[500px] rounded-[50%_40%_60%_45%/_45%_55%_50%_50%] bg-yellow-600/04 blur-[70px] animate-aurora-2" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(16,185,129,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(16,185,129,0.5) 1px, transparent 1px)`,
            backgroundSize: `36px 36px`,
          }}
        />
        <GrainOverlay />
      </div>
      <MouseSpotlight />
      <div className="mx-auto max-w-6xl">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white">Simple, transparent pricing</h2>
            <p className="mt-4 text-lg text-gray-400">Start free. Upgrade when you need more power.</p>
          </div>
        </ScrollReveal>
        <div className="grid gap-8 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <ScrollReveal key={plan.name} delay={i * 100}>
              <div className={`relative flex flex-col rounded-2xl p-8 ${plan.highlighted ? "border-2 border-emerald-500 bg-gray-900 shadow-xl shadow-emerald-500/10" : "border border-gray-800 bg-gray-900/50"} hover:border-emerald-500/50 transition-colors backdrop-blur-sm`}>
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-emerald-600 px-4 py-1 text-sm font-semibold text-white">
                    Recommended
                  </div>
                )}
                <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                <p className="mt-2 text-sm text-gray-400">{plan.desc}</p>
                <div className="mt-6">
                  <span className="text-5xl font-bold text-white">${plan.price}</span>
                  <span className="text-gray-400">/mo</span>
                </div>
                <ul className="mt-8 flex-1 space-y-4">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <Check className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald-500" />
                      <span className="text-sm text-gray-300">{f}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/register" className="mt-8 block">
                  <span className={`flex w-full items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold transition-all min-h-[48px] ${plan.highlighted ? "bg-emerald-600 text-white hover:bg-emerald-500 shadow-lg shadow-emerald-600/25" : "border border-gray-700 text-gray-300 hover:border-gray-500 hover:text-white"}`}>
                    {plan.price === 0 ? "Get Started Free" : "Start Free Trial"}
                  </span>
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal>
          <p className="mt-8 text-center text-sm text-gray-400">14-day free trial on paid plans &bull; No credit card required &bull; Cancel anytime</p>
        </ScrollReveal>
      </div>
    </section>
  )
}

export function FAQSection() {
  return (
    <section id="faq" className="relative isolate overflow-hidden border-t border-gray-800 px-6 py-24">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800/20 via-transparent to-transparent" />
        <div className="absolute left-1/3 top-10 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-slate-600/06 blur-[70px] animate-aurora-1" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(148,163,184,0.5) 1px, transparent 1px)`,
            backgroundSize: `40px 40px`,
          }}
        />
        <GrainOverlay />
      </div>
      <MouseSpotlight />
      <div className="mx-auto max-w-3xl">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white">Frequently asked questions</h2>
            <p className="mt-4 text-lg text-gray-400">Everything you need to know.</p>
          </div>
        </ScrollReveal>
        <ScrollReveal>
          <FaqAccordion />
        </ScrollReveal>
      </div>
    </section>
  )
}
