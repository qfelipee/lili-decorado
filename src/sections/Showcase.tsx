import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { partyKits } from '@/data/products'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { SectionHeading } from '@/components/SectionHeading'

const images = partyKits.illustrations

/** Vitrine de ilustrações: rolagem horizontal "presa" no desktop, carrossel com swipe no celular. */
export function Showcase() {
  const desktop = useMediaQuery('(min-width: 861px)')
  return desktop ? <Pinned /> : <Swipe />
}

function Cards() {
  return (
    <>
      {images.map((src, i) => (
        <figure className="show__card" key={src}>
          <img src={src} alt={`Ilustração de kit ${i + 1}`} loading="lazy" />
          <figcaption>{String(i + 1).padStart(2, '0')}</figcaption>
        </figure>
      ))}
      <Link to="/kits" className="show__card show__card--cta" data-cursor="hover">
        <span className="show__cta-eyebrow">{partyKits.cardBadge}</span>
        <span className="show__cta-title">
          Ver {partyKits.title}
        </span>
        <span className="show__cta-go">
          <ArrowUpRight size={28} />
        </span>
      </Link>
    </>
  )
}

function Heading() {
  return <SectionHeading index="03" eyebrow="Inspirações" title="Ilustrações de kits" accent="para inspirar" />
}

function Pinned() {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)

  useLayoutEffect(() => {
    const el = track.current
    if (!el) return
    const measure = () => setDistance(Math.max(0, el.scrollWidth - window.innerWidth))
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section className="show show--pinned" ref={section} style={{ height: `calc(100vh + ${distance}px)` }}>
      <div className="show__sticky">
        <div className="container">
          <Heading />
        </div>
        <motion.div className="show__track" ref={track} style={{ x }}>
          <Cards />
        </motion.div>
        <div className="container">
          <div className="show__bar">
            <motion.span style={{ scaleX: bar }} />
          </div>
        </div>
      </div>
    </section>
  )
}

function Swipe() {
  return (
    <section className="show show--swipe section">
      <div className="container">
        <Heading />
      </div>
      <div className="show__track">
        <Cards />
      </div>
    </section>
  )
}
