import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Activa el MCP server en /_next/mcp (Next.js 16+)
  experimental: {
    mcpServer: true,
    // Hostinger bloquea las conexiones locales que usan los procesos hijo de Turbopack
    // al ejecutar PostCSS; con hilos de trabajo la compilación no las necesita.
    turbopackPluginRuntimeStrategy: 'workerThreads',
  },
  // Portfolio estático en public/portfolio/index.html
  async rewrites() {
    return [{ source: '/portfolio', destination: '/portfolio/index.html' }]
  },
}

export default nextConfig
