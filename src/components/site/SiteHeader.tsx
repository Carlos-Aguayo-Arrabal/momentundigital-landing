import Link from 'next/link'

interface Props {
  overlay?: boolean
}

const NAV_LINKS: Array<{ href: string; label: string }> = [
  { href: '/#trabajo', label: 'Trabajo' },
  { href: '/#soluciones', label: 'Servicios' },
  { href: '/#proceso', label: 'Proceso' },
  { href: '/recursos', label: 'Recursos' },
  { href: '/contacto', label: 'Contacto' },
]

export function SiteHeader({ overlay = false }: Props) {
  return (
    <header className={`md-header${overlay ? ' md-header-overlay' : ''}`} id="top">
      <Link className="md-brand" href="/" aria-label="MOMENTUNDIGITAL, inicio"><b>MD</b><span>MOMENTUNDIGITAL</span></Link>
      <nav className="md-nav" aria-label="Navegación principal">
        {NAV_LINKS.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
      </nav>
      <div className="md-header-end">
        <Link className="md-cta" href="/#diagnostico">Hablemos <span aria-hidden="true">↗</span></Link>
        <details className="md-menu">
          <summary aria-label="Abrir menú">Menú</summary>
          <nav aria-label="Navegación móvil">{NAV_LINKS.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}</nav>
        </details>
      </div>
    </header>
  )
}
