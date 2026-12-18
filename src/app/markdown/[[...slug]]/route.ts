import { SITE_URL } from '@/config/site'
import { MARKDOWN_PAGES } from '@/lib/site-markdown'

interface Context {
  params: Promise<{ slug?: string[] }>
}

/** Versión Markdown de las páginas. Se llega aquí desde los rewrites de next.config.ts. */
export async function GET(_request: Request, { params }: Context): Promise<Response> {
  const { slug = [] } = await params
  const path = `/${slug.join('/')}`
  const render = Object.hasOwn(MARKDOWN_PAGES, path) ? MARKDOWN_PAGES[path] : undefined
  const headers = { 'Content-Type': 'text/markdown; charset=utf-8', Vary: 'Accept' }
  if (!render) return new Response('# 404\n\nPágina no encontrada.\n', { status: 404, headers })
  return new Response(render(), { headers: { ...headers, 'Cache-Control': 'public, max-age=300', 'Content-Location': path === '/' ? '/index.md' : `${path}.md`, Link: `<${SITE_URL}${path}>; rel="canonical"` } })
}
