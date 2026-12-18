import type { Metadata } from 'next'
import { ResourceArticle } from '@/components/marketing/ResourceArticle'
import { resourceContent } from '@/config/resourceContent'

export const metadata: Metadata = {
  title: 'Ejemplos de software a medida para empresas',
  description: 'Patrones habituales de herramientas internas a medida que sustituyen hojas de cálculo y procesos manuales, y cómo saber si tu caso encaja.',
  alternates: { canonical: '/recursos/ejemplos-software-medida' },
  openGraph: { title: 'Ejemplos de software a medida para empresas', description: 'Cuándo compensa construir una herramienta interna propia frente a seguir a mano.', url: '/recursos/ejemplos-software-medida', type: 'article', images: ['/images/resource-software-examples.jpg'] },
}

export default function Page() { return <ResourceArticle content={resourceContent['ejemplos-software-medida']} /> }
