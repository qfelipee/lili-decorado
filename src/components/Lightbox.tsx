import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useCallback, useEffect } from 'react'
import { useLenis } from './SmoothScroll'

type Props = { images: string[]; index: number | null; onChange: (i: number | null) => void; alt: string }

export function Lightbox({ images, index, onChange, alt }: Props) {
  const lenis = useLenis()
  const open = index !== null
  const go = useCallback(
    (d: number) => index !== null && onChange((index + d + images.length) % images.length),
    [index, images.length, onChange],
  )

  useEffect(() => {
    if (!open) return
    lenis?.stop()
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChange(null)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', key)
    return () => {
      lenis?.start()
      window.removeEventListener('keydown', key)
    }
  }, [open, go, onChange, lenis])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Galeria"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onChange(null)}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={index}
              src={images[index!]}
              alt={`${alt} ${index! + 1}`}
              className="lightbox__img"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -80) go(1)
                else if (info.offset.x > 80) go(-1)
              }}
            />
          </AnimatePresence>
          <button type="button" className="lightbox__close icon-btn" aria-label="Fechar" onClick={() => onChange(null)}>
            <X size={20} />
          </button>
          {images.length > 1 && (
            <>
              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev icon-btn"
                aria-label="Anterior"
                onClick={(e) => {
                  e.stopPropagation()
                  go(-1)
                }}
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                className="lightbox__nav lightbox__nav--next icon-btn"
                aria-label="Próxima"
                onClick={(e) => {
                  e.stopPropagation()
                  go(1)
                }}
              >
                <ChevronRight size={22} />
              </button>
              <div className="lightbox__count">
                {String(index! + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
              </div>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
