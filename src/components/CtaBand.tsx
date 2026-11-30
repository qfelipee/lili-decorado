import { Button } from './Button'
import { Sparkle } from './Icons'
import { Marquee } from './Marquee'
import { Reveal } from './Reveal'
import { SplitText } from './SplitText'

/** Faixa final de conversão, com marquee de fundo. */
export function CtaBand({ title, text, button, href }: { title: string; text: string; button: string; href: string }) {
  return (
    <section className="ctaband">
      <Marquee speed={-1.5} className="ctaband__marquee">
        <span className="ctaband__word">
          orçamento <Sparkle width={40} color="var(--yellow)" /> whatsapp <Sparkle width={40} color="var(--cyan)" />
        </span>
      </Marquee>
      <div className="container ctaband__inner">
        <h2>
          <SplitText text={title} />
        </h2>
        <Reveal delay={0.15}>
          <p>{text}</p>
        </Reveal>
        <Reveal delay={0.25}>
          <Button href={href} variant="whatsapp" icon="whatsapp">
            {button}
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
