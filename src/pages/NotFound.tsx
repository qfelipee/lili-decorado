import { Navigate, useLocation } from 'react-router-dom'
import { getProduct } from '@/data/products'
import { useDocumentTitle } from '@/hooks/useDocumentTitle'
import { Button } from '@/components/Button'
import { Sparkle } from '@/components/Icons'

/** 404 — e redireciona as URLs antigas (ex.: /milk-luxo.html) para as novas rotas. */
export default function NotFound() {
  const { pathname } = useLocation()
  useDocumentTitle('Página não encontrada')

  const legacy = pathname.match(/^\/([\w-]+)\.html$/)
  if (legacy) {
    const slug = legacy[1]
    if (slug === 'index') return <Navigate to="/" replace />
    if (slug === 'kits') return <Navigate to="/kits" replace />
    if (getProduct(slug)) return <Navigate to={`/produtos/${slug}`} replace />
  }

  return (
    <section className="notfound">
      <Sparkle width={56} color="var(--yellow)" className="spin-slow" />
      <h1>
        4<em>0</em>4
      </h1>
      <p>Ops! Essa página se perdeu no meio da festa.</p>
      <Button to="/">Voltar para o início</Button>
    </section>
  )
}
