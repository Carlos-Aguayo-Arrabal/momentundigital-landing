import { CONTACT_EMAIL, FOUNDER_NAME, ORGANIZATION_ID, SITE_DESCRIPTION, SITE_NAME, SITE_URL, SOCIAL_PROFILES } from '@/config/site'
import { FAQS } from '@/config/homeContent'
import { serviceContent } from '@/config/serviceContent'
import { resourceContent } from '@/config/resourceContent'

type SchemaNode = Record<string, unknown>

const SPAIN = { '@type': 'Country', name: 'España' }
const ADDRESS = { '@type': 'PostalAddress', addressLocality: 'Almería', addressRegion: 'Andalucía', addressCountry: 'ES' }

export function organizationNode(): SchemaNode {
  return {
    '@type': 'Organization', '@id': ORGANIZATION_ID, name: SITE_NAME, alternateName: 'Momentun Digital', url: SITE_URL, description: SITE_DESCRIPTION,
    logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png`, width: 512, height: 512 },
    image: `${SITE_URL}/images/momentun-hero-system.png`, email: CONTACT_EMAIL, address: ADDRESS, areaServed: SPAIN,
    founder: { '@type': 'Person', '@id': `${SITE_URL}/#founder`, name: FOUNDER_NAME, url: `${SITE_URL}/sobre-nosotros` },
    contactPoint: { '@type': 'ContactPoint', contactType: 'customer service', email: CONTACT_EMAIL, url: `${SITE_URL}/contacto`, areaServed: 'ES', availableLanguage: 'es' },
    brand: { '@type': 'Brand', name: 'AOVE Digital', url: 'https://aovedigital.es/' },
    sameAs: SOCIAL_PROFILES,
  }
}

function businessNode(): SchemaNode {
  return {
    '@type': 'ProfessionalService', '@id': `${SITE_URL}/#business`, name: SITE_NAME, url: SITE_URL, email: CONTACT_EMAIL, description: SITE_DESCRIPTION,
    image: `${SITE_URL}/images/momentun-hero-system.png`, address: ADDRESS, areaServed: SPAIN, parentOrganization: { '@id': ORGANIZATION_ID }, sameAs: SOCIAL_PROFILES,
    serviceType: ['Tiendas online', 'Desarrollo web', 'Automatización de procesos con IA', 'Software a medida', 'Desarrollo de MVP'],
  }
}

function serviceNodes(): SchemaNode[] {
  return Object.values(serviceContent).map((service) => ({
    '@type': 'Service', '@id': `${SITE_URL}/${service.slug}#service`, name: service.eyebrow, description: service.intro, url: `${SITE_URL}/${service.slug}`, provider: { '@id': `${SITE_URL}/#business` }, areaServed: SPAIN,
  }))
}

function guidesNode(): SchemaNode {
  return {
    '@type': 'ItemList', name: 'Guías para decidir',
    itemListElement: Object.values(resourceContent).map((guide, index) => ({ '@type': 'ListItem', position: index + 1, name: guide.title, url: `${SITE_URL}/recursos/${guide.slug}` })),
  }
}

export function homeSchema(): SchemaNode {
  return { '@context': 'https://schema.org', '@graph': [
    organizationNode(),
    businessNode(),
    { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: SITE_NAME, url: SITE_URL, inLanguage: 'es-ES', publisher: { '@id': ORGANIZATION_ID } },
    { '@type': 'WebPage', '@id': `${SITE_URL}/#webpage`, url: SITE_URL, name: 'Desarrollo SaaS a medida y automatización', description: SITE_DESCRIPTION, inLanguage: 'es-ES', isPartOf: { '@id': `${SITE_URL}/#website` }, about: { '@id': ORGANIZATION_ID } },
    ...serviceNodes(),
    guidesNode(),
    { '@type': 'FAQPage', '@id': `${SITE_URL}/#faq`, mainEntity: FAQS.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) },
  ] }
}
