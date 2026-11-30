import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { Magnetic } from './Magnetic'
import { WhatsAppIcon } from './Icons'

type Variant = 'primary' | 'ghost' | 'light' | 'whatsapp'

type Props = {
  children: string
  variant?: Variant
  href?: string
  to?: string
  onClick?: () => void
  icon?: 'arrow' | 'whatsapp' | 'none'
  className?: string
}

/** Botão pílula com preenchimento animado, rolagem do texto e efeito magnético. */
export function Button({ children, variant = 'primary', href, to, onClick, icon = 'arrow', className = '' }: Props) {
  const cls = `btn btn--${variant} ${className}`
  const inner: ReactNode = (
    <>
      <span className="btn__fill" aria-hidden="true" />
      {icon === 'whatsapp' && <WhatsAppIcon className="btn__icon" />}
      <span className="btn__label" data-text={children}>
        <span>{children}</span>
      </span>
      {icon === 'arrow' && (
        <span className="btn__arrow" aria-hidden="true">
          <ArrowUpRight size={18} strokeWidth={2.2} />
        </span>
      )}
    </>
  )

  let el: ReactNode
  if (to)
    el = (
      <Link to={to} className={cls} data-cursor="hover" onClick={onClick}>
        {inner}
      </Link>
    )
  else if (href)
    el = (
      <a href={href} className={cls} target="_blank" rel="noreferrer" data-cursor="hover" onClick={onClick}>
        {inner}
      </a>
    )
  else
    el = (
      <button type="button" className={cls} data-cursor="hover" onClick={onClick}>
        {inner}
      </button>
    )

  return <Magnetic strength={0.22}>{el}</Magnetic>
}
