'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'

const MD_PATHS = (
  <g transform="translate(-300 -305)">
    <path d="M70 470 V140 L215 320 L360 140 V470" />
    <path d="M382 140 H400 C490 140 535 215 535 305 C535 395 490 470 400 470 H382" />
  </g>
)

const clamp = (v: number): number => Math.min(1, Math.max(0, v))

function HeroPoster({ variant }: { variant: 'mono' | 'color' }) {
  const isColor = variant === 'color'
  return (
    <div className={`md-poster md-poster-${variant}`} aria-hidden={isColor ? undefined : true}>
      <div className="md-stage">
      <div className="md-scene">
        <div className="md-lap"><div className="md-scr"><Image src="/images/trabajos/momentun.jpg" alt={isColor ? 'Web de Momentun Digital' : ''} width={1200} height={759} sizes="(max-width: 900px) 80vw, 40vw" priority={isColor} /></div><div className="md-base" /></div>
        <div className="md-phone"><Image src="/images/trabajos/aguasanta-m.jpg" alt={isColor ? 'Tienda de Agua Santa en el móvil' : ''} width={420} height={886} sizes="(max-width: 900px) 27vw, 12vw" priority={isColor} /></div>
      </div>
      <div className="md-hcopy">
        <p className="md-kick">Carlos Aguayo · Momentun Digital</p>
        {isColor ? <h1>Hago webs y herramientas para negocios de verdad.</h1> : <p className="md-h1">Hago webs y herramientas para negocios de verdad.</p>}
        <p>Tiendas online, webs y pequeñas apps para empresas que quieren vender más sin pelearse con la tecnología.</p>
        <div className="md-hactions">
          {isColor ? <a className="md-btn" href="#trabajo">Ver el trabajo ↓</a> : <span className="md-btn">Ver el trabajo ↓</span>}
          {isColor ? <a className="md-link" href="#diagnostico">Diagnóstico gratuito ↗</a> : <span className="md-link">Diagnóstico gratuito ↗</span>}
        </div>
      </div>
      </div>
      <div className="md-strip" aria-hidden="true"><div className="md-giant">Momentun</div></div>
    </div>
  )
}

export function HeroCartel() {
  const sectionRef = useRef<HTMLElement>(null)
  const maskRef = useRef<SVGGElement>(null)
  const lineRef = useRef<SVGGElement>(null)
  const veilRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    let ticking = false
    const update = (): void => {
      ticking = false
      const r = section.getBoundingClientRect()
      const run = r.height - window.innerHeight
      const pr = clamp(-r.top / (run || 1))
      const mp = clamp((pr - 0.02) / 0.26)
      const gp = clamp((pr - 0.2) / 0.4)
      const wp = clamp((pr - 0.45) / 0.4)
      section.style.setProperty('--mp', String(mp))
      section.style.setProperty('--gp', String(gp))
      section.style.setProperty('--wp', String(wp))
      section.dataset.tone = mp < 0.5 || wp > 0.5 ? 'dark' : 'light'
      const tf = `translate(500 500) scale(${0.62 + mp ** 2.2 * 60}) translate(${-60 * clamp(mp * 3)} 0)`
      maskRef.current?.setAttribute('transform', tf)
      lineRef.current?.setAttribute('transform', tf)
      if (lineRef.current) lineRef.current.style.opacity = String(clamp(1 - mp * 12))
      if (maskRef.current) maskRef.current.style.display = mp > 0.003 ? '' : 'none'
      if (veilRef.current) veilRef.current.style.display = mp >= 1 ? 'none' : ''
    }
    const onScroll = (): void => {
      if (!ticking) { ticking = true; requestAnimationFrame(update) }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', update)
    update()
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', update) }
  }, [])

  return (
    <section ref={sectionRef} id="inicio" className="md-cartel" data-tone="dark" aria-label="Presentación">
      <div className="md-cartel-stick">
        <svg ref={veilRef} className="md-veil" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <mask id="md-hole" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000">
              <rect width="1000" height="1000" fill="#fff" />
              <g ref={maskRef} className="md-mg" transform="translate(500 500) scale(0.62)" style={{ display: "none" }}>{MD_PATHS}</g>
            </mask>
          </defs>
          <rect width="1000" height="1000" fill="#161614" mask="url(#md-hole)" />
          <g ref={lineRef} className="md-lg" transform="translate(500 500) scale(0.62)">{MD_PATHS}</g>
        </svg>
        <a className="md-cue" href="#trabajo"><span />Desliza</a>
        <HeroPoster variant="mono" />
        <HeroPoster variant="color" />
      </div>
    </section>
  )
}
