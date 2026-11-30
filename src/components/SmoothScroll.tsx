import Lenis from 'lenis'
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'

const LenisContext = createContext<Lenis | null>(null)
export const useLenis = () => useContext(LenisContext)

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null)
  const raf = useRef(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const instance = new Lenis({ lerp: 0.09 })
    setLenis(instance)
    const loop = (t: number) => {
      instance.raf(t)
      raf.current = requestAnimationFrame(loop)
    }
    raf.current = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf.current)
      instance.destroy()
    }
  }, [])

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>
}

/** Rola até um id (ou posição) usando Lenis quando disponível. */
export function useScrollTo() {
  const lenis = useLenis()
  return (target: string | number, immediate = false) => {
    if (typeof target === 'number') {
      if (lenis) lenis.scrollTo(target, { immediate })
      else window.scrollTo({ top: target, behavior: immediate ? 'auto' : 'smooth' })
      return
    }
    const el = document.getElementById(target.replace(/^#/, ''))
    if (!el) return
    if (lenis) lenis.scrollTo(el, { offset: -80, duration: 1.4, immediate })
    else el.scrollIntoView({ behavior: immediate ? 'auto' : 'smooth' })
  }
}
