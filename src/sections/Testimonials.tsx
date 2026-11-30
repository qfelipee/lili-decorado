import { Quote, Star } from 'lucide-react'
import { useState } from 'react'
import { testimonials } from '@/data/business'
import { Lightbox } from '@/components/Lightbox'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'

export function Testimonials() {
  const [open, setOpen] = useState<number | null>(null)
  const images = testimonials.map((t) => t.image)

  return (
    <section className="testimonials section" id="depoimentos">
      <div className="container">
        <SectionHeading
          index="05"
          eyebrow="Depoimentos"
          title="Quem viveu,"
          accent="se encantou"
          subtitle="Veja o carinho de quem já escolheu a Lili Decorado 💖"
          align="center"
        />
        <div className="testimonials__grid">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} className={`tcard ${i % 2 ? 'tcard--alt' : ''}`} delay={i * 0.12}>
              <button
                type="button"
                className="tcard__media"
                onClick={() => setOpen(i)}
                data-cursor="view"
                data-cursor-label="Ampliar"
                aria-label={`Ampliar foto do depoimento de ${t.name}`}
              >
                <img src={t.image} alt={`Depoimento de ${t.name}`} loading="lazy" />
              </button>
              <div className="tcard__body">
                <Quote className="tcard__quote" size={40} />
                <div className="tcard__stars" aria-label="5 de 5 estrelas">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} size={16} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <p className="tcard__text">“{t.text}”</p>
                <span className="tcard__name">{t.name}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <Lightbox images={images} index={open} onChange={setOpen} alt="Depoimento" />
    </section>
  )
}
