import { ImageResponse } from 'next/og'

export const dynamic = 'force-static'

export function GET(): ImageResponse {
  return new ImageResponse(<div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#1d1d1b', color: '#eeede7', border: '40px solid #d94b32', fontSize: 168, fontWeight: 800, letterSpacing: '-16px' }}>MD</div>, { width: 512, height: 512 })
}
