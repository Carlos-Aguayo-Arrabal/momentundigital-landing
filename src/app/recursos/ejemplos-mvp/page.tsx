import type { Metadata } from 'next'
import { ResourceArticle } from '@/components/marketing/ResourceArticle'
import { resourceContent } from '@/config/resourceContent'

export const metadata: Metadata = {
  title: 'Ejemplos de MVP: cuatro formas de validar una idea',
  description: 'Patrones habituales de primeras versiones que validan una hipótesis de negocio, y qué revela cada uno sobre si conviene seguir invirtiendo.',
  alternates: { canonical: '/recursos/ejemplos-mvp' },
  openGraph: { title: 'Ejemplos de MVP: cuatro formas de validar una idea', description: 'Qué aprender de cada patrón antes de decidir si escalar el producto.', url: '/recursos/ejemplos-mvp', type: 'article', images: ['/images/resource-mvp-examples.jpg'] },
}

export default function Page() { return <ResourceArticle content={resourceContent['ejemplos-mvp']} /> }
