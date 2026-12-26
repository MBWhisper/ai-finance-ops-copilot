import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Reset your password — AI Finance Ops",
  description: "Request a password reset link for your AI Finance Ops account.",
  alternates: { canonical: "https://aifinanceops.app/forgot-password" },
  robots: { index: false, follow: false },
}

export default function ForgotPasswordLayout({ children }: { children: React.ReactNode }) {
  return children
}
