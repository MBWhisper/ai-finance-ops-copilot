import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Choose a new password — AI Finance Ops",
  description: "Set a new password for your AI Finance Ops account.",
  alternates: { canonical: "https://aifinanceops.app/update-password" },
  robots: { index: false, follow: false },
}

export default function UpdatePasswordLayout({ children }: { children: React.ReactNode }) {
  return children
}
