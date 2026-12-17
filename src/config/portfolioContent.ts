export interface WorkItem {
  name: string
  kind: string
  description: string
  url: string
  host: string
  image: string
}

export interface ToolItem {
  name: string
  description: string
  url?: string
  urlLabel?: string
}

const IMG = '/images/trabajos'

export const WORK_ITEMS: WorkItem[] = [
  { name: 'Momentun Digital', kind: 'Web del estudio', description: 'La web que estás viendo: qué hago, cómo trabajo y un diagnóstico gratuito de 30 minutos para empezar.', url: 'https://momentundigital.com/', host: 'momentundigital.com', image: `${IMG}/momentun.jpg` },
  { name: 'Agua Santa', kind: 'Tienda online de moda', description: 'Marca andaluza nacida en 2005 en La Bobadilla (Jaén). Colección por categorías, carrito y cuentas de cliente.', url: 'https://agua-santa.com/', host: 'agua-santa.com', image: `${IMG}/aguasanta.jpg` },
  { name: 'Kreativa3D', kind: 'Tienda online', description: 'Taller de impresión 3D en Almería: regalos con nombre, personalizador 3D en la propia web y pedidos por WhatsApp.', url: 'https://kreativa3d.momentundigital.com/', host: 'kreativa3d.momentundigital.com', image: `${IMG}/kreativa.jpg` },
  { name: 'AOVE Digital', kind: 'Web de marca', description: 'Web y guías para que almazaras y cooperativas vendan su aceite online, con demo interactiva de ficha de producto.', url: 'https://aovedigital.es/', host: 'aovedigital.es', image: `${IMG}/aove.jpg` },
  { name: 'Almazara El Olivar', kind: 'Tienda de ejemplo', description: 'Tienda completa de una almazara ficticia que uso en las demos: catálogo, lotes de Navidad y carrito.', url: 'https://demo-aove.momentundigital.com/', host: 'demo-aove.momentundigital.com', image: `${IMG}/olivar.jpg` },
]

export const APP_ITEMS: ToolItem[] = [
  {
    name: 'FactuOrden',
    description: 'Sube facturas en PDF o foto, extrae sus datos con OCR y revisa posibles duplicados antes de exportar la documentación para la asesoría.',
    url: '/videos/VideoPromocional_Factuorden.mp4',
    urlLabel: 'Ver vídeo explicativo',
  },
  { name: 'Catadora virtual', description: 'Asistente con IA que recomienda aceites según el uso y el gusto. Hecha con n8n.', url: 'https://aovedigital.es/#ejemplo' },
  { name: 'Radar inmobiliario', description: 'Bots en un servidor que vigilan portales inmobiliarios y avisan por Telegram de cada anuncio nuevo.' },
  { name: 'Oasis de la Vega', description: 'Web inmobiliaria en la que el edificio se construye a medida que haces scroll.' },
]

export const TOOL_ITEMS: ToolItem[] = [
  { name: 'Visor 360° de botella', description: 'Modelo 3D que se gira con el ratón o el teclado, para fichas de aceite.', url: 'https://aovedigital.es/#ficha-360' },
  { name: 'Cashflow por distritos', description: 'Ranking de rentabilidad bruta por alquiler de los distritos de cualquier municipio.' },
  { name: 'Analizador de notas simples', description: 'Lee una nota simple registral y devuelve un informe PDF con titularidad, cargas y alertas.' },
  { name: 'Propuesta para almazaras', description: 'Maqueta «Tu tienda ya está hecha» en HTML y PDF, con un anuncio vertical de 14 segundos.' },
]
