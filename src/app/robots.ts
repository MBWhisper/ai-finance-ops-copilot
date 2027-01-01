import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/dashboard',
          '/dashboard/',
          '/api/',
          '/_next/',
          '/admin',
          '/onboarding',
          '/signup',
          '/sign-in',
          '/sign-up',
          '/setup',
          '/calculators',
        ],
      },
    ],
    sitemap: 'https://aifinanceops.app/sitemap.xml',
  }
}
