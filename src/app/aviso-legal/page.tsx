import type { Metadata } from 'next'
import { ContentPage } from '@/components/site/ContentPage'
import { LEGAL_NOTICE_PAGE } from '@/config/pageContent'

export const metadata: Metadata = { title: LEGAL_NOTICE_PAGE.title, description: LEGAL_NOTICE_PAGE.description, alternates: { canonical: LEGAL_NOTICE_PAGE.path }, openGraph: { title: `${LEGAL_NOTICE_PAGE.title} | MOMENTUNDIGITAL`, description: LEGAL_NOTICE_PAGE.description, url: LEGAL_NOTICE_PAGE.path, type: 'website', images: ['/images/momentun-hero-system.png'] } }

export default function LegalNoticePage() {
  return <ContentPage content={LEGAL_NOTICE_PAGE} note="Última actualización: 18 de diciembre de 2026." />
}
