import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { LOGO, about } from '@/data/business'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { Sparkle } from '@/components/Icons'
import { RotatingBadge } from '@/components/RotatingBadge'

function ParallaxImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])
  const clip = useTransform(scrollYProgress, [0, 0.35], ['inset(18% 12% 18% 12% round 32px)', 'inset(0% 0% 0% 0% round 32px)'])
  return (
    <motion.div ref={ref} className={`pimg ${className ?? ''}`} style={{ clipPath: clip }}>
      <motion.img src={src} alt={alt} style={{ y, scale: 1.25 }} loading="lazy" />
    </motion.div>
  )
}

export function About() {
  return (
    <section className="about section" id="sobre">
      <div className="container">
        <SectionHeading index="02" eyebrow="Sobre Nós" title="Paixão por criar," accent="arte em cada detalhe" />

        <div className="about__row">
          <div className="about__media">
            <ParallaxImage src={about.founderImage} alt="Fundadora da Lili Decorado" />
            <RotatingBadge text="feito com cuidado ✦ feito com amor ✦ " className="about__badge">
              <Sparkle width={34} color="var(--pink)" className="spin-slow" />
            </RotatingBadge>
          </div>
          <Reveal className="about__card about__card--who" x={60} y={0}>
            <span className="about__num">i.</span>
            <h3>{about.who.title}</h3>
            {about.who.lines.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </Reveal>
        </div>

        <div className="about__row about__row--zig">
          <Reveal className="about__card about__card--brand" x={-60} y={0}>
            <span className="about__num">ii.</span>
            <h3>{about.brand.title}</h3>
            {about.brand.lines.map((l) => (
              <p key={l}>{l}</p>
            ))}
          </Reveal>
          <div className="about__media about__media--logo">
            <ParallaxImage src={LOGO} alt="Logo Lili Decorado" />
          </div>
        </div>
      </div>
    </section>
  )
}
