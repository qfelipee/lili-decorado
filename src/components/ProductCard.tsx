import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { forwardRef, type PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { Img } from './Img'

type Props = {
  to: string
  name: string
  image: string
  hoverImage?: string
  tag: string
  index: number
  badge?: string
  size?: 'default' | 'wide' | 'tall'
}

/** Card com inclinação 3D, brilho que segue o mouse e zoom na imagem. */
export const ProductCard = forwardRef<HTMLDivElement, Props>(function ProductCard(
  { to, name, image, hoverImage, tag, index, badge, size = 'default' },
  ref,
) {
  const rx = useSpring(0, { stiffness: 200, damping: 20 })
  const ry = useSpring(0, { stiffness: 200, damping: 20 })
  const gx = useMotionValue(50)
  const gy = useMotionValue(50)
  const glare = useMotionTemplate`radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,.35), transparent 55%)`

  const move = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * 10)
    rx.set(-(py - 0.5) * 10)
    gx.set(px * 100)
    gy.set(py * 100)
  }
  const leave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={`pcard pcard--${size}`}
      layout
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: (index % 4) * 0.06 }}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
    >
      <Link to={to} className="pcard__link" onPointerMove={move} onPointerLeave={leave} data-cursor="view" data-cursor-label="Ver">
        <div className="pcard__media">
          <Img src={image} alt={name} />
          {hoverImage && <img src={hoverImage} alt="" className="pcard__alt" loading="lazy" aria-hidden="true" />}
          <motion.div className="pcard__glare" style={{ background: glare }} />
        </div>
        {badge && <span className="pcard__badge">{badge}</span>}
        <div className="pcard__body">
          <span className="pcard__index">{String(index + 1).padStart(2, '0')}</span>
          <div>
            <span className="pcard__tag">{tag}</span>
            <h3 className="pcard__name">{name}</h3>
          </div>
          <span className="pcard__go" aria-hidden="true">
            <ArrowUpRight size={20} />
          </span>
        </div>
      </Link>
    </motion.div>
  )
})
