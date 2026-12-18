import type { Metadata } from 'next'
import { ResourceArticle } from '@/components/marketing/ResourceArticle'
import { resourceContent } from '@/config/resourceContent'

export const metadata: Metadata = {
  title: 'Cuánto tarda un software a medida en estar operativo',
  description: 'Qué fases determinan el calendario de una herramienta interna a medida y qué señales indican un plazo poco realista.',
  alternates: { canonical: '/recursos/cuanto-tarda-software-medida' },
  openGraph: { title: 'Cuánto tarda un software a medida en estar operativo', description: 'Análisis, migración de datos, pruebas con el equipo real y formación: el calendario completo.', url: '/recursos/cuanto-tarda-software-medida', type: 'article', images: ['/images/resource-software-operations.png'] },
}

export default function Page() { return <ResourceArticle content={resourceContent['cuanto-tarda-software-medida']} /> }
