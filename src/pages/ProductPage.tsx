import { ArrowLeft, ArrowRight, Check } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { wa } from '@/data/business'
import { categories, getProduct, products } from '@/data/products'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { Button } from '@/components/Button'
import { CtaBand } from '@/components/CtaBand'
import { Gallery } from '@/components/Gallery'
import { PageHero } from '@/components/PageHero'
import { Reveal } from '@/components/Reveal'
import { SectionHeading } from '@/components/SectionHeading'
import { Sparkle } from '@/components/Icons'
import { Img } from '@/components/Img'

const accents = ['var(--pink)', 'var(--cyan)', 'var(--yellow)', 'var(--lime)', 'var(--orange)']

export default function ProductPage() {
  const { slug = '' } = useParams()
  const product = getProduct(slug)
  useDocumentTitle(product?.name)
  if (!product) return <Navigate to="/" replace />

  const idx = products.indexOf(product)
  const prev = products[(idx - 1 + products.length) % products.length]
  const next = products[(idx + 1) % products.length]
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 3)
  const more = related.length ? related : products.filter((p) => p.slug !== product.slug).slice(0, 3)
  const category = categories.find((c) => c.id === product.category)!.label

  return (
    <>
      <PageHero crumb={product.name} title={product.title} image={product.cover} imageAlt={product.name} badge={product.badge}>
        {product.description.map((d) => (
          <p key={d}>{d}</p>
        ))}
        <div className="phero__ctas">
          <Button href={wa(product.interestMessage)} variant="whatsapp" icon="whatsapp">
            Fazer orçamento
          </Button>
          <span className="phero__cat">
            <Sparkle width={12} color="var(--pink)" /> {category}
          </span>
        </div>
      </PageHero>

      {product.features.length > 0 && (
        <section className="section features">
          <div className="container">
            <SectionHeading eyebrow="Detalhes" title={product.featuresTitle} subtitle={product.featuresSubtitle} />
            <div className="features__grid">
              {product.features.map((f, i) => (
                <Reveal key={f.title} className="fcard" delay={i * 0.1}>
                  <span className="fcard__n" style={{ color: accents[i] }}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                  <Sparkle className="fcard__spark" width={22} color={accents[i]} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {product.differentials && (
        <section className="section diffs">
          <div className="container">
            <SectionHeading eyebrow="Diferenciais" title={product.differentials.title} subtitle={product.differentials.subtitle} align="center" />
            <div className="diffs__list">
              {product.differentials.items.map((d, i) => (
                <Reveal key={d.title} className="diff" delay={i * 0.1}>
                  <span className="diff__n">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h4>{d.title}</h4>
                    <p>{d.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {product.includes && (
        <section className="section includes">
          <div className="container">
            <SectionHeading eyebrow="Kit completo" title={product.featuresTitle} subtitle={product.includes.subtitle} />
            <div className="includes__grid">
              <Reveal className="includes__card includes__card--items">
                <h3>Itens do Kit</h3>
                <ul>
                  {product.includes.items.map((it) => {
                    const [qty, ...rest] = it.split(' ')
                    return (
                      <li key={it}>
                        <span className="includes__qty">{qty}</span>
                        <span>{rest.join(' ')}</span>
                      </li>
                    )
                  })}
                </ul>
              </Reveal>
              <Reveal className="includes__card includes__card--perso" delay={0.12}>
                <h3>Personalização</h3>
                <ul>
                  {product.includes.personalization.map((it) => (
                    <li key={it}>
                      <span className="includes__check">
                        <Check size={14} strokeWidth={3} />
                      </span>
                      {it}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <SectionHeading eyebrow="Galeria" title="Inspire-se" subtitle={product.gallerySubtitle} />
          <Gallery images={product.gallery} alt={product.name} />
        </div>
      </section>

      <CtaBand title={product.cta.title} text={product.cta.text} button={product.cta.button} href={wa(product.quoteMessage)} />

      <section className="section related">
        <div className="container">
          <SectionHeading eyebrow="Continue explorando" title="Você também" accent="vai amar" />
          <div className="related__grid">
            {more.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <Link to={`/produtos/${p.slug}`} className="rcard" data-cursor="view" data-cursor-label="Ver">
                  <div className="rcard__media">
                    <Img src={p.cover} alt={p.name} />
                  </div>
                  <span className="rcard__name">{p.name}</span>
                </Link>
              </Reveal>
            ))}
          </div>

          <nav className="pager" aria-label="Outros produtos">
            <Link to={`/produtos/${prev.slug}`} className="pager__link" data-cursor="hover">
              <ArrowLeft size={20} />
              <span>
                <small>Anterior</small>
                {prev.name}
              </span>
            </Link>
            <Link to={`/produtos/${next.slug}`} className="pager__link pager__link--next" data-cursor="hover">
              <span>
                <small>Próximo</small>
                {next.name}
              </span>
              <ArrowRight size={20} />
            </Link>
          </nav>
        </div>
      </section>
    </>
  )
}
