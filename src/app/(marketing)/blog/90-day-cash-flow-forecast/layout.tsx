import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "90-Day Cash Flow Forecast — AI Finance Ops",
  description: "Redirect to the 90-day cash flow forecast guide.",
  robots: { index: false, follow: true },
}

export default function BlogRedirectLayout({ children }: { children: React.ReactNode }) {
  return children
}
