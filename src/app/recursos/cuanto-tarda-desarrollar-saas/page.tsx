import type { Metadata } from 'next'
import { ResourceArticle } from '@/components/marketing/ResourceArticle'
import { resourceContent } from '@/config/resourceContent'

export const metadata: Metadata = {
  title: 'Cuánto tarda en desarrollarse un SaaS: guía de plazos',
  description: 'Qué fases componen el calendario de un SaaS, qué lo alarga de verdad y qué preguntar antes de aceptar una fecha cerrada.',
  alternates: { canonical: '/recursos/cuanto-tarda-desarrollar-saas' },
  openGraph: { title: 'Cuánto tarda en desarrollarse un SaaS', description: 'Fases y factores reales de plazo antes de comprometerte con una fecha.', url: '/recursos/cuanto-tarda-desarrollar-saas', type: 'article', images: ['/images/resource-saas-planning.png'] },
}

export default function Page() { return <ResourceArticle content={resourceContent['cuanto-tarda-desarrollar-saas']} /> }
