import type { Metadata } from 'next'
import { ResourceArticle } from '@/components/marketing/ResourceArticle'
import { resourceContent } from '@/config/resourceContent'

export const metadata: Metadata = {
  title: 'Qué es la automatización con IA: definición',
  description: 'Definición de automatización con IA, qué la distingue de las reglas automáticas tradicionales y qué papel sigue teniendo una persona en el proceso.',
  alternates: { canonical: '/recursos/que-es-automatizacion-con-ia' },
  openGraph: { title: 'Qué es la automatización con IA', description: 'En qué se diferencia de automatizar sin más y de un chatbot genérico.', url: '/recursos/que-es-automatizacion-con-ia', type: 'article', images: ['/images/resource-what-is-ai-automation.jpg'] },
}

export default function Page() { return <ResourceArticle content={resourceContent['que-es-automatizacion-con-ia']} /> }
