import { AGENT_TOOLS } from '@/config/agentTools'
import { SITE_URL } from '@/config/site'
import { MCP_CAPABILITIES, MCP_INSTRUCTIONS, MCP_PROTOCOL_VERSIONS, MCP_SERVER_INFO } from '@/lib/mcp-server'

export const dynamic = 'force-static'

export function GET(): Response {
  const endpoint = `${SITE_URL}/mcp`
  const card = {
    $schema: 'https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json',
    name: MCP_SERVER_INFO.name,
    version: MCP_SERVER_INFO.version,
    protocolVersion: MCP_PROTOCOL_VERSIONS[0],
    serverInfo: MCP_SERVER_INFO,
    description: MCP_INSTRUCTIONS,
    iconUrl: `${SITE_URL}/logo.png`,
    documentationUrl: `${SITE_URL}/llms.txt`,
    url: endpoint,
    transport: { type: 'streamable-http', endpoint },
    capabilities: MCP_CAPABILITIES,
    authentication: { required: false, schemes: [] },
    tools: AGENT_TOOLS,
  }
  return Response.json(card, { headers: { 'Access-Control-Allow-Origin': '*' } })
}
