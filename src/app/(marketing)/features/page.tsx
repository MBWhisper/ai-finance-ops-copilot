import type { Metadata } from 'next'
import Link from 'next/link'
import { InternalLinks, CALCULATOR_LINKS, COMPARISON_LINKS } from '@/components/seo/InternalLinks'
import { FaqSchema } from '@/components/FaqSchema'
import { Check, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Features — SaaS Metrics Dashboard | MRR, ARR, Churn',
  description:
    'Real-time MRR, ARR, churn, LTV, and runway tracking for SaaS founders. AI copilot, Stripe integration, cash flow forecasting. Connect in minutes — no spreadsheets.',
  alternates: { canonical: 'https://aifinanceops.app/features' },
  openGraph: {
    title: 'Features — AI Finance Ops',
    description:
      'Real-time MRR, ARR, churn, LTV, and runway tracking for SaaS founders.',
    url: 'https://aifinanceops.app/features',
    siteName: 'AI Finance Ops',
    images: [{ url: 'https://aifinanceops.app/og-image.png', width: 1200, height: 630, alt: 'AI Finance Ops Features' }],
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Features — AI Finance Ops',
    description: 'Real-time MRR, ARR, churn, LTV, and runway tracking for SaaS founders.',
    images: ['https://aifinanceops.app/og-image.png'],
  },
}

const FEATURES = [
  {
    icon: '📈',
    title: 'MRR & ARR Tracking',
    description:
      'See your Monthly and Annual Recurring Revenue update in real-time the moment a payment lands. Annual plans are automatically normalized to monthly so your numbers are always accurate.',
  },
  {
    icon: '📉',
    title: 'Churn Rate & Revenue Churn',
    description:
      'Track logo churn and revenue churn side-by-side. Identify which cohorts are churning fastest and take action before it compounds.',
  },
  {
    icon: '💰',
    title: 'LTV Calculator',
    description:
      'Customer Lifetime Value calculated automatically from real payment data — not estimates. Segment by plan, acquisition channel, or cohort.',
  },
  {
    icon: '🛫',
    title: 'Runway Calculator',
    description:
      'Know exactly how many months of runway you have left based on your current burn rate. Get alerted before you drop below a threshold you set.',
  },
  {
    icon: '💳',
    title: 'Multi-processor Support',
    description:
      'Connect Stripe today for a unified revenue dashboard. PayPal and LemonSqueezy integrations are coming soon.',
  },
  {
    icon: '🤖',
    title: 'AI-powered Insights',
    description:
      'Get plain-English summaries of what changed this week, why it happened, and what to do about it — powered by AI that understands SaaS metrics.',
  },
  {
    icon: '📊',
    title: 'Cash Flow Tracker',
    description:
      'Monitor inflows and outflows in one place. Understand the gap between MRR and actual cash in your bank account.',
  },
  {
    icon: '📬',
    title: 'Automated Reports',
    description:
      'Receive a weekly email digest of your key metrics every Monday morning. Share a live dashboard link with investors — no login required for them.',
  },
  {
    icon: '🔒',
    title: 'Read-only & Secure',
    description:
      'You connect Stripe with an API key you control — we recommend a restricted key with read access only, so the key itself cannot move money or modify your account. All data is encrypted at rest and in transit.',
  },
]

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-gray-950 pt-24 pb-24 px-6">
      <div className="mx-auto max-w-6xl">

        {/* Hero */}
        <div className="text-center mb-20">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-4">
            Everything you need
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
            SaaS Financial Intelligence,{' '}
            <span className="text-emerald-400">Without the Complexity</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
            AI Finance Ops gives early-stage founders a real-time view of MRR, churn, LTV, and runway — connected to Stripe in minutes, no SQL or spreadsheets needed.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/register"
              className="px-6 py-3 rounded-lg bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition-colors"
            >
              Start Free Trial
            </Link>
            <Link
              href="/pricing"
              className="px-6 py-3 rounded-lg border border-gray-700 text-gray-300 font-semibold hover:border-gray-500 transition-colors"
            >
              View Pricing
            </Link>
          </div>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-gray-800 bg-gray-900/50 p-6 hover:border-gray-700 transition-colors"
            >
              <div className="text-3xl mb-4">{feature.icon}</div>
              <h2 className="text-white font-semibold text-lg mb-2">{feature.title}</h2>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-10 text-center mb-24">
          <h2 className="text-2xl font-bold text-white mb-3">Ready to stop guessing your numbers?</h2>
          <p className="text-gray-400 mb-6">Connect Stripe and get your first report in under 5 minutes. No credit card required.</p>
          <Link
            href="/register"
            className="inline-block px-8 py-3 rounded-lg bg-emerald-500 text-white font-semibold hover:bg-emerald-600 transition-colors"
          >
            Start Free — No Credit Card
          </Link>
        </div>

        {/* How It Works */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold text-white text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Connect Stripe", desc: "Create a restricted, read-only Stripe API key and paste it in — about 5 minutes. We can never move money or modify your account." },
              { step: "2", title: "Auto-Sync Data", desc: "AI Finance Ops automatically pulls your subscription data, calculates all metrics, and builds your dashboard. No manual setup." },
              { step: "3", title: "Get Insights", desc: "See your MRR, churn, runway, and cash flow in real time. Get AI-powered recommendations for growing your revenue." },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-xl mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Who Uses AI Finance Ops */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Built for Founders Like You</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Solo Founders", desc: "You're building solo and don't have a finance team. You need to understand your numbers in 30 seconds, not 30 minutes." },
              { title: "Bootstrapped Startups", desc: "Every dollar counts. You need to know your runway, burn rate, and which customers are most valuable — without paying $200/mo for enterprise tools." },
              { title: "Early-Stage Teams", desc: "You're growing fast and need to share metrics with investors and team members. Automated reports save hours every week." },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-gray-800 bg-gray-900/50 p-6">
                <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-24">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Frequently Asked Questions</h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {[
              { q: "How long does it take to set up?", a: "About 5 minutes. Create a restricted, read-only Stripe API key, paste it in, and AI Finance Ops automatically pulls your data and builds your dashboard." },
              { q: "Is my Stripe data safe?", a: "Yes. You connect with an API key you control — we recommend a restricted key with read access only — and our sync only reads subscriptions and invoices. All data is encrypted in transit and at rest." },
              { q: "What if I have multiple Stripe accounts?", a: "You can connect multiple Stripe accounts and view all your metrics in a single dashboard. Each account is tracked separately." },
              { q: "Do I need to know SQL or Excel?", a: "No. AI Finance Ops calculates everything automatically. Connect Stripe and your metrics are ready in minutes." },
              { q: "Can I share reports with investors?", a: "Yes. Generate shareable links for any report or dashboard. No login required for viewers." },
            ].map((item) => (
              <div key={item.q} className="border border-gray-800 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-white mb-3">{item.q}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Internal links for SEO */}
        <div className="border-t border-gray-800 pt-16">
          <InternalLinks links={CALCULATOR_LINKS} title="Free SaaS Calculators" variant="grid" />
          <InternalLinks links={COMPARISON_LINKS} title="See How We Compare" variant="grid" />
        </div>

      </div>
      <FaqSchema items={[
        { question: "How long does it take to set up?", answer: "About 5 minutes. Create a restricted, read-only Stripe API key, paste it in, and AI Finance Ops automatically pulls your data and builds your dashboard." },
        { question: "Is my Stripe data safe?", answer: "Yes. You connect with an API key you control — we recommend a restricted key with read access only — and our sync only reads subscriptions and invoices. All data is encrypted in transit and at rest." },
        { question: "What if I have multiple Stripe accounts?", answer: "You can connect multiple Stripe accounts and view all your metrics in a single dashboard. Each account is tracked separately." },
        { question: "Do I need to know SQL or Excel?", answer: "No. AI Finance Ops calculates everything automatically. Connect Stripe and your metrics are ready in minutes." },
        { question: "Can I share reports with investors?", answer: "Yes. Generate shareable links for any report or dashboard. No login required for viewers." },
      ]} />
    </div>
  )
}
