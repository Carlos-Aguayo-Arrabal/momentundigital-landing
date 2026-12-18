import type { Metadata } from 'next'
import { ContentPage } from '@/components/site/ContentPage'
import { ABOUT_PAGE } from '@/config/pageContent'
import { organizationNode } from '@/lib/structured-data'
import { SITE_URL, ORGANIZATION_ID } from '@/config/site'

export const metadata: Metadata = { title: 'Sobre nosotros', description: ABOUT_PAGE.description, alternates: { canonical: ABOUT_PAGE.path }, openGraph: { title: `${ABOUT_PAGE.title} | MOMENTUNDIGITAL`, description: ABOUT_PAGE.description, url: ABOUT_PAGE.path, type: 'website', images: ['/images/momentun-hero-system.png'] } }

export default function AboutPage() {
  const schema = { '@context': 'https://schema.org', '@graph': [
    organizationNode(),
    { '@type': 'AboutPage', name: ABOUT_PAGE.title, description: ABOUT_PAGE.description, url: `${SITE_URL}${ABOUT_PAGE.path}`, inLanguage: 'es-ES', mainEntity: { '@id': ORGANIZATION_ID } },
  ] }
  return <ContentPage content={ABOUT_PAGE} schema={schema} />
}
