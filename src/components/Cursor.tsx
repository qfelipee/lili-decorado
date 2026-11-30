import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useMediaQuery } from '@/hooks/useMediaQuery'

type Mode = 'default' | 'hover' | 'view'

/** Cursor customizado: ponto + anel elástico que reage a links, botões e imagens. */
export function Cursor() {
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)')
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 350, damping: 30, mass: 0.6 })
  const ry = useSpring(y, { stiffness: 350, damping: 30, mass: 0.6 })
  const [mode, setMode] = useState<Mode>('default')
  const [label, setLabel] = useState('')
  const [hidden, setHidden] = useState(true)

  useEffect(() => {
    if (!fine) return
    document.documentElement.classList.add('has-cursor')
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setHidden(false)
      const t = (e.target as HTMLElement).closest<HTMLElement>('[data-cursor], a, button')
      if (!t) {
        setMode('default')
        return
      }
      const kind = t.dataset.cursor
      if (kind === 'view') {
        setMode('view')
        setLabel(t.dataset.cursorLabel ?? 'Ver')
      } else setMode('hover')
    }
    const out = () => setHidden(true)
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', out)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', out)
    }
  }, [fine, x, y])

  if (!fine) return null

  const size = mode === 'view' ? 92 : mode === 'hover' ? 56 : 34
  return (
    <>
      <motion.div className="cursor-dot" style={{ x, y, opacity: hidden || mode === 'view' ? 0 : 1 }} />
      <motion.div
        className={`cursor-ring cursor-ring--${mode}`}
        style={{ x: rx, y: ry, opacity: hidden ? 0 : 1 }}
        animate={{ width: size, height: size }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      >
        {mode === 'view' && (
          <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="cursor-label">
            {label}
          </motion.span>
        )}
      </motion.div>
    </>
  )
}
