'use client'

import { useEffect, useRef, useState } from 'react'

export interface RailItem {
  id: string
  label: string
}

interface Props {
  items: RailItem[]
}

const DARK = '#fff'
const LIGHT = '#1b1b19'
const DARK_BAR = '#161614'
const LIGHT_BAR = '#efece5'

function toneAt(y: number): string {
  for (const el of document.elementsFromPoint(window.innerWidth / 2, y)) {
    if (el.closest('.md-header, .md-rail')) continue
    const section = el.closest<HTMLElement>('[data-tone]')
    if (section) return section.dataset.tone === 'dark' ? DARK : LIGHT
  }
  return LIGHT
}

/** Fondo de la cabecera: transparente sobre la portada fija y sólido cuando el contenido pasa por debajo. */
function headerBar(heroId: string, tone: string): string {
  const hero = document.getElementById(heroId)
  if (!hero || hero.getBoundingClientRect().bottom >= window.innerHeight - 1) return 'transparent'
  return tone === DARK ? DARK_BAR : LIGHT_BAR
}

export function SiteRail({ items }: Props) {
  const [active, setActive] = useState(0)
  const fillRef = useRef<HTMLElement>(null)
  const dotRef = useRef<HTMLSpanElement>(null)
  const linkRefs = useRef<Array<HTMLAnchorElement | null>>([])

  useEffect(() => {
    let ticking = false
    const root = document.documentElement
    const update = (): void => {
      ticking = false
      const max = root.scrollHeight - window.innerHeight
      if (fillRef.current) fillRef.current.style.height = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`
      const headerTone = toneAt(36)
      root.style.setProperty('--fx', headerTone)
      root.style.setProperty('--fb', headerBar(items[0].id, headerTone))
      root.style.setProperty('--fs', toneAt(window.innerHeight / 2))
      let on = 0
      items.forEach((item, index) => {
        const section = document.getElementById(item.id)
        if (section && section.getBoundingClientRect().top < window.innerHeight * 0.45) on = index
      })
      setActive(on)
      const link = linkRefs.current[on]
      if (link && dotRef.current) dotRef.current.style.top = `${link.offsetTop + link.offsetHeight / 2 - 4}px`
    }
    const onScroll = (): void => {
      if (!ticking) { ticking = true; requestAnimationFrame(update) }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', update)
    update()
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', update) }
  }, [items])

  return (
    <nav className="md-rail" aria-label="Secciones de la página">
      <b className="md-rail-num" aria-hidden="true"><em>{String(active + 1).padStart(2, '0')}</em> / {String(items.length).padStart(2, '0')}</b>
      <div className="md-rail-track"><i ref={fillRef} /><span ref={dotRef} className="md-rail-dot" /></div>
      <ol>
        {items.map((item, index) => (
          <li key={item.id}>
            <a ref={(el) => { linkRefs.current[index] = el }} href={`#${item.id}`} className={index === active ? 'on' : undefined} aria-current={index === active ? 'true' : undefined}><span>{item.label}</span></a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
