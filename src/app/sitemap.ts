import { MetadataRoute } from 'next'
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const BASE = 'https://aifinanceops.app'

function getBlogSlugs(): { slug: string; date: string }[] {
  const postsDir = path.join(process.cwd(), 'src/app/(marketing)/blog/_posts')
  if (!fs.existsSync(postsDir)) return []
  return fs.readdirSync(postsDir)
    .filter(f => f.endsWith('.mdx'))
    .map(f => {
      const raw = fs.readFileSync(path.join(postsDir, f), 'utf-8')
      const { data } = matter(raw)
      return {
        slug: (data.slug as string) ?? f.replace('.mdx', ''),
        date: (data.date as string) ?? new Date().toISOString().split('T')[0],
      }
    })
}

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getBlogSlugs()

  const staticPages: MetadataRoute.Sitemap = [
    // Core pages
    { url: BASE,                                    changeFrequency: 'weekly',  priority: 1.0 },
    { url: `${BASE}/features`,                      changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/pricing`,                       changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/blog`,                          changeFrequency: 'daily',   priority: 0.9 },
    { url: `${BASE}/about`,                         changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE}/terms`,                         changeFrequency: 'yearly',  priority: 0.3 },
    { url: `${BASE}/privacy`,                       changeFrequency: 'yearly',  priority: 0.3 },
    { url: `${BASE}/security`,                      changeFrequency: 'yearly',  priority: 0.5 },
    { url: `${BASE}/demo/overview`,                 changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE}/contact`,                       changeFrequency: 'yearly',  priority: 0.3 },
    // Free Tools (high search intent)
    { url: `${BASE}/runway-calculator`,             changeFrequency: 'monthly', priority: 0.95 },
    { url: `${BASE}/mrr-tracker`,                   changeFrequency: 'monthly', priority: 0.95 },
    { url: `${BASE}/mrr-calculator`,                changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/arr-calculator`,                changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/churn-rate-calculator`,         changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/ltv-calculator`,                changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/cash-flow-tracker`,             changeFrequency: 'monthly', priority: 0.9 },
    // Landing Pages
    { url: `${BASE}/stripe-mrr-dashboard`,          changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/saas-cash-flow-forecast`,       changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/ai-finance-bootstrapped-startups`, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/automate-reporting`,            changeFrequency: 'monthly', priority: 0.85 },
    // Competitor comparison pages (high search intent)
    { url: `${BASE}/vs-baremetrics`,                changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/vs-chartmogul`,                 changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/vs-profitwell`,                 changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/vs-recurly`,                    changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/vs-stripe-sigma`,               changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/baremetrics-alternative`,       changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/chartmogul-alternative`,        changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/profitwell-alternative`,        changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/stripe-dashboard-alternative`,  changeFrequency: 'monthly', priority: 0.85 },
    // Pillar content & guides
    { url: `${BASE}/what-is-mrr`,                   changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/saas-benchmarks-2026`,          changeFrequency: 'monthly', priority: 0.85 },
    { url: `${BASE}/saas-financial-dashboard`,      changeFrequency: 'monthly', priority: 0.85 },
  ]

  const blogPages: MetadataRoute.Sitemap = posts.map(p => ({
    url: `${BASE}/blog/${p.slug}`,
    lastModified: new Date(p.date),
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  return [...staticPages, ...blogPages]
}
