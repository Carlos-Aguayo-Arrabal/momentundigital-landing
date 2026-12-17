import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Activa el MCP server en /_next/mcp (Next.js 16+)
  experimental: {
    mcpServer: true,
  },
  // Portfolio estático en public/portfolio/index.html
  async rewrites() {
    return [{ source: '/portfolio', destination: '/portfolio/index.html' }]
  },
}

export default nextConfig
