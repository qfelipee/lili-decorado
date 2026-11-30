import { useState, type ImgHTMLAttributes } from 'react'

/** Imagem com lazy-load e entrada suave (blur → nítido). */
export function Img({ className = '', onLoad, ...rest }: ImgHTMLAttributes<HTMLImageElement>) {
  const [loaded, setLoaded] = useState(false)
  return (
    <img
      loading="lazy"
      decoding="async"
      className={`img ${loaded ? 'img--loaded' : ''} ${className}`}
      onLoad={(e) => {
        setLoaded(true)
        onLoad?.(e)
      }}
      {...rest}
    />
  )
}
