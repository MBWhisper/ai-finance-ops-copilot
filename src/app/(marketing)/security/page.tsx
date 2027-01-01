import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Security',
  description:
    'How AI Finance Ops handles your Stripe key and financial data: restricted read-only keys, AES-256-GCM key encryption, sub-processors, retention and responsible disclosure.',
  alternates: { canonical: 'https://aifinanceops.app/security' },
  openGraph: {
    title: 'Security — AI Finance Ops',
    description:
      'How AI Finance Ops handles your Stripe key and financial data: restricted read-only keys, encryption, sub-processors and retention.',
    url: 'https://aifinanceops.app/security',
    siteName: 'AI Finance Ops',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary',
    title: 'Security — AI Finance Ops',
    description:
      'How AI Finance Ops handles your Stripe key and financial data: restricted read-only keys, encryption, sub-processors and retention.',
  },
}

export default function SecurityPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-2">Security</h1>
      <p className="text-sm text-muted-foreground mb-10">
        Last updated: January 01, 2027
      </p>

      <section className="space-y-8 text-base leading-relaxed">
        <div>
          <h2 className="text-xl font-semibold mb-2">1. Connecting Stripe: a key you control</h2>
          <p>
            You connect Stripe by creating an API key in your own Stripe dashboard and pasting it into
            Settings. We recommend a <strong>restricted key</strong> with <strong>read</strong> access to
            Subscriptions, Invoices and Prices only. With a restricted key, the key itself cannot create
            charges, issue refunds, make payouts or change your account — Stripe enforces those limits,
            not just our code. A standard secret key is also accepted for compatibility, but it grants
            broader access than we need, so a restricted key is the safer choice.
          </p>
          <p className="mt-2">
            Our sync only reads your subscriptions and invoices to calculate MRR, ARR, churn, LTV and
            cash-flow forecasts. We do not initiate charges, refunds, payouts, disputes or changes to
            your Stripe account. You can disconnect in Settings at any time, and you can revoke the key
            instantly in your Stripe dashboard — revoking it ends our access immediately.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">2. What we store</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Your account name and email; passwords are hashed and never stored in plaintext</li>
            <li>
              Your connected API key, encrypted with <strong>AES-256-GCM</strong> before it is stored in
              the database. The encryption key is held separately as a server environment variable, not
              in the database
            </li>
            <li>Subscription status and calculated MRR per subscription</li>
            <li>Invoice summaries: customer email, amount due, due date and status</li>
            <li>Daily calculated metrics (MRR, ARR, churn rate, LTV)</li>
          </ul>
          <p className="mt-2">
            We never receive or store your customers&apos; card numbers. Card payments stay with Stripe
            (for your customers) and Lemon Squeezy (for your AI Finance Ops subscription).
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">3. Encryption and account security</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>All data is transmitted over <strong>TLS 1.3</strong></li>
            <li>Data at rest is encrypted with <strong>AES-256</strong> via Supabase</li>
            <li>Connected API keys are additionally encrypted with AES-256-GCM at the application level (see §2)</li>
            <li>Sign-in is handled by Supabase Auth (email/password, Google, or magic link)</li>
            <li>MFA is enforced for all internal system access</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">4. AI Copilot and OpenAI</h2>
          <p>
            The AI Copilot is powered by <strong>OpenAI</strong>. When you ask it a question, your
            question and a summary of your metrics — such as MRR, churn, runway, forecast figures and
            overdue-invoice totals — are sent to OpenAI to generate the answer. The Copilot only runs
            when you use it, and only for signed-in users. If you prefer that your metrics are not sent
            to an AI provider, simply do not use the Copilot; the rest of the dashboard works without it.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">5. Sub-processors</h2>
          <p>We share data only with the providers needed to run the service, and we never sell your personal or financial data:</p>
          <ul className="list-disc pl-5 space-y-1 mt-2">
            <li><strong>Stripe</strong> — source of your billing data, accessed with the key you provide</li>
            <li><strong>Supabase</strong> — authentication and encrypted database storage</li>
            <li><strong>Vercel</strong> — hosting, plus privacy-friendly performance analytics</li>
            <li><strong>Lemon Squeezy</strong> — checkout and billing for your AI Finance Ops subscription</li>
            <li><strong>OpenAI</strong> — AI Copilot answers (see §4)</li>
            <li><strong>Resend</strong> — transactional email delivery</li>
            <li><strong>Sentry</strong> — anonymized error monitoring</li>
            <li><strong>Google Analytics / Google AdSense</strong> — optional analytics and advertising, only when you accept non-essential cookies</li>
          </ul>
          <p className="mt-2">
            Bank connectivity via Plaid and PayPal/Lemon Squeezy as customer-data integrations are not
            live today; we do not collect that data. See our{' '}
            <Link href="/privacy" className="underline">Privacy Policy</Link> for the full data-sharing
            description.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">6. Retention, export and deletion</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Account data: until deletion + 30 days</li>
            <li>Financial reports: 12 months</li>
            <li>Billing records: 7 years (legal requirement)</li>
          </ul>
          <p className="mt-2">
            You can request access, correction, export or deletion of your data by emailing{' '}
            <a href="mailto:privacy@aifinanceops.app" className="underline">privacy@aifinanceops.app</a>.
            We respond within 30 days.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">7. Responsible disclosure</h2>
          <p>
            Found a security issue? Please report it to{' '}
            <a href="mailto:security@aifinanceops.app" className="underline">security@aifinanceops.app</a>{' '}
            with enough detail to reproduce it, and give us a reasonable chance to fix it before public
            disclosure. Please do not access other users&apos; data or disrupt the service while testing.
          </p>
        </div>
      </section>
    </main>
  )
}
