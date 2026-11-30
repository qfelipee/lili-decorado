import { motion, useScroll, useSpring } from 'framer-motion'
import { useRef } from 'react'
import { steps } from '@/data/business'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'

const colors = ['var(--pink)', 'var(--cyan)', 'var(--yellow)', 'var(--lime)']

export function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.6'] })
  const scale = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section className="process section">
      <div className="container">
        <SectionHeading index="04" eyebrow="Como funciona" title="Do print à festa," accent="sem complicação" />
        <div className="process__list" ref={ref}>
          <div className="process__line" aria-hidden="true">
            <motion.span style={{ scaleX: scale }} className="process__line-fill process__line-fill--x" />
            <motion.span style={{ scaleY: scale }} className="process__line-fill process__line-fill--y" />
          </div>
          {steps.map((s, i) => (
            <Reveal key={s.title} className="process__step" delay={i * 0.1}>
              <span className="process__dot" style={{ background: colors[i] }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
