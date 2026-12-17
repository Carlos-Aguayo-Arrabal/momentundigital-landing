import Link from 'next/link'
import Image from 'next/image'
import { ProjectLeadForm } from '@/components/public/ProjectLeadForm'
import { LeadAssistant } from '@/components/marketing/LeadAssistant'
import { SiteHeader } from '@/components/site/SiteHeader'
import { SiteFooter } from '@/components/site/SiteFooter'
import { SiteRail, type RailItem } from '@/components/site/SiteRail'
import { HeroCartel } from '@/components/home/HeroCartel'
import { WorkReel } from '@/components/home/WorkReel'
import { WORK_ITEMS, APP_ITEMS, TOOL_ITEMS, type ToolItem } from '@/config/portfolioContent'
import { BOOKING_URL } from '@/lib/booking'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://momentundigital.com'

const RAIL: RailItem[] = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'trabajo', label: 'Trabajo' },
  { id: 'soluciones', label: 'Servicios' },
  { id: 'estudio', label: 'Estudio' },
  { id: 'proceso', label: 'Cómo trabajo' },
  { id: 'preguntas', label: 'Preguntas' },
  { id: 'diagnostico', label: 'Contacto' },
]

const SOLUTIONS: Array<{ title: string; text: string; href: string }> = [
  { title: 'Tiendas online', text: 'Catálogo, carrito, pagos con tarjeta y Bizum, envíos y fichas que venden. Tuyas, sin comisiones por venta.', href: '/software-empresarial' },
  { title: 'Webs de empresa', text: 'Una web rápida que explica bien lo que haces y convierte visitas en llamadas o pedidos.', href: '/desarrollo-mvp' },
  { title: 'Automatización con IA', text: 'Asistentes, avisos y procesos conectados para dejar de copiar datos entre Excel, correo y WhatsApp.', href: '/automatizacion-ia' },
  { title: 'CRM y portales a medida', text: 'Clientes, oportunidades, documentos y pagos en un sistema pensado para cómo trabajas tú.', href: '/software-empresarial' },
  { title: 'Reservas y citas', text: 'Disponibilidad, recordatorios y cobros desde un único sitio, sin llamadas de ida y vuelta.', href: '/software-empresarial' },
  { title: 'SaaS y MVP', text: 'De la idea a un producto que se puede usar y medir en unas seis semanas.', href: '/desarrollo-saas' },
]

const PHASES: Array<[string, string, string]> = [
  ['Semana 1', 'Definición', 'Objetivo, alcance y arquitectura'],
  ['Semana 2', 'Prototipo', 'Pantallas y flujo revisados contigo'],
  ['Semanas 3 a 5', 'Construcción', 'Producto funcional y conectado'],
  ['Semana 6', 'Lanzamiento', 'En producción, con métricas'],
]

const FAQS: Array<[string, string]> = [
  ['¿Cuánto tarda un primer lanzamiento?', 'Una web o tienda bien definida suele estar lista en 3 a 6 semanas. El plazo depende del alcance, las integraciones y lo rápido que revisemos juntos.'],
  ['¿Cómo se define el presupuesto?', 'Después del diagnóstico te mando una propuesta cerrada con alcance, entregables y calendario. Sabes qué se construye antes de empezar.'],
  ['¿El código y la web serán míos?', 'Sí. Al terminar recibes el código, los diseños y la documentación. No dependes de mí para seguir.'],
  ['¿Puedes continuar algo que ya existe?', 'Sí. Primero reviso lo que hay y te propongo una mejora segura, sin parar tu negocio.'],
  ['¿Qué pasa después del lanzamiento?', 'Puedo encargarme del mantenimiento y de nuevas mejoras, o dejarlo todo preparado para que lo lleve tu equipo.'],
]

const RESOURCES: Array<{ href: string; tag: string; title: string; time: string }> = [
  { href: '/recursos/cuanto-cuesta-desarrollar-saas', tag: 'Coste SaaS', title: 'Cuánto cuesta desarrollar un SaaS y qué debe incluir', time: '8 min' },
  { href: '/recursos/precio-desarrollo-mvp', tag: 'Presupuesto MVP', title: 'Cómo estimar el precio de una primera versión funcional', time: '7 min' },
  { href: '/recursos/ejemplos-automatizacion-ia-empresas', tag: 'IA para empresas', title: 'Ejemplos de automatización con IA que pueden ser rentables', time: '8 min' },
]

function ToolList({ title, items }: { title: string; items: ToolItem[] }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul className="md-tool-grid" role="list">
        {items.map((item) => (
          <li key={item.name} className="md-tool-card">
            <div className="md-tool-cover">
              <Image
                src={item.cover}
                alt=""
                fill
                sizes="(max-width: 520px) 90vw, (max-width: 960px) 45vw, 320px"
              />
              {item.brand && (
                <div className="md-tool-brand">
                  <Image src={item.brand} alt="" fill sizes="68px" />
                </div>
              )}
            </div>
            <div className="md-tool-body">
              <h4>{item.name}</h4>
              <p>{item.description}</p>
              {item.url ? (
                <a href={item.url} target="_blank" rel="noopener noreferrer">
                  {item.urlLabel ?? 'Verla'} <span aria-hidden="true">↗</span>
                </a>
              ) : <span className="md-tool-status">Uso interno</span>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function HomePage() {
  const structuredData = { '@context': 'https://schema.org', '@type': 'ProfessionalService', '@id': `${siteUrl}/#business`, name: 'MOMENTUNDIGITAL', url: siteUrl, email: 'contacto@momentundigital.com', founder: { '@type': 'Person', name: 'Carlos Aguayo' }, description: 'Estudio de producto digital: tiendas online, webs, automatización con IA y software a medida para pequeñas empresas.', areaServed: { '@type': 'Country', name: 'España' }, serviceType: ['Tiendas online', 'Desarrollo web', 'Automatización de procesos con IA', 'Software a medida', 'Desarrollo de MVP'] }
  return (
    <main className="md-site md-home">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
      <a className="md-skip" href="#trabajo">Saltar al contenido</a>
      <SiteHeader overlay />
      <SiteRail items={RAIL} />

      <HeroCartel />

      <section id="trabajo" className="md-band md-dark" data-tone="dark" aria-labelledby="t-trabajo">
        <WorkReel items={WORK_ITEMS} />
        <div className="md-wrap md-more">
          <ToolList title="Apps y automatizaciones" items={APP_ITEMS} />
          <ToolList title="Herramientas a medida" items={TOOL_ITEMS} />
        </div>
      </section>

      <section id="soluciones" className="md-band" data-tone="light" aria-labelledby="t-soluciones">
        <div className="md-wrap">
          <div className="md-split">
            <div><p className="md-kick">Qué hago</p><h2 id="t-soluciones">Software que encaja con tu negocio, no al revés.</h2></div>
            <p className="md-lead">No vendo una tecnología concreta. Elijo lo que necesita cada proyecto y te lo explico sin jerga.</p>
          </div>
          <div className="md-solutions">
            {SOLUTIONS.map((item, index) => (
              <Link key={item.title} href={item.href} className="md-solution">
                <span>{String(index + 1).padStart(2, '0')}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <b>Ver cómo lo hago ↗</b>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="estudio" className="md-band md-paper" data-tone="light" aria-labelledby="t-estudio">
        <div className="md-wrap">
          <div className="md-split md-split-end">
            <div><p className="md-kick">El estudio</p><h2 id="t-estudio">Menos proveedores. Más producto.</h2></div>
            <div className="md-prose">
              <p>Soy Carlos Aguayo. Nací en Torredonjimeno (Jaén), entre olivos, y hoy trabajo desde Almería. Momentun Digital es mi estudio: junto negocio, diseño y desarrollo en un mismo sitio, así las decisiones no se pierden entre intermediarios.</p>
              <p>Antes de escribir una línea de código pregunto tres cosas: quién lo va a usar, qué tiene que resolver y qué podemos dejar fuera. Me hablas a mí directamente.</p>
            </div>
          </div>
          <div className="md-brands">
            <a className="md-brandc" href="https://aovedigital.es/" target="_blank" rel="noopener noreferrer"><Image src="/images/trabajos/aove.jpg" alt="Portada de aovedigital.es" width={1200} height={759} sizes="(max-width: 760px) 90vw, 600px" /><div><h3>AOVE Digital</h3><p>Mi marca para almazaras y cooperativas: tienda online propia, pagos con tarjeta y Bizum, envíos y fotos de producto.</p><span>aovedigital.es ↗</span></div></a>
            <blockquote className="md-quote">Una web tiene que servir para algo: que te encuentren, que te compren o que te ahorre horas. Si no, sobra.</blockquote>
          </div>
        </div>
      </section>

      <section id="proceso" className="md-band" data-tone="light" aria-labelledby="t-proceso">
        <div className="md-wrap">
          <p className="md-kick">Cómo trabajo</p>
          <h2 id="t-proceso">De la idea a producción en unas seis semanas.</h2>
          <div className="md-steps">
            {PHASES.map(([time, title, text]) => <div key={title} className="md-step"><span>{time}</span><strong>{title}</strong><p>{text}</p></div>)}
          </div>
        </div>
      </section>

      <section id="preguntas" className="md-band md-paper" data-tone="light" aria-labelledby="t-preguntas">
        <div className="md-wrap md-split">
          <div><p className="md-kick">Preguntas frecuentes</p><h2 id="t-preguntas">Antes de empezar, todo claro.</h2></div>
          <div className="md-faq">
            {FAQS.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
          </div>
        </div>
        <div className="md-wrap md-resources">
          <div className="md-resources-head"><p className="md-kick">Recursos para decidir</p><Link href="/recursos">Ver todas las guías ↗</Link></div>
          <div className="md-resources-list">
            {RESOURCES.map((item) => <Link key={item.href} href={item.href}><small>{item.tag}</small><h3>{item.title}</h3><span>{item.time} ↗</span></Link>)}
          </div>
        </div>
      </section>

      <section id="diagnostico" className="md-band md-red" data-tone="dark" aria-labelledby="t-diagnostico">
        <div className="md-wrap md-contact">
          <div>
            <p className="md-kick">Diagnóstico gratuito · 30 minutos</p>
            <h2 id="t-diagnostico">¿Hablamos?</h2>
            <p>Cuéntame qué quieres construir y te digo, sin compromiso, cómo lo plantearía. Respondo en un máximo de 2 días laborables.</p>
            <div className="md-ctas">
              <a className="md-btn md-btn-light" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Reservar llamada ↗</a>
              <a className="md-btn md-btn-ghost" href="mailto:contacto@momentundigital.com">contacto@momentundigital.com</a>
            </div>
          </div>
          <div className="md-form"><ProjectLeadForm /></div>
        </div>
      </section>

      <SiteFooter />
      <LeadAssistant />
    </main>
  )
}
