import type { Metadata } from 'next'
import { ResourceArticle } from '@/components/marketing/ResourceArticle'
import { resourceContent } from '@/config/resourceContent'

export const metadata: Metadata = {
  title: 'Qué es un SaaS a medida: definición y diferencias',
  description: 'Definición de SaaS a medida, qué lo distingue de un SaaS genérico y de un software a medida tradicional, y cuándo tiene sentido plantearlo.',
  alternates: { canonical: '/recursos/que-es-un-saas-a-medida' },
  openGraph: { title: 'Qué es un SaaS a medida', description: 'En qué se diferencia de uno genérico y de un software a medida tradicional.', url: '/recursos/que-es-un-saas-a-medida', type: 'article', images: ['/images/resource-product-architecture.png'] },
}

export default function Page() { return <ResourceArticle content={resourceContent['que-es-un-saas-a-medida']} /> }
