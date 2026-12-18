import type { Metadata } from 'next'
import { ResourceArticle } from '@/components/marketing/ResourceArticle'
import { resourceContent } from '@/config/resourceContent'

export const metadata: Metadata = {
  title: 'Ejemplos de SaaS a medida: patrones y oportunidad',
  description: 'Patrones habituales de productos SaaS a medida y una forma práctica de valorar si tu idea tiene una oportunidad real detrás.',
  alternates: { canonical: '/recursos/ejemplos-desarrollo-saas' },
  openGraph: { title: 'Ejemplos de SaaS a medida', description: 'Patrones de oportunidad y criterios para saber si tu idea de SaaS tiene mercado.', url: '/recursos/ejemplos-desarrollo-saas', type: 'article', images: ['/images/resource-saas-examples.jpg'] },
}

export default function Page() { return <ResourceArticle content={resourceContent['ejemplos-desarrollo-saas']} /> }
