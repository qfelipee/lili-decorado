import { motion } from 'framer-motion'
import { CalendarClock, CreditCard } from 'lucide-react'
import { brand, payment, quote, wa } from '@/data/business'
import { Button } from '@/components/Button'
import { QuoteBuilder } from '@/components/QuoteBuilder'
import { Reveal } from '@/components/Reveal'
import { SplitText } from '@/components/SplitText'
import { Sparkle } from '@/components/Icons'

export function QuoteSection() {
  return (
    <section className="quote section" id="orcamento">
      <div className="container">
        <div className="quote__panel">
          <div className="quote__mesh" aria-hidden="true" />
          <div className="quote__main">
            <div className="eyebrow eyebrow--light">
              <span className="eyebrow__index">06</span>
              <span className="eyebrow__dot" />
              Orçamento | Pagamento
            </div>
            <h2 className="quote__title">
              <SplitText text={quote.title} />
            </h2>
            <Reveal delay={0.2}>
              {quote.lines.map((l) => (
                <p key={l} className="quote__line">
                  {l}
                </p>
              ))}
            </Reveal>

            <Reveal className="quote__pay" delay={0.25}>
              <h3>Formas de pagamento</h3>
              <ul className="quote__methods">
                {payment.methods.map((m, i) => (
                  <motion.li
                    key={m.label}
                    whileHover={{ y: -6, rotate: i % 2 ? 2 : -2 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                  >
                    <span className="quote__method-icon">
                      <img src={m.icon} alt="" />
                    </span>
                    {m.label}
                  </motion.li>
                ))}
              </ul>
              <ul className="quote__info">
                <li>
                  <CreditCard size={18} /> {payment.installments}
                </li>
                <li>
                  <CalendarClock size={18} /> {payment.production}
                </li>
              </ul>
            </Reveal>

            <Reveal delay={0.3} className="quote__cta">
              <Button href={wa(brand.quoteMessage)} variant="ghost" icon="whatsapp" className="btn--on-dark">
                Prefiro conversar direto
              </Button>
            </Reveal>
          </div>

          <Reveal className="quote__builder" delay={0.15}>
            <Sparkle className="quote__spark spin-slow" width={48} color="var(--yellow)" />
            <QuoteBuilder />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
