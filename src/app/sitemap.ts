import type { MetadataRoute } from 'next'
import { resourceContent } from '@/config/resourceContent'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://momentundigital.com'
  const guides = Object.keys(resourceContent).map((slug) => `/recursos/${slug}`)
  const pages = ['', '/contacto', '/sobre-nosotros', '/portfolio', '/desarrollo-saas', '/automatizacion-ia', '/desarrollo-mvp', '/software-empresarial', '/recursos', ...guides, '/aviso-legal', '/cookies']
  return pages.map((path, index) => ({ url: `${base}${path}`, lastModified: new Date(), changeFrequency: 'monthly', priority: index === 0 ? 1 : 0.8 }))
}
