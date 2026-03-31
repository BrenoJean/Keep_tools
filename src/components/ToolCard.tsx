import type { CSSProperties } from 'react'
import type { Tool } from '../data/tools'

type ToolCardProps = Tool

export function ToolCard({
  name,
  description,
  href,
  shortLabel,
  status,
  accent,
  category,
  kind,
}: ToolCardProps) {
  const accentStyles = {
    '--tool-accent': accent,
    '--tool-accent-soft': `${accent}22`,
  } as CSSProperties

  const isExternal = kind === 'external'
  const metaLabel = isExternal ? 'Abrir em nova aba' : 'Abrir pagina interna'

  return (
    <a
      className="tool-card"
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
      style={accentStyles}
    >
      <div className="tool-card__top">
        <span className="tool-card__icon" aria-hidden="true">
          {shortLabel}
        </span>
        <span className="tool-card__category">{category}</span>
      </div>

      <div className="tool-card__body">
        <div className="tool-card__heading">
          <h3>{name}</h3>
          <span className="tool-card__arrow" aria-hidden="true">
            {isExternal ? '>' : '+'}
          </span>
        </div>
        <p>{description}</p>
      </div>

      <div className="tool-card__footer">
        <span className="tool-card__meta">{status}</span>
        <span className="tool-card__action">{metaLabel}</span>
      </div>
    </a>
  )
}
