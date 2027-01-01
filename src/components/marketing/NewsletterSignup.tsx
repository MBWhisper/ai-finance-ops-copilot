"use client"

import Link from "next/link"
import { ScrollReveal } from "@/components/landing-interactive"
import { ArrowRight } from "lucide-react"

/**
 * Formerly an email capture form, but there is no newsletter backend
 * (no /api/newsletter route), so it promised a subscription it could
 * not deliver. Replaced with an honest CTA until a real list exists.
 */
export function NewsletterSignup() {
  return (
    <section className="border-t border-gray-800 px-6 py-16">
      <div className="mx-auto max-w-lg text-center">
        <ScrollReveal>
          <h2 className="text-xl font-bold text-white mb-2">Get SaaS finance tips</h2>
          <p className="text-sm text-gray-400 mb-6">
            Read our guides on MRR growth, cash flow, and bootstrapping —
            or connect Stripe and see your own numbers.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/register"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-500 transition-all"
            >
              Start free — connect Stripe <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-lg border border-gray-700 px-6 py-3 text-sm font-semibold text-gray-300 hover:border-emerald-500/50 hover:text-white transition-colors"
            >
              Read the blog
            </Link>
          </div>
          <p className="mt-3 text-xs text-gray-400">Free forever plan · No credit card · Read-only access</p>
        </ScrollReveal>
      </div>
    </section>
  )
}
