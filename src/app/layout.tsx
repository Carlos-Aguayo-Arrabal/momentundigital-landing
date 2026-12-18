import type { Metadata } from 'next'
import { GoogleAnalytics } from '@/components/analytics/GoogleAnalytics'
import { Inter_Tight } from 'next/font/google'
import { WebMcpTools } from '@/components/agents/WebMcpTools'
import './globals.css'

const interTight = Inter_Tight({ subsets: ['latin'], weight: ['400', '500', '600', '700', '800'], variable: '--font-inter-tight', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://momentundigital.com'),
  title: { default: 'Desarrollo SaaS a medida y automatización | MOMENTUNDIGITAL', template: '%s | MOMENTUNDIGITAL' },
  description: 'Tiendas online, webs, automatización con IA y software a medida para pequeñas empresas. Carlos Aguayo y Momentun Digital: negocio, diseño y desarrollo en un mismo sitio.',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  openGraph: {
    title: 'Desarrollo SaaS a medida y automatización | MOMENTUNDIGITAL',
    description: 'Estrategia, diseño y desarrollo de productos SaaS, MVP y automatizaciones con IA para empresas.',
    locale: 'es_ES',
    siteName: 'MOMENTUNDIGITAL',
    type: 'website',
    url: '/',
    images: [{ url: '/images/momentun-hero-system.png', width: 1672, height: 941, alt: 'Sistema digital modular de MOMENTUNDIGITAL' }],
  },
  twitter: { card: 'summary_large_image', title: 'MOMENTUNDIGITAL | Desarrollo SaaS a medida', description: 'Productos SaaS, MVP y automatización con IA para empresas.', images: ['/images/momentun-hero-system.png'] },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" className={interTight.variable}>
      <body>{children}<WebMcpTools /><GoogleAnalytics measurementId={process.env.NEXT_PUBLIC_GA_ID} /></body>
    </html>
  )
}
