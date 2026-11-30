import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { useRef, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ease } from '@/lib/motion'
import { SplitText } from './SplitText'

type Props = {
  crumb: string
  title: [string, string]
  image: string
  imageAlt: string
  badge?: string
  children?: ReactNode
}

/** Hero das páginas internas: título gigante + imagem com revelação em cortina. */
export function PageHero({ crumb, title, image, imageAlt, badge, children }: Props) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12])

  return (
    <section className="phero" ref={ref}>
      <div className="phero__blobs" aria-hidden="true">
        <span className="blob blob--pink" />
        <span className="blob blob--cyan" />
      </div>
      <div className="container phero__grid">
        <div className="phero__copy">
          <motion.nav
            className="crumbs"
            aria-label="Você está em"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.2 }}
          >
            <Link to="/" className="crumbs__back" data-cursor="hover">
              <ArrowLeft size={16} /> Voltar para o início
            </Link>
            <span className="crumbs__sep">/</span>
            <span>{crumb}</span>
          </motion.nav>

          {badge && (
            <motion.span
              className="phero__badge"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease, delay: 0.3 }}
            >
              {badge}
            </motion.span>
          )}

          <h1 className="phero__title">
            <SplitText text={title[0]} inView={false} delay={0.3} />
            <br />
            <SplitText text={title[1]} inView={false} delay={0.45} className="accent" />
          </h1>

          <motion.div
            className="phero__body"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.75 }}
          >
            {children}
          </motion.div>
        </div>

        <motion.div
          className="phero__media"
          initial={{ clipPath: 'inset(100% 0% 0% 0% round 40px)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0% round 40px)' }}
          transition={{ duration: 1.4, ease, delay: 0.15 }}
        >
          <motion.img src={image} alt={imageAlt} style={{ y, scale }} />
        </motion.div>
      </div>
    </section>
  )
}
