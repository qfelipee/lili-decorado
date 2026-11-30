import { useId } from 'react'

/** Selo com texto girando em círculo ao redor de um conteúdo central. */
export function RotatingBadge({ text, children, className = '' }: { text: string; children?: React.ReactNode; className?: string }) {
  const id = useId().replace(/:/g, '')
  return (
    <div className={`rbadge ${className}`}>
      <svg viewBox="0 0 200 200" className="rbadge__ring" aria-hidden="true">
        <defs>
          <path id={id} d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" />
        </defs>
        <text>
          <textPath href={`#${id}`} startOffset="0">
            {text}
          </textPath>
        </text>
      </svg>
      <div className="rbadge__center">{children}</div>
    </div>
  )
}
