import type { Metadata } from "next"
import { Mail, Clock } from "lucide-react"
import { ContactForm } from "./ContactForm"

export const metadata: Metadata = {
  title: "Contact — AI Finance Ops",
  description: "Questions, feedback or support? Contact the AI Finance Ops team at hello@aifinanceops.app.",
  alternates: { canonical: "https://aifinanceops.app/contact" },
  openGraph: {
    title: "Contact — AI Finance Ops",
    description: "Questions, feedback or support? Reach out to the AI Finance Ops team.",
    url: "https://aifinanceops.app/contact",
    siteName: "AI Finance Ops",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Contact — AI Finance Ops",
    description: "Questions, feedback or support? Reach out to the AI Finance Ops team.",
  },
}

export default function ContactPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-white mb-4">Get in touch</h1>
        <p className="text-lg text-gray-400 max-w-xl mx-auto">
          Questions about your account, billing or Stripe connection? Send us a note and we&apos;ll help.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 mb-10">
        <div className="flex items-start gap-3 rounded-xl border border-gray-800 bg-gray-900/50 p-5">
          <Mail className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-white">Email us directly</p>
            <a href="mailto:hello@aifinanceops.app" className="text-sm text-emerald-400 hover:text-emerald-300 underline underline-offset-2">
              hello@aifinanceops.app
            </a>
          </div>
        </div>
        <div className="flex items-start gap-3 rounded-xl border border-gray-800 bg-gray-900/50 p-5">
          <Clock className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-white">Expected reply time</p>
            <p className="text-sm text-gray-400">Within 2 business days <em className="text-gray-500">(placeholder — owner to confirm)</em></p>
          </div>
        </div>
      </div>

      <ContactForm />
    </main>
  )
}
