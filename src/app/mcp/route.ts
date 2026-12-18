import { handleRpc, rpcError } from '@/lib/mcp-server'

// Servidor MCP sin estado (Streamable HTTP). Solo expone contenido público, por eso admite cualquier origen.
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id' }
const MAX_BODY_LENGTH = 20_000

export async function POST(request: Request): Promise<Response> {
  const body = await request.text()
  if (body.length > MAX_BODY_LENGTH) return Response.json(rpcError(null, -32600, 'Request too large'), { status: 413, headers: CORS })
  let message: unknown
  try { message = JSON.parse(body) } catch { return Response.json(rpcError(null, -32700, 'Parse error'), { status: 400, headers: CORS }) }
  const reply = handleRpc(message)
  return reply ? Response.json(reply, { headers: { ...CORS, 'Cache-Control': 'no-store' } }) : new Response(null, { status: 202, headers: CORS })
}

export function GET(): Response {
  return new Response(null, { status: 405, headers: { ...CORS, Allow: 'POST, OPTIONS' } })
}

export function OPTIONS(): Response {
  return new Response(null, { status: 204, headers: CORS })
}
