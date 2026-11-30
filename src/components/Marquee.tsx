import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity, wrap } from 'framer-motion'
import { useRef, type ReactNode } from 'react'

type Props = { children: ReactNode; speed?: number; className?: string }

/** Faixa infinita que acelera e inverte conforme a velocidade da rolagem. */
export function Marquee({ children, speed = 2, className = '' }: Props) {
  const base = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const factor = useTransform(velocity, [0, 1000], [0, 4], { clamp: false })
  const x = useTransform(base, (v) => `${wrap(-25, -50, v)}%`)
  const dir = useRef(speed < 0 ? -1 : 1)

  useAnimationFrame((_, delta) => {
    let move = dir.current * Math.abs(speed) * (delta / 1000)
    const f = factor.get()
    if (f < 0) dir.current = -Math.sign(speed) || -1
    else if (f > 0) dir.current = Math.sign(speed) || 1
    move += dir.current * move * Math.abs(f)
    base.set(base.get() + move)
  })

  return (
    <div className={`marquee ${className}`}>
      <motion.div className="marquee__track" style={{ x }}>
        {[0, 1, 2, 3].map((i) => (
          <div className="marquee__group" key={i} aria-hidden={i > 0}>
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  )
}
