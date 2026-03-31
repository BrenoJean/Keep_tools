type PortalSearchProps = {
  value: string
  onChange: (value: string) => void
  resultCount: number
}

export function PortalSearch({
  value,
  onChange,
  resultCount,
}: PortalSearchProps) {
  return (
    <label className="portal-search">
      <span className="portal-search__label">Localizar ferramenta</span>
      <div className="portal-search__field">
        <span className="portal-search__icon" aria-hidden="true">
          +
        </span>
        <input
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Buscar por nome, categoria ou atividade"
          aria-label="Buscar ferramentas"
        />
      </div>
      <span className="portal-search__meta">{resultCount} resultados encontrados</span>
    </label>
  )
}
