import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'
import { marketing } from '@/data/business'
import { Button } from '@/components/Button'
import { Sparkle } from '@/components/Icons'
import { useScrollTo } from '@/components/SmoothScroll'

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.12, 1])
  return (
    <span className="statement__word">
      <motion.span style={{ opacity }}>{children}</motion.span>{' '}
    </span>
  )
}

/** Texto que vai "acendendo" palavra por palavra conforme a rolagem. */
export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null)
  const scrollTo = useScrollTo()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = marketing.text.split(' ')

  return (
    <section className="statement section">
      <div className="container statement__inner">
        <div className="statement__head">
          <Sparkle width={26} color="var(--orange)" className="spin-slow" />
          <h2>{marketing.title}</h2>
        </div>
        <p className="statement__text" ref={ref}>
          {words.map((w, i) => {
            const start = i / words.length
            return (
              <Word key={i} progress={scrollYProgress} range={[start, start + 1 / words.length]}>
                {w}
              </Word>
            )
          })}
        </p>
        <Button onClick={() => scrollTo('orcamento')}>{marketing.cta}</Button>
      </div>
    </section>
  )
}
