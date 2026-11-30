import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { LOGO, brand, wa } from '@/data/business'
import { ease, easeInOut } from '@/lib/motion'
import { useScrollTo } from './SmoothScroll'
import { ThemeToggle } from './ThemeToggle'
import { WhatsAppIcon } from './Icons'

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'sobre', label: 'Sobre Nós' },
  { id: 'depoimentos', label: 'Depoimentos' },
  { id: 'orcamento', label: 'Orçamento' },
  { id: 'faq', label: 'FAQ' },
]

/** Navega para uma seção da home a partir de qualquer página. */
export function useGoToSection() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const scrollTo = useScrollTo()
  return (id: string) => {
    if (pathname === '/') {
      if (id === 'home') scrollTo(0)
      else scrollTo(id)
    } else navigate(id === 'home' ? '/' : `/#${id}`)
  }
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()
  const go = useGoToSection()
  const { pathname } = useLocation()

  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(v > 40)
    setHidden(v > prev && v > 300 && !open)
  })

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open)
  }, [open])

  const click = (id: string) => {
    setOpen(false)
    go(id)
  }

  const left = navLinks.slice(0, 3)
  const right = navLinks.slice(3)

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? 'nav--scrolled' : ''}`}
        animate={{ y: hidden ? -120 : 0 }}
        transition={{ duration: 0.5, ease }}
      >
        <nav className="nav__inner" aria-label="Principal">
          <ul className="nav__links nav__links--left">
            {left.map((l) => (
              <li key={l.id}>
                <button type="button" className="nav__link" onClick={() => click(l.id)}>
                  {l.label}
                </button>
              </li>
            ))}
          </ul>

          <Link to="/" className="nav__logo" aria-label={`${brand.name} — início`} data-cursor="hover">
            <img src={LOGO} alt={`Logo ${brand.name}`} width={64} height={64} />
          </Link>

          <ul className="nav__links nav__links--right">
            {right.map((l) => (
              <li key={l.id}>
                <button type="button" className="nav__link" onClick={() => click(l.id)}>
                  {l.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="nav__actions">
            <ThemeToggle />
            <button
              type="button"
              className={`burger ${open ? 'burger--open' : ''}`}
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={open}
            >
              <span />
              <span />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="menu"
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.8, ease: easeInOut }}
          >
            <ul className="menu__list">
              {navLinks.map((l, i) => (
                <li key={l.id} className="split-mask">
                  <motion.button
                    type="button"
                    className="menu__link"
                    onClick={() => click(l.id)}
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '110%' }}
                    transition={{ duration: 0.7, ease, delay: 0.25 + i * 0.06 }}
                  >
                    <span className="menu__index">0{i + 1}</span>
                    {l.label}
                  </motion.button>
                </li>
              ))}
            </ul>
            <motion.a
              className="menu__wa"
              href={wa(brand.quoteMessage)}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
            >
              <WhatsAppIcon width={22} /> Falar no WhatsApp
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
