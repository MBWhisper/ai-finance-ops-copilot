"use client"

import { useEffect, useState, useCallback } from "react"
import { ChevronDown, ChevronUp, ArrowUp } from "lucide-react"

/* ─── Shared IntersectionObserver for all ScrollReveal instances ─── */
let sharedObserver: IntersectionObserver | null = null
const observedCallbacks = new WeakMap<Element, () => void>()

function getSharedObserver(): IntersectionObserver {
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const cb = observedCallbacks.get(entry.target)
            cb?.()
            sharedObserver?.unobserve(entry.target)
            observedCallbacks.delete(entry.target)
          }
        }
      },
      { threshold: 0.1 }
    )
  }
  return sharedObserver
}

/* ─── Scroll Reveal (single shared observer) ─── */
export function ScrollReveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const [visible, setVisible] = useState(false)
  const ref = useCallback((node: HTMLDivElement | null) => {
    if (!node) return
    observedCallbacks.set(node, () => setVisible(true))
    getSharedObserver().observe(node)
  }, [])

  return (
    <div ref={ref} className={`reveal ${visible ? "visible" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

/* ─── FAQ Accordion ─── */
const faqs = [
  {
    q: "Do I need a credit card to start?",
    a: "No. The free plan is completely free forever — no card required. You only need a credit card when you upgrade to a paid plan."
  },
  {
    q: "Which payment processors do you support?",
    a: "Stripe is fully supported today. PayPal and LemonSqueezy integrations are coming soon. If you use a different processor, reach out and we'll prioritize it."
  },
  {
    q: "How is this different from Baremetrics?",
    a: "AI Finance Ops is built for solo founders and early-stage teams — simpler, significantly cheaper (free vs Baremetrics' $49/mo Launch plan), and includes AI-powered cash flow forecasting that Baremetrics doesn't offer."
  },
  {
    q: "How accurate is the 90-day cash flow forecast?",
    a: "The forecast uses your actual Stripe data to build P50, P80, and P95 projections. It accounts for subscription renewals, churn probability, and historical patterns. Most founders find it accurate within 10-15% for the first 30 days."
  },
  {
    q: "Can I connect multiple Stripe accounts?",
    a: "Yes — the Growth plan ($79/mo) supports 3 workspaces, each with its own Stripe connection. Founder includes 1 workspace."
  },
  {
    q: "Is my Stripe data secure?",
    a: "Yes. You connect Stripe with an API key you control — we recommend a restricted key with read access only — and our sync only reads subscriptions and invoices, so we never charge your customers or modify your subscriptions. All data is encrypted at rest and in transit."
  },
  {
    q: "How long does setup take?",
    a: "About 5 minutes. Create a restricted, read-only Stripe API key, paste it in, and your MRR dashboard populates with historical data going back up to 24 months."
  },
  {
    q: "Do you move money or change my Stripe account?",
    a: "No. Our sync only reads subscriptions and invoices; we do not charge customers, issue refunds or change prices. With a restricted read-only key, the key itself cannot make changes either."
  },
  {
    q: "What happens after I click Start free?",
    a: "Create an account, connect Stripe (about 5 minutes), and your MRR, churn and runway appear automatically. No credit card is required for the Free plan."
  },
  {
    q: "Is there a money-back guarantee?",
    a: "Paid plans can be cancelled anytime and stay active until the end of the billing period; payments are non-refundable, so start on the Free plan to evaluate."
  },
  {
    q: "Which integrations are live?",
    a: "Stripe today. PayPal and Plaid bank connections are on the roadmap and not yet available."
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes — cancel from your account settings with one click. Your data remains accessible for 30 days after cancellation, giving you time to export anything you need."
  },
]

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <div key={i} className="rounded-xl border border-gray-800 bg-gray-900/50 overflow-hidden transition-all duration-300">
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            aria-expanded={openIndex === i}
            aria-controls={`faq-answer-${i}`}
            className="flex w-full items-center justify-between px-6 py-5 text-left text-sm font-medium text-gray-200 hover:text-white transition-colors"
          >
            <span>{faq.q}</span>
            {openIndex === i
              ? <ChevronUp aria-hidden="true" className="h-4 w-4 text-emerald-400 shrink-0 ml-4" />
              : <ChevronDown aria-hidden="true" className="h-4 w-4 text-gray-500 shrink-0 ml-4" />}
          </button>
          <div
            id={`faq-answer-${i}`}
            role="region"
            aria-label={faq.q}
            className={`overflow-hidden transition-all duration-300 ${openIndex === i ? "max-h-96" : "max-h-0"}`}
          >
            <div className="px-6 pb-5 text-sm text-gray-400 leading-relaxed">
              {faq.a}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

/* ─── Animated Counter ─── */
export function AnimatedCounter({ target, suffix = "", prefix = "", label }: { target: number; suffix?: string; prefix?: string; label: string }) {
  const [count, setCount] = useState(0)
  const [visible, setVisible] = useState(false)
  const ref = useCallback((node: HTMLDivElement | null) => {
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect() } },
      { threshold: 0.1 }
    )
    observer.observe(node)
  }, [])

  useEffect(() => {
    if (!visible) return
    let start = 0
    const duration = 2000
    const step = Math.ceil(target / (duration / 16))
    const timer = setInterval(() => {
      start += step
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(start)
    }, 16)
    return () => clearInterval(timer)
  }, [visible, target])

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl font-bold text-emerald-400 mb-2" aria-live="polite">
        {prefix}{count.toLocaleString()}{suffix}
      </div>
      <p className="text-gray-400 text-sm">{label}</p>
    </div>
  )
}

/* ─── Back to Top ─── */
export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const handle = () => setVisible(window.scrollY > 600)
    window.addEventListener("scroll", handle, { passive: true })
    return () => window.removeEventListener("scroll", handle)
  }, [])

  if (!visible) return null

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg shadow-emerald-600/25 hover:bg-emerald-500 transition-all animate-fade-in"
      aria-label="Back to top"
    >
      <ArrowUp aria-hidden="true" className="h-5 w-5" />
    </button>
  )
}
