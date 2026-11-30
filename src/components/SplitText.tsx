import { motion } from 'framer-motion'
import { ease } from '@/lib/motion'
import { Fragment, type ElementType } from 'react'

type Props = {
  text: string
  as?: ElementType
  className?: string
  delay?: number
  stagger?: number
  /** true: anima ao entrar na viewport; false: anima no mount */
  inView?: boolean
}

/** Revela o texto palavra por palavra, por trás de uma máscara. */
export function SplitText({ text, as: Tag = 'span', className, delay = 0, stagger = 0.06, inView = true }: Props) {
  const words = text.split(' ')
  const trigger = inView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-8% 0px' } }
    : { initial: 'hidden', animate: 'show' }
  return (
    <Tag className={className} aria-label={text}>
      <motion.span
        style={{ display: 'inline' }}
        {...trigger}
        variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      >
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="split-mask" aria-hidden="true">
              <motion.span
                className="split-word"
                variants={{
                  hidden: { y: '110%', rotate: 4 },
                  show: { y: '0%', rotate: 0, transition: { duration: 1.05, ease } },
                }}
              >
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </motion.span>
    </Tag>
  )
}
