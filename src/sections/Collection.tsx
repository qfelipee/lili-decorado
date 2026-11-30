import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { categories, partyKits, products, type Category } from '@/data/products'
import { ProductCard } from '@/components/ProductCard'
import { SectionHeading } from '@/components/SectionHeading'

type Item = { key: string; to: string; name: string; image: string; hover?: string; category: Category; badge?: string }

const tagOf = (c: Category) => categories.find((x) => x.id === c)!.label

/** Ordem original do site, com o card "Kits Festa" (Mais pedidos) na 9ª posição. */
const items: Item[] = (() => {
  const list: Item[] = products.map((p) => ({
    key: p.slug,
    to: `/produtos/${p.slug}`,
    name: p.name,
    image: p.cover,
    hover: p.gallery[0],
    category: p.category,
  }))
  list.splice(8, 0, {
    key: 'kits',
    to: '/kits',
    name: partyKits.title,
    image: partyKits.cover,
    hover: partyKits.illustrations[1],
    category: 'kits',
    badge: partyKits.cardBadge,
  })
  return list
})()

/** Ritmo do bento grid quando "Todos" está selecionado. */
const sizeFor = (i: number): 'default' | 'wide' | 'tall' => {
  if (i === 0 || i === 8) return 'wide'
  if (i === 3 || i === 11) return 'tall'
  return 'default'
}

export function Collection() {
  const [filter, setFilter] = useState<Category | 'todos'>('todos')
  const visible = useMemo(() => (filter === 'todos' ? items : items.filter((i) => i.category === filter)), [filter])

  return (
    <section className="collection section" id="servicos">
      <div className="container">
        <div className="collection__head">
          <SectionHeading
            index="01"
            eyebrow="Nossos Serviços"
            title="A coleção"
            accent="Lili Decorado"
            subtitle='Clique em "Ver detalhes" para conhecer cada produto'
          />
          <LayoutGroup>
            <div className="chips" role="tablist" aria-label="Filtrar por categoria">
              {categories.map((c) => {
                const active = filter === c.id
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`chip ${active ? 'chip--active' : ''}`}
                    onClick={() => setFilter(c.id)}
                    data-cursor="hover"
                  >
                    {active && <motion.span layoutId="chip-pill" className="chip__pill" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                    <span className="chip__label">{c.label}</span>
                  </button>
                )
              })}
            </div>
          </LayoutGroup>
        </div>

        <motion.div layout className={`bento ${filter === 'todos' ? 'bento--all' : ''}`}>
          <AnimatePresence mode="popLayout">
            {visible.map((it, i) => (
              <ProductCard
                key={it.key}
                to={it.to}
                name={it.name}
                image={it.image}
                hoverImage={it.hover}
                tag={tagOf(it.category)}
                badge={it.badge}
                index={i}
                size={filter === 'todos' ? sizeFor(i) : 'default'}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
