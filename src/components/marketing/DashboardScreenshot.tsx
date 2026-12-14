"use client"

import { ScrollReveal } from "@/components/landing-interactive"
import { MouseSpotlight, GrainOverlay } from "@/components/ui/mouse-spotlight"
import { AlertTriangle, TrendingDown, DollarSign } from "lucide-react"

/**
 * Site-owned illustrative dashboard mock. Used on the homepage and on
 * /mrr-tracker so both show the same sample MRR as the live demo.
 */
export function DashboardScreenshot() {
  return (
    <section className="relative isolate overflow-hidden px-6 py-12 sm:py-16">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/08 via-transparent to-transparent" />
        <div className="absolute left-1/2 top-1/2 h-[700px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-600/04 blur-[80px] animate-aurora-1" />
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: `linear-gradient(rgba(16,185,129,0.3) 1px, transparent 1px)`, backgroundSize: `40px 40px` }} />
        <GrainOverlay />
      </div>
      <MouseSpotlight />
      <div className="mx-auto max-w-4xl">
        <ScrollReveal>
          <div className="rounded-2xl border border-gray-800 bg-gray-900/50 p-1 shadow-2xl shadow-emerald-500/5">
            {/* Browser Chrome */}
            <div className="flex items-center gap-2 rounded-t-xl border-b border-gray-800 bg-gray-900 px-4 py-3">
              <div className="flex gap-1.5">
                <div className="h-3 w-3 rounded-full bg-red-500/80" />
                <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
                <div className="h-3 w-3 rounded-full bg-green-500/80" />
              </div>
              <div className="ml-4 flex-1 rounded-md bg-gray-800/50 px-3 py-1.5 text-xs text-gray-400">
                aifinanceops.app/dashboard
              </div>
            </div>
            {/* Dashboard Content */}
            <div className="relative rounded-b-xl bg-gray-950 p-4 sm:p-6">
              <div className="mb-4 flex items-center justify-center gap-1.5 rounded-md border border-dashed border-gray-700 bg-gray-900/30 px-3 py-1.5 text-[11px] text-gray-400">
                Illustrative dashboard data — your real metrics appear after connecting Stripe
              </div>
              <div className="absolute right-4 top-4 hidden rounded-full bg-red-500/10 border border-red-500/20 px-3 py-1 text-xs font-medium text-red-400 sm:block">
                Churn alert
              </div>
              <div className="absolute bottom-16 left-4 hidden rounded-full bg-blue-500/10 border border-blue-500/20 px-3 py-1 text-xs font-medium text-blue-400 sm:block">
                MRR movement
              </div>
              <div className="absolute bottom-4 right-4 hidden rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-xs font-medium text-emerald-400 sm:block">
                Runway forecast
              </div>
              {/* Metric Cards */}
              <div className="grid gap-4 sm:grid-cols-3 mb-6">
                <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-4">
                  <div className="flex items-center gap-2 text-gray-400 text-xs font-medium mb-2">
                    <DollarSign className="h-3.5 w-3.5" />
                    MRR
                  </div>
                  <div className="text-2xl font-bold text-white">$24,500</div>
                  <div className="mt-1 text-xs text-emerald-400 font-medium">+12.3% from last month</div>
                </div>
                <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-4">
                  <div className="flex items-center gap-2 text-gray-400 text-xs font-medium mb-2">
                    <TrendingDown className="h-3.5 w-3.5" />
                    Churn Rate
                  </div>
                  <div className="text-2xl font-bold text-white">3.2%</div>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-red-400 font-medium">
                    <AlertTriangle className="h-3 w-3" />
                    Spike detected — 2 accounts at risk
                  </div>
                </div>
                <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-4">
                  <div className="flex items-center gap-2 text-gray-400 text-xs font-medium mb-2">
                    <DollarSign className="h-3.5 w-3.5" />
                    Cash Runway
                  </div>
                  <div className="text-2xl font-bold text-white">14 months</div>
                  <div className="mt-1 text-xs text-emerald-400 font-medium">On track</div>
                </div>
              </div>
              {/* Bar Chart */}
              <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-4">
                <div className="mb-4 text-sm font-medium text-gray-300">90-Day Cash Flow Forecast</div>
                <div className="flex items-end gap-1.5 h-32">
                  {[35, 42, 38, 55, 48, 62, 58, 72, 65, 78, 82, 88, 75, 92, 85, 95, 88, 98, 90, 92, 86, 94, 88, 96, 91, 99, 93, 97, 90, 100].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t bg-emerald-500/60 transition-all hover:bg-emerald-400"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
                <div className="mt-2 flex justify-between text-[10px] text-gray-400">
                  <span>Jun</span>
                  <span>Jul</span>
                  <span>Aug</span>
                  <span>Sep</span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
