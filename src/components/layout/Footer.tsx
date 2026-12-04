import Link from "next/link"
import { Logo } from "@/components/logo"
import { ProductHuntBadge } from "@/components/marketing/ProductHuntBadge"

/**
 * Shared footer for every public page. Kept in one place so legal, support
 * and disclosure links cannot drift between pages.
 */
export function Footer() {
  return (
    <footer className="border-t border-gray-800 px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Logo size={28} />
              <span className="text-[15px] font-bold tracking-tight text-white">
                AI<span className="text-emerald-400">Finance</span>Ops
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">
              SaaS financial intelligence for early-stage founders.
            </p>
            <p className="text-xs text-gray-400">&copy; 2026 AI Finance Ops. All rights reserved.</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Product</h3>
            <ul className="space-y-3">
              <li><Link href="/#features" className="text-sm text-gray-400 hover:text-white transition-colors">Features</Link></li>
              <li><Link href="/pricing" className="text-sm text-gray-400 hover:text-white transition-colors">Pricing</Link></li>
              <li><Link href="/blog" className="text-sm text-gray-400 hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/register" className="text-sm text-gray-400 hover:text-white transition-colors">Start Free Trial</Link></li>
              <li><Link href="/demo/overview" className="text-sm text-gray-400 hover:text-white transition-colors">Live Demo</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Free Tools</h3>
            <ul className="space-y-3">
              <li><Link href="/mrr-tracker" className="text-sm text-gray-400 hover:text-white transition-colors">MRR Tracker</Link></li>
              <li><Link href="/arr-calculator" className="text-sm text-gray-400 hover:text-white transition-colors">ARR Calculator</Link></li>
              <li><Link href="/churn-rate-calculator" className="text-sm text-gray-400 hover:text-white transition-colors">Churn Rate Calculator</Link></li>
              <li><Link href="/ltv-calculator" className="text-sm text-gray-400 hover:text-white transition-colors">LTV Calculator</Link></li>
              <li><Link href="/runway-calculator" className="text-sm text-gray-400 hover:text-white transition-colors">Runway Calculator</Link></li>
              <li><Link href="/cash-flow-tracker" className="text-sm text-gray-400 hover:text-white transition-colors">Cash Flow Tracker</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Compare</h3>
            <ul className="space-y-3">
              <li><Link href="/vs-baremetrics" className="text-sm text-gray-400 hover:text-white transition-colors">vs Baremetrics</Link></li>
              <li><Link href="/vs-chartmogul" className="text-sm text-gray-400 hover:text-white transition-colors">vs ChartMogul</Link></li>
              <li><Link href="/vs-profitwell" className="text-sm text-gray-400 hover:text-white transition-colors">vs ProfitWell</Link></li>
              <li><Link href="/vs-stripe-sigma" className="text-sm text-gray-400 hover:text-white transition-colors">vs Stripe Sigma</Link></li>
              <li><Link href="/vs-recurly" className="text-sm text-gray-400 hover:text-white transition-colors">vs Recurly</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-wrap gap-6">
          <div className="flex-1 min-w-[200px]">
            <p className="text-xs text-gray-400 mb-3">Company</p>
            <div className="flex flex-wrap gap-4">
              <Link href="/about" className="text-xs text-gray-400 hover:text-white transition-colors">About</Link>
              <a href="mailto:hello@aifinanceops.app" className="text-xs text-gray-400 hover:text-white transition-colors">Contact</a>
              <a href="mailto:hello@aifinanceops.app" className="text-xs text-gray-400 hover:text-white transition-colors">Support</a>
              <Link href="/privacy" className="text-xs text-gray-400 hover:text-white transition-colors">Privacy Policy</Link>
              <Link href="/privacy#cookies" className="text-xs text-gray-400 hover:text-white transition-colors">Cookie Policy</Link>
              <Link href="/terms" className="text-xs text-gray-400 hover:text-white transition-colors">Terms of Service</Link>
              <a href="https://www.linkedin.com/in/mo-systemarchitect" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-400 hover:text-white transition-colors">LinkedIn</a>
              <a href="https://twitter.com/MbtechE80106" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-400 hover:text-white transition-colors">Twitter / X</a>
            </div>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-3">Follow Mo</p>
            <div className="flex flex-wrap gap-4">
              <a href="https://www.youtube.com/@AIKnowlidgi" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-400 hover:text-white transition-colors">▶ YouTube</a>
              <a href="https://www.tiktok.com/@aiknowleedge" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-400 hover:text-white transition-colors">🎵 TikTok</a>
              <a href="https://www.instagram.com/aiknowleedge" target="_blank" rel="noopener noreferrer" className="text-xs text-gray-400 hover:text-white transition-colors">📸 Instagram</a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-800 pt-8">
          <p className="text-xs text-gray-400 mb-3">Featured on</p>
          <div className="flex flex-wrap items-center gap-4">
            <ProductHuntBadge />
            <a href="https://aihuntlist.com/tool/ai-finance-ops-copilot" target="_blank" rel="noopener noreferrer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="https://frogdr.com/aihuntlist.com/badge-white-sm.svg?round=1" alt="Featured on AIHuntList" className="h-6" />
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-800 pt-8">
          <p className="text-xs text-gray-400 mb-3">Recommended tools:</p>
          <div className="flex flex-wrap gap-4 text-xs">
            <a href="https://go.fiverr.com/visit/?bta=870194&brand=fiverraffiliates" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-200 transition-colors">Fiverr Affiliates</a>
            <a href="https://www.binance.com/register?ref=782089850" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-gray-200 transition-colors">Binance</a>
          </div>
          <p className="mt-3 text-xs text-gray-500">
            Some links are affiliate links — we may earn a commission at no extra cost to you.
          </p>
        </div>
      </div>
    </footer>
  )
}
