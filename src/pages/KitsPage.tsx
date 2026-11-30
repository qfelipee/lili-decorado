import { motion } from 'framer-motion'
import { brand, payment, wa } from '@/data/business'
import { partyKits } from '@/data/products'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { Button } from '@/components/Button'
import { CtaBand } from '@/components/CtaBand'
import { Gallery } from '@/components/Gallery'
import { PageHero } from '@/components/PageHero'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { Sparkle } from '@/components/Icons'

const accents = ['var(--cyan)', 'var(--orange)', 'var(--pink)']

export default function KitsPage() {
  useDocumentTitle(partyKits.title)
  return (
    <>
      <PageHero crumb={partyKits.title} title={['Kits Festa', 'Personalizados']} image={partyKits.cover} imageAlt={partyKits.title} badge={`🎀 ${partyKits.cardBadge}`}>
        <p>{brand.heroText}</p>
        <p>
          {payment.installments} · {payment.production}
        </p>
        <div className="phero__ctas">
          <Button href={wa(brand.siteMessage)} variant="whatsapp" icon="whatsapp">
            Fazer orçamento
          </Button>
        </div>
      </PageHero>

      <section className="section kits">
        <div className="container">
          <SectionHeading eyebrow="Escolha o seu" title="Três kits," accent="uma festa inesquecível" align="center" />
          <div className="kits__grid">
            {partyKits.kits.map((k, i) => (
              <Reveal key={k.name} delay={i * 0.12} className={`kit ${k.badge ? 'kit--featured' : ''}`}>
                <motion.div className="kit__inner" whileHover={{ y: -10 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }}>
                  {k.badge && <span className="kit__badge">{k.badge}</span>}
                  <div className="kit__head">
                    <Sparkle width={28} color={accents[i]} className="spin-slow" />
                    <span className="kit__n">0{i + 1}</span>
                  </div>
                  <h3 className="kit__name">{k.name}</h3>
                  <ul className="kit__items">
                    {k.items.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                  <Button href={wa(k.message)} variant={k.badge ? 'whatsapp' : 'ghost'} icon="whatsapp" className="kit__btn">
                    {partyKits.button}
                  </Button>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Inspirações" title={partyKits.illustrationsTitle} />
          <Gallery images={partyKits.illustrations} alt="Ilustração de kit" variant="masonry" />
        </div>
      </section>

      <CtaBand title="Faça seu orçamento" text="Clique no botão abaixo e fale diretamente no WhatsApp" button="Chamar no WhatsApp" href={wa(brand.siteMessage)} />
    </>
  )
}
