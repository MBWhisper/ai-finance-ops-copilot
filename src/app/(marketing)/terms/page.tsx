import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'The terms that govern your use of AI Finance Ops — accounts, billing, data access, acceptable use and liability.',
  alternates: { canonical: 'https://aifinanceops.app/terms' },
  openGraph: {
    title: 'Terms of Service — AI Finance Ops',
    description: 'The terms that govern your use of AI Finance Ops.',
    url: 'https://aifinanceops.app/terms',
    siteName: 'AI Finance Ops',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary',
    title: 'Terms of Service — AI Finance Ops',
    description: 'The terms that govern your use of AI Finance Ops.',
  },
}

export default function TermsPage() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold mb-2">Terms of Service</h1>
      <p className="text-sm text-muted-foreground mb-10">
        Last updated: December 04, 2026
      </p>

      <section className="space-y-8 text-base leading-relaxed">

        <div>
          <h2 className="text-xl font-semibold mb-2">1. Service Description</h2>
          <p>
            AI Finance Ops (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) operates aifinanceops.app. AI Finance Ops is a
            web-based financial dashboard for SaaS founders. It connects to your billing account on a read-only
            basis and turns that data into metrics and forecasts — including MRR, ARR, churn, LTV, runway and
            cash-flow projections.
          </p>
          <p className="mt-2">
            The service is provided as software for generating analytics. It is not an accounting, bookkeeping,
            auditing, tax, investment or financial advisory service.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">2. Accounts</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>You must be at least 18 years old and capable of entering into a binding agreement.</li>
            <li>You must provide accurate, current information and keep it up to date.</li>
            <li>You are responsible for safeguarding your login credentials and for all activity under your account.</li>
            <li>Notify us immediately at <a href="mailto:hello@aifinanceops.app" className="underline">hello@aifinanceops.app</a> if you suspect unauthorized access.</li>
            <li>One account per person or organisation, in line with the plan you subscribe to.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">3. Plans &amp; Billing</h2>
          <p>Our current plans are:</p>
          <ul className="list-disc pl-5 space-y-1 mt-2">
            <li><strong>Free</strong> — $0/month</li>
            <li><strong>Founder</strong> — $29/month, or $23/month billed annually ($278/year)</li>
            <li><strong>Growth</strong> — $79/month, or $63/month billed annually ($758/year)</li>
          </ul>
          <p className="mt-2">
            Annual billing saves 20% compared with paying monthly. Plan inclusions are described on the{' '}
            <Link href="/pricing" className="underline">Pricing page</Link>, which forms part of these terms.
          </p>
          <ul className="list-disc pl-5 space-y-1 mt-2">
            <li>Prices are in USD. Payments are processed by Stripe.</li>
            <li>Paid plans are billed in advance at the start of each billing period and renew automatically unless cancelled.</li>
            <li>Applicable taxes may be added at checkout.</li>
            <li>If you upgrade mid-period, the new plan takes effect immediately and the difference is charged pro rata.</li>
            <li>If you downgrade, the change takes effect at the start of your next billing period.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">4. Cancellation &amp; Refunds</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>You can cancel your paid plan at any time from your dashboard settings. Cancellation stops the next renewal; you keep access until the end of the period you already paid for.</li>
            <li>Payments are non-refundable except where required by law, or where we agree otherwise in writing.</li>
            <li>If you believe you were charged in error, contact <a href="mailto:hello@aifinanceops.app" className="underline">hello@aifinanceops.app</a> and we will review it.</li>
            <li>Free plans can be stopped at any time by disconnecting your accounts or deleting your account.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">5. Read-Only Stripe Data Access</h2>
          <p>
            We connect to your Stripe account through Stripe&apos;s official authorization flow, with <strong>read-only</strong> access.
          </p>
          <ul className="list-disc pl-5 space-y-1 mt-2">
            <li>We read your billing data to compute the metrics and forecasts shown in your dashboard.</li>
            <li>We do not initiate charges, refunds, payouts, disputes or changes to your Stripe account.</li>
            <li>You can revoke our access at any time from your Stripe dashboard or from your AI Finance Ops settings.</li>
            <li>You remain responsible for your own Stripe account and for the accuracy of the data in it.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">6. Not Financial Advice</h2>
          <p className="font-medium">
            Nothing on this site or in the product is financial, accounting, tax, legal or investment advice.
          </p>
          <p className="mt-2">
            Our forecasts are estimates generated from your historical data using stated assumptions. They are
            scenario tools, not promises or guarantees of future results. Real outcomes vary. Always do your own
            due diligence and speak to a qualified professional before making decisions about your company&apos;s
            finances, pricing, hiring or fundraising.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">7. Acceptable Use</h2>
          <p>You agree not to:</p>
          <ul className="list-disc pl-5 space-y-1 mt-2">
            <li>Use the service for any unlawful, fraudulent or misleading purpose.</li>
            <li>Attempt to gain unauthorized access to our systems, other accounts, or data that is not yours.</li>
            <li>Probe, scan or test the vulnerability of our systems, or circumvent security or rate limits.</li>
            <li>Reverse engineer, decompile or copy the service except where the law expressly permits it.</li>
            <li>Resell, sublicense or redistribute access to your account without our written consent.</li>
            <li>Upload malware, or interfere with the integrity or performance of the service.</li>
            <li>Use the service to build a competing product by systematically scraping or extracting our data.</li>
            <li>Enter data you do not have the right to process, including other people&apos;s personal data.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">8. Your Data</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>You retain ownership of the data you connect and upload.</li>
            <li>You grant us a limited licence to process that data solely to provide the service to you.</li>
            <li>We may create aggregated or anonymised statistics that cannot identify you, for example to improve the product.</li>
            <li>We never sell your personal or financial data. See our <Link href="/privacy" className="underline">Privacy Policy</Link>.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">9. Third-Party Services</h2>
          <p>
            The service relies on third parties such as Stripe, Supabase and Vercel. Your use of those services is
            governed by their own terms. We are not responsible for the availability, accuracy or acts of those
            providers.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">10. Intellectual Property</h2>
          <p>
            AI Finance Ops, including its software, design, text and branding, is owned by us or our licensors.
            We grant you a limited, non-exclusive, non-transferable licence to use the service for your own
            business while your account is active.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">11. Disclaimers &amp; Limitation of Liability</h2>
          <p>
            The service is provided &quot;as is&quot; and &quot;as available&quot;. To the fullest extent permitted by law, we
            disclaim all warranties, express or implied, including merchantability, fitness for a particular
            purpose and non-infringement. We do not warrant that the service will be uninterrupted, error-free or
            that forecasts will be accurate.
          </p>
          <p className="mt-2">
            To the fullest extent permitted by law, we are not liable for any indirect, incidental, special,
            consequential or punitive damages, or for any loss of profits, revenue, data or goodwill. Our total
            liability for any claim arising out of these terms is limited to the amount you paid us in the
            twelve (12) months before the claim arose. Some jurisdictions do not allow certain limitations, so
            these may not apply to you.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">12. Termination</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>You may stop using the service and delete your account at any time.</li>
            <li>We may suspend or terminate your access if you breach these terms, if required by law, or to protect the service and its users.</li>
            <li>Where reasonable, we will give you notice and a chance to export your data first.</li>
            <li>Sections that by their nature should survive termination — including disclaimers, liability limits and governing law — survive it.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">13. Governing Law</h2>
          <p>
            These terms are governed by the laws of the Kingdom of Morocco, without regard to its conflict-of-law
            rules. Any dispute will be handled in the courts of that jurisdiction, subject to any mandatory
            consumer protections that apply where you live.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            <em>Governing-law jurisdiction is a placeholder pending final confirmation.</em>
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">14. Changes to These Terms</h2>
          <p>
            We may update these terms as the product changes. For material changes we will give notice, for
            example by email or an in-product notice, before they take effect. Continuing to use the service after
            a change takes effect means you accept the updated terms. If you do not agree, stop using the service
            and close your account.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">15. Contact</h2>
          <p>
            Questions about these terms:<br />
            <a href="mailto:hello@aifinanceops.app" className="underline">hello@aifinanceops.app</a>
          </p>
          <p className="mt-2">
            Related: <Link href="/privacy" className="underline">Privacy Policy</Link> &middot;{' '}
            <Link href="/pricing" className="underline">Pricing</Link>
          </p>
        </div>

      </section>
    </main>
  )
}
