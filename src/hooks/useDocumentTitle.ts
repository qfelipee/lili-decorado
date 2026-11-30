import { useEffect } from 'react'

export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | Lili Decorado` : 'Lili Decorado — Papelaria personalizada'
  }, [title])
}
