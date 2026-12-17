export interface WorkItem {
  name: string
  kind: string
  description: string
  url: string
  host: string
  image: string
  imageAlt?: string
}

export interface ToolItem {
  name: string
  description: string
  url?: string
  urlLabel?: string
  cover: string
  brand?: string
}

const IMG = '/images/trabajos'
const COVER = '/images/miniportadas'

export const WORK_ITEMS: WorkItem[] = [
  { name: 'Momentun Digital', kind: 'Web del estudio', description: 'La web que estás viendo: qué hago, cómo trabajo y un diagnóstico gratuito de 30 minutos para empezar.', url: 'https://momentundigital.com/', host: 'momentundigital.com', image: `${IMG}/momentun.jpg` },
  {
    name: 'Pablo Quijada',
    kind: 'Landing de preparación física',
    description: 'Web de presentación para un preparador físico de futbolistas, con vídeos y acceso directo a contacto.',
    url: 'https://pabloquijada.com/',
    host: 'pabloquijada.com',
    image: `${IMG}/pablo-quijada.webp`,
    imageAlt: 'Pablo Quijada en el campo, junto al lema Entrena para el fútbol',
  },
  { name: 'Agua Santa', kind: 'Tienda online de moda', description: 'Marca andaluza nacida en 2005 en La Bobadilla (Jaén). Colección por categorías, carrito y cuentas de cliente.', url: 'https://agua-santa.com/', host: 'agua-santa.com', image: `${IMG}/aguasanta.jpg` },
  { name: 'Kreativa3D', kind: 'Tienda online', description: 'Taller de impresión 3D en Almería: regalos con nombre, personalizador 3D en la propia web y pedidos por WhatsApp.', url: 'https://kreativa3d.momentundigital.com/', host: 'kreativa3d.momentundigital.com', image: `${IMG}/kreativa.jpg` },
  { name: 'AOVE Digital', kind: 'Web de marca', description: 'Web y guías para que almazaras y cooperativas vendan su aceite online, con demo interactiva de ficha de producto.', url: 'https://aovedigital.es/', host: 'aovedigital.es', image: `${IMG}/aove.jpg` },
  { name: 'Almazara El Olivar', kind: 'Tienda de ejemplo', description: 'Tienda completa de una almazara ficticia que uso en las demos: catálogo, lotes de Navidad y carrito.', url: 'https://demo-aove.momentundigital.com/', host: 'demo-aove.momentundigital.com', image: `${IMG}/olivar.jpg` },
]

export const APP_ITEMS: ToolItem[] = [
  {
    name: 'FactuOrden',
    description: 'OCR y revisión de facturas.',
    url: '/videos/VideoPromocional_Factuorden.mp4',
    urlLabel: 'Ver vídeo explicativo',
    cover: `${COVER}/factuorden.webp`,
    brand: `${COVER}/marca-factuorden.webp`,
  },
  {
    name: 'Catadora Virtual',
    description: 'Recomendaciones de aceite con IA.',
    url: 'https://aovedigital.es/#ejemplo',
    cover: `${COVER}/catadora-virtual.webp`,
  },
  {
    name: 'Radar Inmobiliario',
    description: 'Avisos de nuevos anuncios por Telegram.',
    cover: `${COVER}/radar-inmobiliario.webp`,
  },
]

export const TOOL_ITEMS: ToolItem[] = [
  {
    name: 'Visor 360° de botella',
    description: 'Explora el producto desde todos los ángulos.',
    url: 'https://aovedigital.es/#ficha-360',
    cover: `${COVER}/visor-botella.webp`,
  },
  {
    name: 'Cashflow por distritos',
    description: 'Rentabilidad bruta de alquiler por zona.',
    cover: `${COVER}/cashflow-distritos.webp`,
  },
  {
    name: 'Analizador de notas simples',
    description: 'Titularidad, cargas y alertas registrales.',
    cover: `${COVER}/notas-simples.webp`,
  },
  {
    name: 'Propuesta para almazaras',
    description: 'Maqueta de tienda para vender aceite.',
    cover: `${COVER}/propuesta-almazaras.webp`,
  },
]
