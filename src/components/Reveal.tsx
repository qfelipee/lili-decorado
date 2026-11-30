import { motion, type HTMLMotionProps } from 'framer-motion'
import { ease } from '@/lib/motion'

type Props = HTMLMotionProps<'div'> & { delay?: number; y?: number; x?: number }

export function Reveal({ delay = 0, y = 40, x = 0, children, ...rest }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 1, ease, delay }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
