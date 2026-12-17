'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import type { WorkItem } from '@/config/portfolioContent'

interface Props {
  items: WorkItem[]
}

const SLOW = 2.4
const GAP = 26

export function WorkReel({ items }: Props) {
  const pinRef = useRef<HTMLDivElement>(null)
  const reelRef = useRef<HTMLDivElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  useEffect(() => {
    const pin = pinRef.current
    const reel = reelRef.current
    if (!pin || !reel) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let dist = 0
    const move = (): void => {
      if (still) return
      const run = pin.offsetHeight - window.innerHeight
      const p = run > 0 ? Math.min(1, Math.max(0, -pin.getBoundingClientRect().top / run)) : 0
      reel.style.transform = `translate3d(${-p * dist}px,0,0)`
      setEdges((prev) => (prev.start === p < 0.01 && prev.end === p > 0.99 ? prev : { start: p < 0.01, end: p > 0.99 }))
    }
    const size = (): void => {
      if (still) return
      dist = Math.max(0, reel.scrollWidth - (reel.parentElement?.clientWidth ?? 0))
      pin.style.height = `${window.innerHeight + dist * SLOW}px`
      move()
    }
    const onScroll = (): void => { requestAnimationFrame(move) }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', size)
    window.addEventListener('load', size)
    size()
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', size); window.removeEventListener('load', size) }
  }, [])

  const step = (direction: number): void => {
    const card = reelRef.current?.querySelector('.md-card')
    const width = (card ? card.getBoundingClientRect().width + GAP : 300) * SLOW
    window.scrollTo({ top: window.scrollY + direction * width, behavior: 'smooth' })
  }

  return (
    <div className="md-pin" ref={pinRef}>
      <div className="md-pin-stick">
        <div className="md-wrap">
          <div className="md-whead">
            <div>
              <p className="md-kick">Trabajo reciente</p>
              <h2 id="t-trabajo">Webs en marcha</h2>
              <p>Todas están publicadas. Pulsa en cualquiera para verla funcionando.</p>
            </div>
            <div className="md-arrows">
              <button type="button" onClick={() => step(-1)} disabled={edges.start} aria-label="Proyecto anterior">←</button>
              <button type="button" onClick={() => step(1)} disabled={edges.end} aria-label="Proyecto siguiente">→</button>
            </div>
          </div>
          <div className="md-reel" ref={reelRef}>
            {items.map((item) => (
              <a key={item.host} className="md-card" href={item.url} target="_blank" rel="noopener noreferrer">
                <div className="md-shot"><div className="md-bar"><i /><i /><i /><span>{item.host}</span></div><Image src={item.image} alt={item.imageAlt ?? `Captura de ${item.name}`} width={1200} height={759} sizes="(max-width: 760px) 80vw, 500px" /></div>
                <span className="md-meta">{item.kind}</span>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <span className="md-lnk">Ver {item.host} ↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
