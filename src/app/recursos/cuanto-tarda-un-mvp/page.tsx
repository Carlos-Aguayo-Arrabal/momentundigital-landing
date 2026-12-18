import type { Metadata } from 'next'
import { ResourceArticle } from '@/components/marketing/ResourceArticle'
import { resourceContent } from '@/config/resourceContent'

export const metadata: Metadata = {
  title: 'Cuánto tarda en desarrollarse un MVP: guía de plazos',
  description: 'Qué decide el plazo real de un MVP, qué fases no puedes saltarte y cómo evitar que el calendario se alargue sin control.',
  alternates: { canonical: '/recursos/cuanto-tarda-un-mvp' },
  openGraph: { title: 'Cuánto tarda en desarrollarse un MVP', description: 'Cómo estimar el calendario de la primera versión sin recortar lo esencial.', url: '/recursos/cuanto-tarda-un-mvp', type: 'article', images: ['/images/resource-mvp-timeline.jpg'] },
}

export default function Page() { return <ResourceArticle content={resourceContent['cuanto-tarda-un-mvp']} /> }
