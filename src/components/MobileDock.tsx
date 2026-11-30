import { Gift, House, LayoutGrid } from 'lucide-react'
import { Link } from 'react-router-dom'
import { brand, wa } from '@/data/business'
import { WhatsAppIcon } from './Icons'
import { useGoToSection } from './Navbar'

/** Barra de navegação inferior estilo app (só no celular). */
export function MobileDock() {
  const go = useGoToSection()
  return (
    <nav className="dock" aria-label="Atalhos">
      <button type="button" className="dock__item" onClick={() => go('home')}>
        <House size={20} />
        <span>Início</span>
      </button>
      <button type="button" className="dock__item" onClick={() => go('servicos')}>
        <LayoutGrid size={20} />
        <span>Coleção</span>
      </button>
      <Link to="/kits" className="dock__item">
        <Gift size={20} />
        <span>Kits</span>
      </Link>
      <a className="dock__item dock__item--wa" href={wa(brand.siteMessage)} target="_blank" rel="noreferrer">
        <WhatsAppIcon width={20} height={20} />
        <span>Orçamento</span>
      </a>
    </nav>
  )
}
