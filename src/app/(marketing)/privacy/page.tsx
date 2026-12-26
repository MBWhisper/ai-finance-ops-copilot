import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How AI Finance Ops collects, uses, and protects your data. We are committed to protecting your privacy.',
  robots: { index: false },
  alternates: { canonical: 'https://aifinanceops.app/privacy' },
  openGraph: {
    title: 'Privacy Policy — AI Finance Ops',
    description: 'How AI Finance Ops collects, uses, and protects your data.',
    url: 'https://aifinanceops.app/privacy',
    siteName: 'AI Finance Ops',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary',
    title: 'Privacy Policy — AI Finance Ops',
    description: 'How AI Finance Ops collects, uses, and protects your data.',
  },
}

export default function PrivacyPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
      <p className="text-sm text-muted-foreground mb-10">
        Last updated: June 02, 2026
      </p>

      <section className="space-y-8 text-base leading-relaxed">

        <div>
          <h2 className="text-xl font-semibold mb-2">1. Introduction</h2>
          <p>AI Finance Ops (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) operates aifinanceops.app. This Privacy Policy explains how we collect, use, store, and protect your personal and financial data. By using our service, you agree to the practices described here.</p>
          <p className="mt-2">Contact: <a href="mailto:privacy@aifinanceops.app" className="underline">privacy@aifinanceops.app</a></p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">2. Information We Collect</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Account info:</strong> Name, email, password (hashed — never stored in plaintext)</li>
            <li><strong>Stripe billing data:</strong> Revenue, subscriptions, invoices and transaction summaries (read-only access)</li>
            <li><strong>Usage data:</strong> Pages visited, features used, session duration</li>
            <li><strong>Error logs:</strong> Anonymized crash reports via Sentry</li>
          </ul>
          <p className="mt-2">
            <strong>Coming soon / not yet available:</strong> bank account data via Plaid, PayPal data and LemonSqueezy data. We do not collect these today.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">3. How We Use Your Data</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Provide and operate the service</li>
            <li>Generate financial reports and analytics</li>
            <li>Send transactional emails (receipts, alerts)</li>
            <li>Improve product features</li>
            <li>Comply with legal obligations</li>
          </ul>
          <p className="mt-2 font-medium">We never sell your personal or financial data to third parties.</p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">4. Data Sharing</h2>
          <p>We share data only with the service providers listed below, and never sell your personal or financial data:</p>
          <ul className="list-disc pl-5 space-y-1 mt-2">
            <li><strong>Stripe</strong> — billing data retrieval and payment processing (<a href="https://stripe.com/privacy" className="underline" target="_blank" rel="noopener noreferrer">stripe.com/privacy</a>)</li>
            <li><strong>Supabase</strong> — encrypted database storage</li>
            <li><strong>Vercel</strong> — hosting</li>
            <li><strong>Sentry</strong> — anonymized error monitoring</li>
            <li><strong>Google Analytics / Google AdSense</strong> — optional analytics and advertising, only when you accept non-essential cookies (see §9)</li>
            <li><strong>Affiliate partners</strong> — clicking a recommended-tool link sends you to that partner&apos;s site, which may record the referral</li>
          </ul>
          <p className="mt-2">
            <strong>Coming soon / not yet available:</strong> Plaid (bank account connectivity), PayPal (transaction data) and LemonSqueezy (payment processing). These integrations are not active today, so we do not share data with them.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">5. Data Security</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>All data transmitted over <strong>TLS 1.3</strong></li>
            <li>Data at rest encrypted with <strong>AES-256</strong> via Supabase</li>
            <li>Stripe access tokens stored as encrypted environment variables</li>
            <li>MFA enforced for all internal system access</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">6. Data Retention</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Account data: until deletion + 30 days</li>
            <li>Financial reports: 12 months</li>
            <li>Plaid transaction data (coming soon — not yet collected): 90-day rolling window once launched</li>
            <li>Billing records: 7 years (legal requirement)</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">7. Your Rights</h2>
          <p>You have the right to access, correct, delete, or export your data. To exercise any right, email: <a href="mailto:privacy@aifinanceops.app" className="underline">privacy@aifinanceops.app</a>. We respond within 30 days.</p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">8. Third-Party Financial Data (Stripe)</h2>
          <p>When you connect Stripe, we request read-only access to the billing data needed to generate your reports. We do not initiate charges, refunds or payouts, and we do not sell or share your financial data. You can disconnect at any time from Settings or from your Stripe dashboard.</p>
          <p className="mt-2"><strong>Coming soon / not yet available:</strong> Plaid bank connectivity, PayPal and LemonSqueezy integrations. They are not live today.</p>
        </div>

        <div>
          <h2 id="cookies" className="text-xl font-semibold mb-2">9. Cookies and analytics</h2>
          <p>
            We use essential cookies for authentication. We also use Google Analytics to measure usage and, where
            enabled, Google AdSense for advertising. These third-party tags may load on a deferred basis, but all
            analytics and advertising storage is <strong>denied by default</strong> through Google Consent Mode v2
            until you choose <strong>Accept all</strong> in our cookie banner.
          </p>
          <p className="mt-2">
            If you choose <strong>Decline</strong>, all optional storage stays denied. Your choice is remembered in
            your browser&apos;s local storage (key: <code>cookieConsent</code>); clearing site data resets it. We do
            not set advertising or tracking cookies based on analytics unless you have accepted them.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">10. Contact</h2>
          <p>
            Privacy: <a href="mailto:privacy@aifinanceops.app" className="underline">privacy@aifinanceops.app</a><br/>
            Security: <a href="mailto:security@aifinanceops.app" className="underline">security@aifinanceops.app</a>
          </p>
        </div>

      </section>
    </main>
  )
}
