import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Live Demo Dashboard — AI Finance Ops",
  description: "Explore a read-only preview of the AI Finance Ops MRR, churn and cash-flow dashboard.",
  alternates: { canonical: "https://aifinanceops.app/demo/overview" },
  robots: { index: false, follow: false },
}

export default function DemoOverviewLayout({ children }: { children: React.ReactNode }) {
  return children
}
