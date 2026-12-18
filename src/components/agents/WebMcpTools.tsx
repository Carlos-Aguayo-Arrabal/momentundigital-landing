'use client'

import { useEffect } from 'react'
import { AGENT_TOOLS, type AgentTool } from '@/config/agentTools'

interface ModelContext {
  registerTool: (tool: AgentTool & { execute: (input: unknown) => Promise<unknown> }, options: { signal: AbortSignal }) => unknown
}

interface WithModelContext {
  modelContext?: ModelContext
}

async function callTool(name: string, input: unknown): Promise<unknown> {
  const response = await fetch('/mcp', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/call', params: { name, arguments: input ?? {} } }) })
  if (!response.ok) throw new Error(`La herramienta ${name} no está disponible (${response.status}).`)
  const reply: { result?: unknown; error?: { message: string } } = await response.json()
  if (reply.error) throw new Error(reply.error.message)
  return reply.result
}

/** Registra las herramientas del sitio en los navegadores compatibles con WebMCP. */
export function WebMcpTools() {
  useEffect(() => {
    // El estándar es un borrador y el objeto puede colgar de navigator o de document.
    const context = (navigator as WithModelContext).modelContext ?? (document as WithModelContext).modelContext
    if (typeof context?.registerTool !== 'function') return
    const controller = new AbortController()
    const register = async (tool: AgentTool): Promise<void> => {
      try {
        await context.registerTool({ ...tool, execute: (input) => callTool(tool.name, input) }, { signal: controller.signal })
      } catch (error) {
        if (!controller.signal.aborted) console.warn(`WebMCP: no se pudo registrar ${tool.name}`, error)
      }
    }
    AGENT_TOOLS.forEach((tool) => void register(tool))
    return () => controller.abort()
  }, [])
  return null
}
