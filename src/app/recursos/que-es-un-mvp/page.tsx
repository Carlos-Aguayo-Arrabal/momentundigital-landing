import type { Metadata } from 'next'
import { ResourceArticle } from '@/components/marketing/ResourceArticle'
import { resourceContent } from '@/config/resourceContent'

export const metadata: Metadata = {
  title: 'Qué es un MVP: definición y errores comunes',
  description: 'Qué significa MVP, para qué sirve realmente y por qué no es lo mismo que un prototipo, una demo o una versión barata del producto final.',
  alternates: { canonical: '/recursos/que-es-un-mvp' },
  openGraph: { title: 'Qué es un MVP (y qué no lo es)', description: 'Definición clara y los errores más comunes al confundirlo con un prototipo.', url: '/recursos/que-es-un-mvp', type: 'article', images: ['/images/resource-what-is-mvp.jpg'] },
}

export default function Page() { return <ResourceArticle content={resourceContent['que-es-un-mvp']} /> }
