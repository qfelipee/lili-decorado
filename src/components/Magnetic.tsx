import { motion, useSpring } from 'framer-motion'
import { useRef, type ReactNode, type PointerEvent } from 'react'

/** Puxa o conteúdo suavemente na direção do ponteiro (só mouse). */
export function Magnetic({ children, strength = 0.35, className }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const cfg = { stiffness: 220, damping: 16, mass: 0.4 }
  const x = useSpring(0, cfg)
  const y = useSpring(0, cfg)

  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse' || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const leave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div ref={ref} className={`magnetic ${className ?? ''}`} style={{ x, y }} onPointerMove={move} onPointerLeave={leave}>
      {children}
    </motion.div>
  )
}
