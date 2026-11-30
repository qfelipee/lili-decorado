import { themes } from '@/data/business'
import { showcase } from '@/data/products'
import { Marquee } from '@/components/Marquee'
import { Sparkle } from '@/components/Icons'

const colors = ['var(--pink)', 'var(--cyan)', 'var(--yellow)', 'var(--lime)', 'var(--orange)']

export function Ticker() {
  return (
    <section className="ticker" aria-label="Temas e criações">
      <Marquee speed={-3} className="ticker__words">
        {themes.map((t, i) => (
          <span className="ticker__item" key={t}>
            {t}
            <Sparkle width={28} color={colors[i % colors.length]} />
          </span>
        ))}
      </Marquee>
      <Marquee speed={2} className="ticker__images">
        {showcase.map((src) => (
          <span className="ticker__thumb" key={src}>
            <img src={src} alt="" loading="lazy" />
          </span>
        ))}
      </Marquee>
    </section>
  )
}
