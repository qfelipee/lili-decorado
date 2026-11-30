import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { LOGO, brand, footer, wa } from '@/data/business'
import { Button } from './Button'
import { Sparkle } from './Icons'
import { navLinks, useGoToSection } from './Navbar'

export function Footer() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-30%', '0%'])
  const go = useGoToSection()

  return (
    <footer className="footer" ref={ref}>
      <div className="footer__top container">
        <div className="footer__brand">
          <img src={LOGO} alt={`Logo ${brand.name}`} className="footer__logo" loading="lazy" />
          <h3>{brand.name}</h3>
          <p>{brand.footerText}</p>
        </div>

        <div className="footer__col">
          <h4>Navegação</h4>
          <ul>
            {navLinks.map((l) => (
              <li key={l.id}>
                <button type="button" onClick={() => go(l.id)}>
                  {l.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>Especialidades</h4>
          <ul>
            {footer.specialties.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>

        <div className="footer__col">
          <h4>Contato</h4>
          <ul>
            {footer.contact.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <Button href={wa()} variant="light" icon="whatsapp">
            Falar no WhatsApp
          </Button>
        </div>
      </div>

      <div className="footer__giant" aria-hidden="true">
        <motion.span style={{ y }}>
          Lili <Sparkle className="footer__spark" color="var(--yellow)" /> <em>Decorado</em>
        </motion.span>
      </div>

      <div className="footer__bottom container">
        <span>{footer.copyright}</span>
        <span className="footer__dev">
          Desenvolvido por <strong>{footer.dev.name}</strong> — {footer.dev.text}
        </span>
      </div>
    </footer>
  )
}
