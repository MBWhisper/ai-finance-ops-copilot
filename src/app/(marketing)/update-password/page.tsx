"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Loader2 } from "lucide-react"
import { createClient } from "@/lib/supabase/browser"
import { Logo } from "@/components/logo"
import { mapAuthError } from "@/lib/auth/error-messages"

export default function UpdatePasswordPage() {
  const router = useRouter()
  const supabase = createClient()
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError("")

    const { error: updateError } = await supabase.auth.updateUser({ password })

    if (updateError) {
      setError(mapAuthError(updateError))
      setLoading(false)
      return
    }

    router.push("/dashboard/overview")
  }

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center px-4 sm:px-6 py-16">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm">
        <div className="flex justify-center mb-8"><Link href="/"><Logo size={36} /></Link></div>
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-white">Choose a new password</h1>
          <p className="text-sm text-gray-500 mt-2">At least 8 characters.</p>
        </div>

        {error && (
          <div className="rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-3 mb-4 text-sm text-red-400">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative">
            <input
              id="new-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              placeholder=" "
              autoComplete="new-password"
              className="peer w-full h-12 rounded-xl border border-gray-800 bg-gray-900/50 px-4 pt-4 text-sm text-white placeholder-transparent focus:border-emerald-500/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 transition-colors"
            />
            <label htmlFor="new-password" className="absolute left-4 top-3.5 text-sm text-gray-500 transition-all duration-200 peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-placeholder-shown:text-gray-500 peer-focus:top-1.5 peer-focus:text-xs peer-focus:text-emerald-400 peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-gray-400">
              New password
            </label>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="group relative w-full h-12 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-sm font-semibold text-white hover:from-emerald-400 hover:to-teal-500 transition-all disabled:opacity-60 shadow-lg shadow-emerald-500/20"
          >
            {loading ? <Loader2 className="h-5 w-5 animate-spin mx-auto" /> : (
              <span className="inline-flex items-center gap-2">Update password <ArrowRight className="h-4 w-4" /></span>
            )}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-8">
          <Link href="/login" className="text-emerald-400 hover:text-emerald-300 font-medium transition-colors">Back to sign in</Link>
        </p>
      </motion.div>
    </div>
  )
}
