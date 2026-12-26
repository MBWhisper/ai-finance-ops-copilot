"use client"

import { useState } from "react"
import { ArrowRight, Check, Loader2 } from "lucide-react"

export function ContactForm() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || "Could not send your message. Please email hello@aifinanceops.app directly.")
      } else {
        setSent(true)
        setName("")
        setEmail("")
        setMessage("")
      }
    } catch {
      setError("Network error. Please email hello@aifinanceops.app directly.")
    } finally {
      setLoading(false)
    }
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10">
          <Check className="h-6 w-6 text-emerald-400" />
        </div>
        <h2 className="text-xl font-bold text-white mb-2">Message sent</h2>
        <p className="text-sm text-gray-400">
          Thanks for reaching out — we&apos;ll reply to your email as soon as we can.
        </p>
        <button
          onClick={() => setSent(false)}
          className="mt-6 text-sm text-emerald-400 hover:text-emerald-300 underline underline-offset-2"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 rounded-2xl border border-gray-800 bg-gray-900/50 p-6 sm:p-8">
      {error && (
        <div className="rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}
      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-gray-300 mb-2">Your name</label>
        <input
          id="contact-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          minLength={2}
          maxLength={100}
          autoComplete="name"
          className="w-full h-12 rounded-xl border border-gray-800 bg-gray-950/60 px-4 text-sm text-white placeholder-gray-600 focus:border-emerald-500/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 transition-colors"
          placeholder="Alex"
        />
      </div>
      <div>
        <label htmlFor="contact-email" className="block text-sm font-medium text-gray-300 mb-2">Email address</label>
        <input
          id="contact-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          autoComplete="email"
          className="w-full h-12 rounded-xl border border-gray-800 bg-gray-950/60 px-4 text-sm text-white placeholder-gray-600 focus:border-emerald-500/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 transition-colors"
          placeholder="you@company.com"
        />
      </div>
      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-gray-300 mb-2">Message</label>
        <textarea
          id="contact-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          minLength={10}
          maxLength={4000}
          rows={6}
          className="w-full rounded-xl border border-gray-800 bg-gray-950/60 p-4 text-sm text-white placeholder-gray-600 focus:border-emerald-500/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 transition-colors resize-y"
          placeholder="How can we help?"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="group inline-flex w-full items-center justify-center gap-2 h-12 rounded-xl bg-emerald-600 px-6 text-sm font-semibold text-white hover:bg-emerald-500 transition-all disabled:opacity-60 shadow-lg shadow-emerald-600/20"
      >
        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : (
          <>Send message <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" /></>
        )}
      </button>
    </form>
  )
}
