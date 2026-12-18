import { AGENT_TOOLS } from '@/config/agentTools'
import { resourceContent } from '@/config/resourceContent'
import { serviceContent } from '@/config/serviceContent'
import { SITE_URL } from '@/config/site'
import { MARKDOWN_PAGES } from '@/lib/site-markdown'

export const MCP_SERVER_INFO = { name: 'momentundigital', title: 'MOMENTUNDIGITAL', version: '1.0.0' }
export const MCP_CAPABILITIES = { tools: { listChanged: false } }
export const MCP_INSTRUCTIONS = 'Herramientas de solo lectura sobre los servicios, las guías y el contacto de MOMENTUNDIGITAL. El contenido está en español.'
export const MCP_PROTOCOL_VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26']

interface ToolResult {
  content: Array<{ type: 'text'; text: string }>
  isError?: boolean
}

type JsonObject = Record<string, unknown>
type RpcId = string | number | null

const isObject = (value: unknown): value is JsonObject => typeof value === 'object' && value !== null && !Array.isArray(value)
const textResult = (text: string): ToolResult => ({ content: [{ type: 'text', text }] })
const errorResult = (text: string): ToolResult => ({ ...textResult(text), isError: true })
const normalize = (text: string): string => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

function listServices(): ToolResult {
  return textResult(JSON.stringify(Object.values(serviceContent).map((item) => ({ name: item.eyebrow, description: item.intro, path: `/${item.slug}`, url: `${SITE_URL}/${item.slug}` }))))
}

function getPage({ path }: JsonObject): ToolResult {
  if (typeof path !== 'string') return errorResult('Falta el parámetro "path".')
  const key = `/${path.trim().replace(/^\/+|\/+$/g, '')}`
  if (!Object.hasOwn(MARKDOWN_PAGES, key)) return errorResult(`No existe "${key.slice(0, 120)}". Rutas disponibles: ${Object.keys(MARKDOWN_PAGES).join(', ')}`)
  return textResult(MARKDOWN_PAGES[key]())
}

function searchGuides({ query }: JsonObject): ToolResult {
  if (query !== undefined && typeof query !== 'string') return errorResult('El parámetro "query" debe ser texto.')
  const words = normalize((query ?? '').slice(0, 200)).split(/\s+/).filter(Boolean)
  const matches = Object.values(resourceContent).filter((guide) => {
    const haystack = normalize(`${guide.title} ${guide.description} ${guide.category} ${guide.slug}`)
    return words.every((word) => haystack.includes(word))
  })
  return textResult(JSON.stringify(matches.map((guide) => ({ title: guide.title, description: guide.description, path: `/recursos/${guide.slug}`, url: `${SITE_URL}/recursos/${guide.slug}` }))))
}

const HANDLERS: Record<string, (args: JsonObject) => ToolResult> = {
  list_services: listServices,
  get_page: getPage,
  search_guides: searchGuides,
  get_contact_options: () => textResult(MARKDOWN_PAGES['/contacto']()),
}

const success = (id: RpcId, result: object): object => ({ jsonrpc: '2.0', id, result })
export const rpcError = (id: RpcId, code: number, message: string): object => ({ jsonrpc: '2.0', id, error: { code, message } })

/** Responde a un mensaje JSON-RPC. Devuelve null para notificaciones y respuestas, que no llevan contestación. */
export function handleRpc(message: unknown): object | null {
  if (!isObject(message) || message.jsonrpc !== '2.0') return rpcError(null, -32600, 'Invalid Request')
  if (message.id === undefined || typeof message.method !== 'string') return null
  const id = message.id as RpcId
  const params = isObject(message.params) ? message.params : {}
  switch (message.method) {
    case 'initialize': {
      const requested = MCP_PROTOCOL_VERSIONS.find((version) => version === params.protocolVersion)
      return success(id, { protocolVersion: requested ?? MCP_PROTOCOL_VERSIONS[0], capabilities: MCP_CAPABILITIES, serverInfo: MCP_SERVER_INFO, instructions: MCP_INSTRUCTIONS })
    }
    case 'ping': return success(id, {})
    case 'tools/list': return success(id, { tools: AGENT_TOOLS })
    case 'tools/call': {
      const name = String(params.name)
      if (!Object.hasOwn(HANDLERS, name)) return rpcError(id, -32602, `Unknown tool: ${name.slice(0, 120)}`)
      return success(id, HANDLERS[name](isObject(params.arguments) ? params.arguments : {}))
    }
    default: return rpcError(id, -32601, 'Method not found')
  }
}
