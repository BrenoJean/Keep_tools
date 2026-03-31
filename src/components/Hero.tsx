type HeroProps = {
  totalTools: number
  totalCategories: number
}

export function Hero({ totalTools, totalCategories }: HeroProps) {
  return (
    <section className="portal-hero" aria-labelledby="portal-title">
      <div className="portal-hero__content">
        <span className="portal-hero__eyebrow">Keep Gestao Contabil</span>
        <h1 id="portal-title">Portal interno de apoio operacional</h1>
        <p className="portal-hero__subtitle">
          Acesse os recursos utilizados pela equipe em um ambiente organizado para
          rotinas contabeis, comunicacao interna e consulta operacional.
        </p>

        <div className="portal-hero__actions">
          <a className="portal-hero__primary" href="#tools-heading">
            Consultar ferramentas
          </a>
          <span className="portal-hero__secondary">
            Acesso centralizado por area, finalidade e prioridade de uso
          </span>
        </div>

        <dl className="portal-hero__highlights">
          <div>
            <dt>Base organizada</dt>
            <dd>{totalTools} acessos consolidados em um unico ponto de consulta.</dd>
          </div>
          <div>
            <dt>Leitura objetiva</dt>
            <dd>{totalCategories} categorias para localizar recursos com rapidez.</dd>
          </div>
          <div>
            <dt>Rotina centralizada</dt>
            <dd>Atalhos e paginas internas reunidos para apoiar a operacao diaria.</dd>
          </div>
        </dl>
      </div>

      <div className="portal-hero__panel" aria-hidden="true">
        <div className="hero-panel__card hero-panel__card--accent">
          <span className="hero-panel__label">Consulta</span>
          <strong>Pesquisa e filtros</strong>
          <p>Localize ferramentas por nome, categoria ou atividade relacionada.</p>
        </div>
        <div className="hero-panel__card">
          <span className="hero-panel__label">Operacao</span>
          <strong>Ambiente padronizado</strong>
          <p>Navegacao consistente para acessos frequentes e modulos internos.</p>
        </div>
      </div>
    </section>
  )
}
