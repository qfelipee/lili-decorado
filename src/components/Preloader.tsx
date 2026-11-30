import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { LOGO } from '@/data/business'
import { ease, easeInOut } from '@/lib/motion'

const KEY = 'lili-preloaded'

const seen = () => {
  try {
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

const willShow = !seen() && !window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Atraso (s) para as animações de entrada do hero começarem após a abertura. */
export const INTRO_DELAY = willShow ? 2.1 : 0.2

/** Abertura curta com a logo — só na primeira visita da sessão. */
export function Preloader() {
  const [show, setShow] = useState(willShow)

  useEffect(() => {
    if (!show) return
    const t = setTimeout(() => {
      setShow(false)
      try {
        sessionStorage.setItem(KEY, '1')
      } catch {
        /* ignore */
      }
    }, 1900)
    return () => clearTimeout(t)
  }, [show])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="preloader"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 1, ease: easeInOut }}
        >
          <motion.img
            src={LOGO}
            alt=""
            className="preloader__logo"
            initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 1.1, ease }}
          />
          <motion.div className="preloader__bar" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.6, ease }} />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
