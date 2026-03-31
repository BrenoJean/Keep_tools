import type { Tool } from '../data/tools'

type InternalPageShellProps = {
  tool: Tool
}

const previewBlocks = [
  'Visao do processo',
  'Acessos relacionados',
  'Orientacoes da area',
]

export function InternalPageShell({ tool }: InternalPageShellProps) {
  return (
    <section className="internal-page">
      <div className="internal-page__header">
        <a className="internal-page__back" href="#/">
          {'<-'} Voltar ao portal
        </a>
        <span className="internal-page__category">{tool.category}</span>
      </div>

      <div className="internal-page__hero">
        <div>
          <span className="section-kicker">Ambiente interno</span>
          <h1>{tool.name}</h1>
          <p>{tool.pageSummary ?? tool.description}</p>
        </div>
        <div className="internal-page__status">
          <span>Status do acesso</span>
          <strong>{tool.status}</strong>
        </div>
      </div>

      <div className="internal-page__grid">
        {previewBlocks.map((block) => (
          <article key={block} className="internal-page__card">
            <span className="internal-page__eyebrow">Conteudo institucional</span>
            <h2>{block}</h2>
            <p>
              Esta pagina pode reunir informacoes operacionais, orientacoes e
              referencias necessarias para a execucao da rotina com mais clareza.
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
