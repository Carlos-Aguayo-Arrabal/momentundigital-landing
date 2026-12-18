import { CONTACT_EMAIL, FOUNDER_NAME, LEGAL_IDENTITY, SITE_NAME, SITE_URL } from '@/config/site'

export interface PageSection {
  title: string
  paragraphs: string[]
}

export interface PageContent {
  path: string
  kicker: string
  title: string
  description: string
  sections: PageSection[]
}

export const ABOUT_PAGE: PageContent = {
  path: '/sobre-nosotros',
  kicker: 'El estudio',
  title: 'Sobre Momentun Digital',
  description: 'Momentun Digital es el estudio de Carlos Aguayo en Almería: webs, tiendas online, automatización con IA y software a medida para pequeñas empresas.',
  sections: [
    { title: 'Quién está detrás', paragraphs: ['Soy Carlos Aguayo. Nací en Torredonjimeno (Jaén), entre olivos, y hoy trabajo desde Almería. Momentun Digital es mi estudio: junto negocio, diseño y desarrollo en un mismo sitio, así las decisiones no se pierden entre intermediarios.'] },
    { title: 'Qué hago', paragraphs: ['Tiendas online, webs de empresa, automatización de procesos con IA, CRM y portales a medida, sistemas de reservas, y productos SaaS y MVP. No vendo una tecnología concreta: elijo lo que necesita cada proyecto y te lo explico sin jerga.'] },
    { title: 'Cómo trabajo', paragraphs: ['Antes de escribir una línea de código pregunto tres cosas: quién lo va a usar, qué tiene que resolver y qué podemos dejar fuera. Me hablas a mí directamente.', 'Después del diagnóstico recibes una propuesta cerrada con alcance, entregables y calendario. Al terminar, el código, los diseños y la documentación son tuyos.'] },
    { title: 'AOVE Digital', paragraphs: ['AOVE Digital es mi marca para almazaras y cooperativas: tienda online propia, pagos con tarjeta y Bizum, envíos y fotos de producto. Está en https://aovedigital.es/.'] },
    { title: 'Hablemos', paragraphs: [`Escríbeme a ${CONTACT_EMAIL}. Respondo en un máximo de 2 días laborables.`] },
  ],
}

const ownerDetails = [
  `Titular: ${FOUNDER_NAME}, que opera con el nombre comercial ${SITE_NAME}.`,
  LEGAL_IDENTITY.taxId && `NIF: ${LEGAL_IDENTITY.taxId}.`,
  LEGAL_IDENTITY.address && `Domicilio: ${LEGAL_IDENTITY.address}.`,
  `Correo electrónico: ${CONTACT_EMAIL}.`,
  `Sitio web: ${SITE_URL}.`,
].filter(Boolean).join(' ')

export const LEGAL_NOTICE_PAGE: PageContent = {
  path: '/aviso-legal',
  kicker: 'Información legal',
  title: 'Aviso legal y términos de uso',
  description: 'Titular del sitio web de MOMENTUNDIGITAL y condiciones que se aplican a su uso.',
  sections: [
    { title: 'Titular del sitio', paragraphs: [ownerDetails] },
    { title: 'Objeto y uso del sitio', paragraphs: ['Este sitio informa sobre los servicios del estudio, publica guías y permite solicitar un diagnóstico. El acceso es gratuito. Al utilizarlo te comprometes a hacerlo de forma lícita y a no dañar su funcionamiento ni suplantar a otras personas en los formularios.'] },
    { title: 'Contratación de servicios', paragraphs: ['La información publicada es orientativa y no constituye una oferta vinculante. El alcance, el precio, el calendario y las condiciones de cada proyecto se fijan en una propuesta aceptada por ambas partes.'] },
    { title: 'Propiedad intelectual', paragraphs: ['Los textos, el diseño y el código de este sitio pertenecen a su titular o se utilizan con autorización. Las marcas e imágenes de los proyectos mostrados pertenecen a sus respectivos propietarios.'] },
    { title: 'Agentes y sistemas automáticos', paragraphs: ['Los buscadores y asistentes de IA pueden consultar el contenido público y citarlo enlazando la fuente. El uso permitido se declara mediante Content-Signal en el archivo robots.txt.'] },
    { title: 'Enlaces externos y responsabilidad', paragraphs: ['El sitio enlaza a páginas de terceros cuyo contenido no controlamos. Las guías son de carácter general y no sustituyen el análisis de cada caso.'] },
    { title: 'Datos personales y legislación', paragraphs: ['El tratamiento de datos se explica en la política de privacidad y el uso de cookies en la política de cookies. Este aviso se rige por la legislación española.'] },
  ],
}
