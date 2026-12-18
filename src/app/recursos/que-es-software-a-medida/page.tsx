import type { Metadata } from 'next'
import { ResourceArticle } from '@/components/marketing/ResourceArticle'
import { resourceContent } from '@/config/resourceContent'

export const metadata: Metadata = {
  title: 'Qué es el software a medida: definición y diferencias',
  description: 'Definición de software a medida, en qué se diferencia de un SaaS y de una plantilla low-code, y qué lo hace propiedad de quien lo encarga.',
  alternates: { canonical: '/recursos/que-es-software-a-medida' },
  openGraph: { title: 'Qué es el software a medida', description: 'Cuándo se llama así con propiedad y cuándo se justifica construirlo.', url: '/recursos/que-es-software-a-medida', type: 'article', images: ['/images/resource-what-is-software.jpg'] },
}

export default function Page() { return <ResourceArticle content={resourceContent['que-es-software-a-medida']} /> }
