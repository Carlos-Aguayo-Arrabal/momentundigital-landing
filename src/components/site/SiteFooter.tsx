import Link from 'next/link'

export function SiteFooter() {
  return (
    <footer className="md-footer" data-tone="dark">
      <div>
        <Link className="md-brand" href="/"><b>MD</b><span>MOMENTUNDIGITAL</span></Link>
        <p>Webs, tiendas online y herramientas a medida para negocios de verdad. AOVE Digital es una marca de Momentun Digital.</p>
      </div>
      <nav aria-label="Pie de página">
        <a href="mailto:contacto@momentundigital.com">contacto@momentundigital.com</a>
        <Link href="/sobre-nosotros">Sobre nosotros</Link>
        <Link href="/contacto">Contacto</Link>
        <Link href="/recursos">Recursos</Link>
        <Link href="/aviso-legal" rel="terms-of-service">Aviso legal y términos</Link>
        <Link href="/privacidad" rel="privacy-policy">Privacidad</Link>
        <Link href="/cookies">Cookies</Link>
        <a href="#top">Volver arriba ↑</a>
      </nav>
      <small>© 2026 MOMENTUNDIGITAL</small>
    </footer>
  )
}
