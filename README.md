# Lili Decorado

Site da Lili Decorado — papelaria personalizada, lembrancinhas e kits festa.

**Stack:** React 18 + TypeScript + Vite · React Router · Framer Motion · Lenis (smooth scroll) · lucide-react

## Rodando

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # gera /dist
npm run preview   # serve o build
```

## Onde editar o conteúdo

Todo o conteúdo do negócio fica em `src/data` — não precisa mexer em componente:

| Arquivo | O que tem |
|---|---|
| `src/data/business.ts` | WhatsApp, textos do hero, sobre, depoimentos, pagamento, FAQ, rodapé |
| `src/data/products.ts` | Todos os produtos (cada um vira uma página `/produtos/<slug>`), kits festa e vitrine |

**Novo produto:** adicione um objeto em `products` e coloque as imagens em `public/assets`. A página, o card da coleção e os links são gerados automaticamente.

## Rotas

- `/` — home
- `/produtos/:slug` — página de produto (template único)
- `/kits` — Kits Festa Personalizados
- URLs antigas (`/milk-luxo.html`, `/kits.html`…) redirecionam para as novas.

## Deploy

SPA: `vercel.json` (Vercel) e `public/_redirects` (Netlify) já fazem o fallback para `index.html`.

## Imagens

`node scripts/optimize-images.mjs` gera versões `.webp` das imagens muito pesadas (os originais ficam).
