import { AnimatePresence, motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { brand, faq, wa } from '@/data/business'
import { Button } from '@/components/Button'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { ease } from '@/lib/motion'

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="faq section" id="faq">
      <div className="container faq__grid">
        <div className="faq__aside">
          <SectionHeading index="06" eyebrow="FAQ" title="Perguntas" accent="frequentes" subtitle="Tire suas dúvidas mais comuns" />
          <Reveal delay={0.2}>
            <Button href={wa(brand.quoteMessage)} variant="ghost" icon="whatsapp">
              Falar no WhatsApp
            </Button>
          </Reveal>
        </div>

        <div className="faq__list">
          {faq.map((item, i) => {
            const isOpen = open === i
            return (
              <Reveal key={item.q} className={`faq__item ${isOpen ? 'faq__item--open' : ''}`} delay={i * 0.06} y={24}>
                <button
                  type="button"
                  className="faq__q"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  data-cursor="hover"
                >
                  <span className="faq__n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="faq__qt">{item.q}</span>
                  <motion.span className="faq__icon" animate={{ rotate: isOpen ? 135 : 0 }} transition={{ duration: 0.4, ease }}>
                    <Plus size={20} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      className="faq__a"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease }}
                    >
                      <p>{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
