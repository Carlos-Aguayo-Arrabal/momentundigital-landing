import type { NextConfig } from 'next'

// Páginas con versión Markdown (ver src/lib/site-markdown.ts)
const MARKDOWN_PAGE = '/:page(contacto|portfolio|sobre-nosotros|aviso-legal|desarrollo-saas|desarrollo-mvp|automatizacion-ia|software-empresarial|recursos)'
const MARKDOWN_GUIDE = '/recursos/:slug([a-z0-9-]+)'
const WANTS_MARKDOWN = [{ type: 'header' as const, key: 'accept', value: '.*text/markdown.*' }]

const HOME_LINKS = [
  '</llms.txt>; rel="describedby"; type="text/plain"',
  '</index.md>; rel="alternate"; type="text/markdown"',
  '</.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"',
  '</sobre-nosotros>; rel="about"',
  '</aviso-legal>; rel="terms-of-service"',
  '</privacidad>; rel="privacy-policy"',
].join(', ')

const nextConfig: NextConfig = {
  // Activa el MCP server en /_next/mcp (Next.js 16+)
  experimental: {
    mcpServer: true,
    // Hostinger bloquea las conexiones locales que usan los procesos hijo de Turbopack
    // al ejecutar PostCSS; con hilos de trabajo la compilación no las necesita.
    turbopackPluginRuntimeStrategy: 'workerThreads',
  },
  async rewrites() {
    return {
      // Deben ir antes que las páginas: misma URL, distinta representación según Accept
      beforeFiles: [
        { source: '/', has: WANTS_MARKDOWN, destination: '/markdown' },
        { source: MARKDOWN_PAGE, has: WANTS_MARKDOWN, destination: '/markdown/:page' },
        { source: MARKDOWN_GUIDE, has: WANTS_MARKDOWN, destination: '/markdown/recursos/:slug' },
      ],
      afterFiles: [
        { source: '/index.md', destination: '/markdown' },
        { source: `${MARKDOWN_PAGE}.md`, destination: '/markdown/:page' },
        { source: `${MARKDOWN_GUIDE}.md`, destination: '/markdown/recursos/:slug' },
        // Portfolio estático en public/portfolio/index.html
        { source: '/portfolio', destination: '/portfolio/index.html' },
      ],
      fallback: [],
    }
  },
  async redirects() {
    return [
      // Rutas en inglés que los agentes suelen probar
      { source: '/about', destination: '/sobre-nosotros', permanent: true },
      { source: '/contact', destination: '/contacto', permanent: true },
      { source: '/terms', destination: '/aviso-legal', permanent: true },
      { source: '/privacy', destination: '/privacidad', permanent: true },
      // Imágenes que antes eran PNG
      { source: '/images/momentun-hero-system.png', destination: '/images/momentun-hero-system.jpg', permanent: true },
      { source: '/images/resource-:name([a-z-]+).png', destination: '/images/resource-:name.jpg', permanent: true },
    ]
  },
  async headers() {
    return [
      { source: '/', headers: [{ key: 'Link', value: HOME_LINKS }, { key: 'Vary', value: 'Accept' }] },
      { source: MARKDOWN_PAGE, headers: [{ key: 'Link', value: '</:page.md>; rel="alternate"; type="text/markdown"' }, { key: 'Vary', value: 'Accept' }] },
      { source: MARKDOWN_GUIDE, headers: [{ key: 'Link', value: '</recursos/:slug.md>; rel="alternate"; type="text/markdown"' }, { key: 'Vary', value: 'Accept' }] },
    ]
  },
}

export default nextConfig
