import { CONTACT_EMAIL, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/config/site'
import { FAQS, PHASES, SOLUTIONS } from '@/config/homeContent'
import { ABOUT_PAGE, LEGAL_NOTICE_PAGE, type PageContent } from '@/config/pageContent'
import { APP_ITEMS, TOOL_ITEMS, WORK_ITEMS, type ToolItem } from '@/config/portfolioContent'
import { resourceContent } from '@/config/resourceContent'
import { serviceContent } from '@/config/serviceContent'
import { BOOKING_URL } from '@/lib/booking'
import type { ResourceContent } from '@/components/marketing/ResourceArticle'
import type { ServiceContent } from '@/components/marketing/ServiceLanding'

const absolute = (path: string): string => new URL(path, SITE_URL).toString()
const bullets = (items: string[]): string => items.map((item) => `- ${item}`).join('\n')
const join = (...blocks: string[]): string => `${blocks.join('\n\n')}\n`

const serviceLinks = (): string => bullets(Object.values(serviceContent).map((item) => `[${item.eyebrow}](${absolute(`/${item.slug}.md`)}): ${item.intro}`))
const guideLinks = (): string => bullets(Object.values(resourceContent).map((item) => `[${item.title}](${absolute(`/recursos/${item.slug}.md`)}): ${item.description}`))
const workLinks = (): string => bullets(WORK_ITEMS.map((item) => `[${item.name}](${item.url}) (${item.kind}): ${item.description}`))
const toolLines = (items: ToolItem[]): string => bullets(items.map((item) => `${item.url ? `[${item.name}](${absolute(item.url)})` : item.name}: ${item.description}`))
const contactLines = (): string => bullets([`Correo: ${CONTACT_EMAIL}`, `Reservar diagnóstico gratuito de 30 minutos: ${BOOKING_URL}`, `Formulario: ${absolute('/contacto')}`, 'Respuesta en un máximo de 2 días laborables.'])

function homeMarkdown(): string {
  return join(`# ${SITE_NAME}`, `> ${SITE_DESCRIPTION}`, ABOUT_PAGE.sections[0].paragraphs[0],
    '## Soluciones', bullets(SOLUTIONS.map((item) => `[${item.title}](${absolute(item.href)}): ${item.text}`)),
    '## Servicios', serviceLinks(), '## Trabajo', workLinks(),
    '## Proceso', bullets(PHASES.map(([time, title, text]) => `${time}. ${title}: ${text}`)),
    '## Preguntas frecuentes', ...FAQS.map(([question, answer]) => `### ${question}\n\n${answer}`),
    '## Contacto', contactLines())
}

function serviceMarkdown(service: ServiceContent): string {
  return join(`# ${service.title}`, `> ${service.intro}`, service.definition,
    '## Cuándo tiene sentido', bullets(service.situations),
    '## Qué construimos', bullets(service.deliverables.map((item) => `**${item.title}**: ${item.text}`)),
    '## Cómo lo abordamos', bullets(service.process.map((item) => `**${item.title}**: ${item.text}`)),
    '## Preguntas antes de contratar', ...service.decisions.map((item) => `### ${item.question}\n\n${item.answer}`),
    '## Contacto', contactLines())
}

function guideMarkdown(guide: ResourceContent): string {
  return join(`# ${guide.title}`, `> ${guide.description}`, `${guide.category}. Actualizado: ${guide.updated}.`,
    ...guide.sections.flatMap((section) => [`## ${section.title}`, ...section.paragraphs, ...(section.points ? [bullets(section.points)] : [])]),
    `Servicio relacionado: [${guide.relatedService.label}](${absolute(guide.relatedService.href)})`)
}

function pageMarkdown(page: PageContent): string {
  return join(`# ${page.title}`, `> ${page.description}`, ...page.sections.flatMap((section) => [`## ${section.title}`, ...section.paragraphs]))
}

const portfolioMarkdown = (): string => join('# Portfolio', '## Webs y tiendas', workLinks(), '## Apps y automatizaciones', toolLines(APP_ITEMS), '## Herramientas a medida', toolLines(TOOL_ITEMS))

/** Todas las páginas con versión Markdown, indexadas por su ruta HTML. */
export const MARKDOWN_PAGES: Record<string, () => string> = {
  '/': homeMarkdown,
  '/contacto': () => join('# Contacto', contactLines()),
  '/portfolio': portfolioMarkdown,
  '/recursos': () => join('# Guías sobre SaaS, MVP y automatización con IA', guideLinks()),
  [ABOUT_PAGE.path]: () => pageMarkdown(ABOUT_PAGE),
  [LEGAL_NOTICE_PAGE.path]: () => pageMarkdown(LEGAL_NOTICE_PAGE),
  ...Object.fromEntries(Object.values(serviceContent).map((item) => [`/${item.slug}`, () => serviceMarkdown(item)])),
  ...Object.fromEntries(Object.values(resourceContent).map((item) => [`/recursos/${item.slug}`, () => guideMarkdown(item)])),
}

export function llmsTxt(): string {
  return join(`# ${SITE_NAME}`, `> ${SITE_DESCRIPTION}`,
    'Estudio de Carlos Aguayo, que trabaja desde Almería (España). El contenido está en español. Las páginas enlazadas aquí en formato .md también responden en Markdown si se pide su URL normal con la cabecera Accept: text/markdown.',
    '## Servicios', serviceLinks(), '## Guías', guideLinks(),
    '## Estudio', bullets([
      `[Inicio](${absolute('/index.md')}): resumen, proceso y preguntas frecuentes`,
      `[Sobre nosotros](${absolute('/sobre-nosotros.md')}): quién está detrás y cómo trabaja`,
      `[Portfolio](${absolute('/portfolio.md')}): webs, tiendas y herramientas publicadas`,
      `[Contacto](${absolute('/contacto.md')}): correo, formulario y reserva de llamada`,
    ]),
    '## Para agentes', bullets([`[Servidor MCP](${absolute('/.well-known/mcp/server-card.json')}): herramientas de solo lectura en ${absolute('/mcp')}`]),
    '## Optional', bullets([`[Aviso legal y términos](${absolute('/aviso-legal.md')})`, `[Privacidad](${absolute('/privacidad')})`, `[Cookies](${absolute('/cookies')})`]))
}
