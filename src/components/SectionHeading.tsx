import { Reveal } from './Reveal'
import { SplitText } from './SplitText'

type Props = {
  eyebrow: string
  title: string
  /** trecho do título que recebe destaque em itálico colorido */
  accent?: string
  subtitle?: string
  align?: 'left' | 'center'
  index?: string
}

export function SectionHeading({ eyebrow, title, accent, subtitle, align = 'left', index }: Props) {
  return (
    <header className={`sh sh--${align}`}>
      <Reveal className="eyebrow" y={16}>
        {index && <span className="eyebrow__index">{index}</span>}
        <span className="eyebrow__dot" />
        {eyebrow}
      </Reveal>
      <h2 className="sh__title">
        <SplitText text={title} />
        {accent && (
          <>
            {' '}
            <SplitText text={accent} className="accent" delay={0.15} />
          </>
        )}
      </h2>
      {subtitle && (
        <Reveal delay={0.2} y={20}>
          <p className="sh__subtitle">{subtitle}</p>
        </Reveal>
      )}
    </header>
  )
}
