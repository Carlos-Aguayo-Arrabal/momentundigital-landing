import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://momentundigital.com'
  return { rules: { userAgent: '*', allow: '/', disallow: ['/api/'], other: { 'Content-Signal': 'search=yes, ai-input=yes, ai-train=no' } }, sitemap: `${base}/sitemap.xml` }
}
