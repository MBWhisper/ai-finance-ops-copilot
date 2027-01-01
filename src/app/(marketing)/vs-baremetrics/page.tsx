import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { InternalLinks } from "@/components/InternalLinks"

export const metadata: Metadata = {
  title: { absolute: "Baremetrics Alternative 2026: AI Finance Ops vs Baremetrics" },
  description: "Looking for a Baremetrics alternative? AI Finance Ops offers MRR tracking, churn analysis, a free plan, and paid plans with cash-flow forecasting and AI insights. Compare features and pricing.",
  alternates: {
    canonical: "https://aifinanceops.app/vs-baremetrics",
  },
  openGraph: {
    title: "Baremetrics Alternative 2026: AI Finance Ops vs Baremetrics",
    description: "Looking for a Baremetrics alternative? AI Finance Ops offers MRR tracking, churn analysis, a free plan, and paid plans with cash-flow forecasting and AI insights.",
    url: "https://aifinanceops.app/vs-baremetrics",
    siteName: "AI Finance Ops",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "AI Finance Ops vs Baremetrics" }],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Baremetrics Alternative 2026: AI Finance Ops vs Baremetrics",
    description: "Looking for a Baremetrics alternative? AI Finance Ops offers MRR tracking, churn analysis, a free plan, and paid plans with cash-flow forecasting and AI insights.",
    images: ["/og-image.png"],
  },
}

const COMPARISON_ROWS = [
  { label: "Starting Price", ours: "Free (paid from $29/mo)", theirs: "$49/mo (Launch, up to $360K ARR)" },
  { label: "Free Plan", ours: "✅ Forever free tier", theirs: "❌ 14-day trial only" },
  { label: "AI-Powered Insights", ours: "✅ AI copilot (paid plans)", theirs: "❌" },
  { label: "90-Day Cash Flow Forecast", ours: "✅ Growth plan", theirs: "✅ Paid only" },
  { label: "MRR / ARR Tracking", ours: "✅", theirs: "✅" },
  { label: "Churn Analysis", ours: "✅", theirs: "✅" },
  { label: "Setup Time", ours: "5 minutes", theirs: "30+ minutes" },
  { label: "Built For", ours: "Early-stage founders", theirs: "SMB / growth teams" },
]

const REASONS = [
  {
    number: "1",
    title: "Fraction of the price",
    desc: "Baremetrics starts at $49/mo (Launch, up to $360K ARR). AI Finance Ops is free for solo founders, with paid plans from $29/month — the same core analytics without the enterprise price tag.",
  },
  {
    number: "2",
    title: "AI insights Baremetrics doesn't have",
    desc: "Baremetrics shows you dashboards. AI Finance Ops explains why your MRR dropped, which customers churned, and what to do about it — automatically.",
  },
  {
    number: "3",
    title: "Cash flow forecasting built in",
    desc: "30-day cash-flow forecasting on Founder and 90-day forecasting with confidence bands on Growth — included in the plan, not sold as an add-on.",
  },
]

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is there a free alternative to Baremetrics?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. AI Finance Ops offers a forever free tier with MRR/ARR tracking and 30-day history — no credit card required. Churn analysis and cash-flow forecasting are paid features (30-day forecast on Founder, 90-day on Growth).",
      },
    },
    {
      "@type": "Question",
      name: "How does AI Finance Ops compare to Baremetrics on price?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Baremetrics starts at $49/mo (Launch, up to $360K ARR) with no free plan. AI Finance Ops is free for solo founders and starts at $29/month for paid plans — a lower-cost option for comparable features.",
      },
    },
    {
      "@type": "Question",
      name: "Does AI Finance Ops have AI features that Baremetrics lacks?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Paid plans include an AI copilot that automatically explains metric changes in plain English — for example, explaining exactly why MRR dropped and which customers drove the change. Baremetrics does not include AI-powered insights.",
      },
    },
    {
      "@type": "Question",
      name: "Can I migrate from Baremetrics to AI Finance Ops?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Connect your Stripe account and AI Finance Ops automatically syncs your historical MRR, churn, and revenue data. No manual export or import is required.",
      },
    },
  ],
}

export default function VsBaremetricsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
      <div className="min-h-screen bg-gray-950 text-gray-100">
        <main>
          {/* Hero */}
          <section className="relative overflow-hidden px-6 py-24 sm:py-32 lg:px-8">
            <div className="absolute inset-0 -z-10">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-gray-950 to-gray-950" />
              <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-emerald-500/10 blur-3xl" />
            </div>
            <div className="mx-auto max-w-4xl text-center">
              <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-emerald-400">
                Baremetrics Alternative 2026
              </p>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
                AI Finance Ops vs Baremetrics
              </h1>
              <p className="mt-6 text-xl leading-8 text-gray-400 max-w-2xl mx-auto">
                Baremetrics starts at $49/mo (Launch, up to $360K ARR) and has no AI features. AI Finance Ops gives early-stage SaaS founders{" "}
                <Link href="/mrr-tracker" className="text-emerald-400 hover:underline">MRR tracking</Link>,{" "}
                <Link href="/churn-rate-calculator" className="text-emerald-400 hover:underline">churn analysis</Link>,{" "}
                <Link href="/cash-flow-tracker" className="text-emerald-400 hover:underline">90-day cash flow forecasting</Link>,
                and AI-powered insights — starting free.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/register"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-8 py-4 text-base font-semibold text-white hover:bg-emerald-400 transition-all"
                >
                  Start Free — No Credit Card <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center rounded-lg border border-gray-700 px-8 py-4 text-base font-semibold text-gray-300 hover:border-gray-500 transition-all"
                >
                  See Pricing
                </Link>
              </div>
            </div>
          </section>

          {/* Comparison Table */}
          <section className="border-t border-gray-800 px-6 py-24">
            <div className="mx-auto max-w-4xl">
              <h2 className="text-3xl font-bold text-white text-center mb-4">
                AI Finance Ops vs Baremetrics: Feature Comparison
              </h2>
              <p className="text-gray-400 text-center mb-12">
                Side-by-side comparison of features and pricing.
              </p>
              <div className="overflow-x-auto rounded-2xl border border-gray-800 bg-gray-900/50">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-gray-800">
                      <th scope="col" className="p-5 text-sm font-semibold text-gray-500 w-1/3" />
                      <th scope="col" className="p-5 text-sm font-semibold text-emerald-400 w-1/3">AI Finance Ops</th>
                      <th scope="col" className="p-5 text-sm font-semibold text-gray-400 w-1/3">Baremetrics</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARISON_ROWS.map((row) => (
                      <tr key={row.label} className="border-b border-gray-800/50 last:border-0">
                        <td className="p-5 text-sm text-gray-500 font-medium">{row.label}</td>
                        <td className="p-5 text-sm text-emerald-300 font-medium">{row.ours}</td>
                        <td className="p-5 text-sm text-gray-400">{row.theirs}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-center text-xs text-gray-500">
                Source: Baremetrics pricing page, checked Dec 2026.
              </p>
            </div>
          </section>

          {/* 3 Reasons */}
          <section className="border-t border-gray-800 px-6 py-24">
            <div className="mx-auto max-w-5xl">
              <h2 className="text-3xl font-bold text-white text-center mb-4">
                Why founders switch from Baremetrics to AI Finance Ops
              </h2>
              <p className="text-gray-400 text-center mb-16">Three reasons early-stage SaaS teams are making the move.</p>
              <div className="grid gap-8 md:grid-cols-3">
                {REASONS.map((r) => (
                  <div key={r.number} className="rounded-2xl border border-gray-800 bg-gray-900/50 p-8 hover:border-gray-700 transition-colors">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-xl font-bold text-emerald-400">
                      {r.number}
                    </div>
                    <h3 className="mb-3 text-lg font-semibold text-white">{r.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{r.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Free tools callout */}
          <section className="border-t border-gray-800 bg-gray-900/30 px-6 py-16">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-2xl font-bold text-white mb-4">Try Our Free SaaS Finance Tools</h2>
              <p className="text-gray-400 mb-8">
                No account needed. Use our free calculators to check your metrics right now:
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  { href: "/churn-rate-calculator", label: "Churn Calculator" },
                  { href: "/mrr-calculator",    label: "MRR Calculator" },
                  { href: "/arr-calculator",    label: "ARR Calculator" },
                  { href: "/runway-calculator", label: "Runway Calculator" },
                  { href: "/ltv-calculator",    label: "LTV Calculator" },
                  { href: "/cash-flow-tracker", label: "Cash Flow Tracker" },
                ].map((tool) => (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className="rounded-full border border-gray-700 bg-gray-900 px-5 py-2 text-sm font-medium text-gray-300 hover:border-emerald-500/50 hover:text-emerald-400 transition-all"
                  >
                    {tool.label}
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* Also compare */}
          <section className="border-t border-gray-800 px-6 py-16">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-2xl font-bold text-white mb-4">Also Compare</h2>
              <p className="text-gray-400 mb-8">See how AI Finance Ops stacks up against other tools.</p>
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  { href: "/vs-chartmogul",   label: "vs ChartMogul" },
                  { href: "/vs-profitwell",   label: "vs ProfitWell" },
                  { href: "/vs-recurly",      label: "vs Recurly" },
                  { href: "/vs-stripe-sigma", label: "vs Stripe Sigma" },
                ].map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-full border border-gray-700 bg-gray-900 px-5 py-2 text-sm font-medium text-gray-300 hover:border-emerald-500/50 hover:text-emerald-400 transition-all"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section className="border-t border-gray-800 px-6 py-24">
            <div className="mx-auto max-w-3xl">
              <h2 className="text-3xl font-bold text-white text-center mb-12">Frequently Asked Questions</h2>
              <div className="space-y-8">
                {FAQ_SCHEMA.mainEntity.map((faq) => (
                  <div key={faq.name} className="border-b border-gray-800 pb-8 last:border-0">
                    <h3 className="text-lg font-semibold text-white mb-3">{faq.name}</h3>
                    <p className="text-gray-400 leading-relaxed">{faq.acceptedAnswer.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Final CTA */}
          <section className="border-t border-gray-800 px-6 py-24">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-4xl font-bold text-white">Try the best Baremetrics alternative free</h2>
              <p className="mt-4 text-lg text-gray-400">
                MRR tracking, churn analysis, AI insights, and 90-day forecasting — all in one place. No credit card required.
              </p>
              <Link href="/register" className="mt-10 inline-flex">
                <span className="group inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-10 py-4 text-lg font-semibold text-white hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/25">
                  Start Free Today <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            </div>
          </section>

          {/* Internal Links */}
          <InternalLinks
            variant="blog"
            title="Learn More About SaaS Finance"
          />
        </main>
      </div>
    </>
  )
}
