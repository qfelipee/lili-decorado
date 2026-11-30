import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { brand, wa } from '@/data/business'
import { WhatsAppIcon } from './Icons'
import { useScrollTo } from './SmoothScroll'

/** Barra de progresso de leitura no topo. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })
  return <motion.div className="progress" style={{ scaleX }} />
}

/** Textura de grão sutil por cima de tudo (efeito editorial). */
export const Grain = () => <div className="grain" aria-hidden="true" />

/** Botão flutuante do WhatsApp + voltar ao topo. */
export function FloatingActions() {
  const { scrollY } = useScroll()
  const [show, setShow] = useState(false)
  const scrollTo = useScrollTo()
  useEffect(() => scrollY.on('change', (v) => setShow(v > 700)), [scrollY])

  return (
    <div className="fab">
      <AnimatePresence>
        {show && (
          <motion.button
            type="button"
            className="fab__top icon-btn"
            aria-label="Voltar ao topo"
            onClick={() => scrollTo(0)}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
      <a className="fab__wa" href={wa(brand.siteMessage)} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp" data-cursor="hover">
        <span className="fab__ping" aria-hidden="true" />
        <WhatsAppIcon width={28} height={28} />
      </a>
    </div>
  )
}

/** Ao trocar de rota: rola ao topo, ou até a #seção pedida. */
export function RouteScroll() {
  const { pathname, hash } = useLocation()
  const scrollTo = useScrollTo()
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => scrollTo(hash), 700)
      return () => clearTimeout(t)
    }
    scrollTo(0, true)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, hash])
  return null
}
