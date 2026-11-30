import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { useRef, type PointerEvent } from 'react'
import { LOGO, brand, payment, wa } from '@/data/business'
import { getProduct } from '@/data/products'
import { Button } from '@/components/Button'
import { Sparkle } from '@/components/Icons'
import { RotatingBadge } from '@/components/RotatingBadge'
import { SplitText } from '@/components/SplitText'
import { useScrollTo } from '@/components/SmoothScroll'
import { ease } from "@/lib/motion"
import { INTRO_DELAY } from "@/components/Preloader"

const floaters = [
  { slug: 'milk-luxo', cls: 'hf--1', depth: 40 },
  { slug: 'tubetes', cls: 'hf--2', depth: -30 },
  { slug: 'topo-2', cls: 'hf--3', depth: 55 },
  { slug: 'kit-mes3', cls: 'hf--4', depth: -45 },
]

const sparkles = [
  { c: 'var(--yellow)', cls: 'hs--1' },
  { c: 'var(--cyan)', cls: 'hs--2' },
  { c: 'var(--lime)', cls: 'hs--3' },
  { c: 'var(--orange)', cls: 'hs--4' },
  { c: 'var(--pink)', cls: 'hs--5' },
]

const D = INTRO_DELAY

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const scrollTo = useScrollTo()
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 })
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 18 })

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yArt = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', '40%'])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  const move = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return
    mx.set(e.clientX / window.innerWidth - 0.5)
    my.set(e.clientY / window.innerHeight - 0.5)
  }

  return (
    <section className="hero" id="home" ref={ref} onPointerMove={move}>
      <div className="hero__blobs" aria-hidden="true">
        <span className="blob blob--pink" />
        <span className="blob blob--cyan" />
        <span className="blob blob--yellow" />
      </div>

      <div className="hero__grid container">
        <motion.div className="hero__copy" style={{ y: yText, opacity: fade }}>
          <motion.div
            className="eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: D }}
          >
            <span className="eyebrow__dot" />
            Papelaria personalizada
          </motion.div>

          <h1 className="hero__title">
            <SplitText text={brand.heroTitle[0]} inView={false} delay={D + 0.1} />
            <br />
            <SplitText text={brand.heroTitle[1]} inView={false} delay={D + 0.3} className="accent" />
          </h1>

          <motion.div
            className="hero__text"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: D + 0.7 }}
          >
            <p>{brand.heroText}</p>
            <p className="hero__tagline">{brand.tagline}</p>
          </motion.div>

          <motion.div
            className="hero__ctas"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: D + 0.85 }}
          >
            <Button onClick={() => scrollTo('servicos')}>{brand.heroCta}</Button>
            <Button href={wa(brand.quoteMessage)} variant="ghost" icon="whatsapp">
              Fazer orçamento
            </Button>
          </motion.div>

          <motion.ul
            className="hero__facts"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: D + 1.1 }}
          >
            <li>
              <Sparkle width={12} color="var(--pink)" /> {payment.installments}
            </li>
            <li>
              <Sparkle width={12} color="var(--cyan)" /> {payment.production}
            </li>
          </motion.ul>
        </motion.div>

        <motion.div className="hero__art" style={{ y: yArt }}>
          <motion.div
            className="hero__logo-wrap"
            initial={{ scale: 0.5, opacity: 0, rotate: -20 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ duration: 1.4, ease, delay: D - 0.2 }}
          >
            <RotatingBadge text="papelaria personalizada ✦ lembrancinhas ✦ kits festa ✦ ">
              <img src={LOGO} alt="Logo Lili Decorado" className="hero__logo" />
            </RotatingBadge>
          </motion.div>

          {floaters.map((f, i) => {
            const p = getProduct(f.slug)!
            return (
              <Floater key={f.slug} mx={mx} my={my} depth={f.depth} className={`hf ${f.cls}`} delay={D + 0.2 + i * 0.12}>
                <img src={p.cover} alt={p.name} />
                <span className="hf__label">{p.name}</span>
              </Floater>
            )
          })}

          {sparkles.map((s, i) => (
            <Floater key={s.cls} mx={mx} my={my} depth={(i % 2 ? -1 : 1) * (20 + i * 12)} className={`hs ${s.cls}`} delay={D + 0.6 + i * 0.08}>
              <Sparkle color={s.c} className="spin-slow" />
            </Floater>
          ))}
        </motion.div>
      </div>

      <motion.button
        type="button"
        className="hero__scroll"
        onClick={() => scrollTo('sobre')}
        style={{ opacity: fade }}
        aria-label="Rolar para a próxima seção"
      >
        <span>Role</span>
        <ArrowDown size={16} />
      </motion.button>
    </section>
  )
}

type FloaterProps = {
  mx: ReturnType<typeof useSpring>
  my: ReturnType<typeof useSpring>
  depth: number
  className: string
  delay: number
  children: React.ReactNode
}

function Floater({ mx, my, depth, className, delay, children }: FloaterProps) {
  const x = useTransform(mx, (v) => v * depth)
  const y = useTransform(my, (v) => v * depth)
  return (
    <motion.div className={className} style={{ x, y }}>
      <motion.div
        className="hf__inner"
        initial={{ opacity: 0, scale: 0.6, y: 60 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.2, ease, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}
