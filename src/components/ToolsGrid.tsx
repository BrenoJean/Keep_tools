import type { Tool } from '../data/tools'
import { ToolCard } from './ToolCard'

type ToolsGridProps = {
  tools: Tool[]
  query: string
  activeCategory: string
}

export function ToolsGrid({ tools, query, activeCategory }: ToolsGridProps) {
  if (tools.length === 0) {
    return (
      <div className="tools-empty" role="status">
        <strong>Nenhum acesso localizado.</strong>
        <p>
          Revise os termos pesquisados por "{query}" ou selecione outra categoria
          alem de "{activeCategory}".
        </p>
      </div>
    )
  }

  return (
    <div className="tools-grid">
      {tools.map((tool) => (
        <ToolCard key={tool.id} {...tool} />
      ))}
    </div>
  )
}
