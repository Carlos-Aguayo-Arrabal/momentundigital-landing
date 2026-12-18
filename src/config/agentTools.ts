export interface AgentTool {
  name: string
  title: string
  description: string
  inputSchema: { type: 'object'; properties: Record<string, { type: 'string'; description: string }>; required?: string[]; additionalProperties: false }
  annotations: { readOnlyHint: true }
}

const READ_ONLY = { readOnlyHint: true } as const

// Definiciones compartidas por el servidor MCP (/mcp) y por WebMCP en el navegador.
export const AGENT_TOOLS: AgentTool[] = [
  { name: 'list_services', title: 'Listar servicios', description: 'Lista los servicios de MOMENTUNDIGITAL con su descripción y URL.', inputSchema: { type: 'object', properties: {}, additionalProperties: false }, annotations: READ_ONLY },
  { name: 'get_page', title: 'Leer una página', description: 'Devuelve en Markdown el contenido de una página del sitio: servicios, guías, portfolio, contacto o información del estudio.', inputSchema: { type: 'object', properties: { path: { type: 'string', description: 'Ruta de la página, por ejemplo /desarrollo-saas o /recursos/como-definir-mvp.' } }, required: ['path'], additionalProperties: false }, annotations: READ_ONLY },
  { name: 'search_guides', title: 'Buscar guías', description: 'Busca guías sobre costes, SaaS, MVP, software a medida y automatización con IA. Sin consulta, devuelve todas.', inputSchema: { type: 'object', properties: { query: { type: 'string', description: 'Palabras clave en español, por ejemplo "precio mvp".' } }, additionalProperties: false }, annotations: READ_ONLY },
  { name: 'get_contact_options', title: 'Opciones de contacto', description: 'Devuelve el correo, el formulario y el enlace para reservar un diagnóstico gratuito de 30 minutos. No envía ningún mensaje.', inputSchema: { type: 'object', properties: {}, additionalProperties: false }, annotations: READ_ONLY },
]
