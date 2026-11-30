import { useMemo, useState, type FormEvent } from 'react'
import { brand, wa } from '@/data/business'
import { partyKits, products } from '@/data/products'
import { WhatsAppIcon } from './Icons'

const options = [
  ...products.map((p) => p.name),
  ...partyKits.kits.map((k) => k.name),
]

type Fields = { produto: string; tema: string; nome: string; idade: string; data: string; quantidade: string; obs: string }

const empty: Fields = { produto: '', tema: '', nome: '', idade: '', data: '', quantidade: '', obs: '' }

const formatDate = (iso: string) => {
  const [y, m, d] = iso.split('-')
  return y && m && d ? `${d}/${m}/${y}` : iso
}

/** Monta a mensagem de orçamento (tema, nome, idade… como pede o FAQ) e abre o WhatsApp. */
export function QuoteBuilder() {
  const [f, setF] = useState<Fields>(empty)
  const set = (k: keyof Fields) => (e: { target: { value: string } }) => setF((s) => ({ ...s, [k]: e.target.value }))

  const message = useMemo(() => {
    const lines = [
      ['Produto', f.produto],
      ['Tema', f.tema],
      ['Nome', f.nome],
      ['Idade', f.idade],
      ['Data da festa', f.data && formatDate(f.data)],
      ['Quantidade', f.quantidade],
      ['Observações', f.obs],
    ]
      .filter(([, v]) => v && v.trim())
      .map(([k, v]) => `• ${k}: ${v!.trim()}`)
    return [brand.siteMessage, 'Quero um orçamento:', ...lines].join('\n')
  }, [f])

  const submit = (e: FormEvent) => {
    e.preventDefault()
    window.open(wa(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <form className="qb" onSubmit={submit}>
      <h3 className="qb__title">Monte seu orçamento</h3>
      <p className="qb__hint">Preencha o que souber — a mensagem vai prontinha para o WhatsApp.</p>

      <label className="qb__field qb__field--full">
        <span>Produto</span>
        <select value={f.produto} onChange={set('produto')} required>
          <option value="" disabled>
            Escolha um produto
          </option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </label>
      <label className="qb__field qb__field--full">
        <span>Tema</span>
        <input value={f.tema} onChange={set('tema')} placeholder="Ex.: Patrulha Canina, Frozen…" />
      </label>
      <label className="qb__field">
        <span>Nome</span>
        <input value={f.nome} onChange={set('nome')} placeholder="Do aniversariante" />
      </label>
      <label className="qb__field">
        <span>Idade</span>
        <input value={f.idade} onChange={set('idade')} placeholder="Ex.: 2 anos" />
      </label>
      <label className="qb__field">
        <span>Data da festa</span>
        <input type="date" value={f.data} onChange={set('data')} />
      </label>
      <label className="qb__field">
        <span>Quantidade</span>
        <input value={f.quantidade} onChange={set('quantidade')} inputMode="numeric" placeholder="Ex.: 20" />
      </label>
      <label className="qb__field qb__field--full">
        <span>Observações</span>
        <textarea value={f.obs} onChange={set('obs')} rows={2} placeholder="Cores, detalhes da personalização…" />
      </label>

      <button type="submit" className="qb__submit" data-cursor="hover">
        <WhatsAppIcon width={22} /> Enviar pelo WhatsApp
      </button>
    </form>
  )
}
