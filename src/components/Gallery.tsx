import { useState } from 'react'
import { Lightbox } from './Lightbox'
import { Reveal } from './Reveal'
import { Img } from './Img'

/** Grade de galeria com lightbox (teclado, swipe e contador). */
export function Gallery({ images, alt, variant = 'trio' }: { images: string[]; alt: string; variant?: 'trio' | 'masonry' }) {
  const [open, setOpen] = useState<number | null>(null)
  return (
    <>
      <div className={`gallery gallery--${variant}`}>
        {images.map((src, i) => (
          <Reveal key={src} delay={(i % 4) * 0.08} className="gallery__item">
            <button type="button" onClick={() => setOpen(i)} data-cursor="view" data-cursor-label="Ampliar" aria-label={`Ampliar ${alt} ${i + 1}`}>
              <Img src={src} alt={`${alt} ${i + 1}`} />
            </button>
          </Reveal>
        ))}
      </div>
      <Lightbox images={images} index={open} onChange={setOpen} alt={alt} />
    </>
  )
}
