import type { ReactNode } from 'react'

type PortalShellProps = {
  children: ReactNode
  theme: 'light' | 'dark'
  isInternalView: boolean
  onToggleTheme: () => void
}

export function PortalShell({
  children,
  theme,
  isInternalView,
  onToggleTheme,
}: PortalShellProps) {
  return (
    <main className="portal-page">
      <header className="portal-topbar">
        <a className="portal-brand" href="#/">
          <span className="portal-brand__mark" aria-hidden="true">
            K
          </span>
          <span>
            <strong>Keep Gestao Contabil</strong>
            <small>Portal Interno</small>
          </span>
        </a>

        <div className="portal-topbar__actions">
          <a className="portal-topbar__link" href="#/">
            {isInternalView ? 'Voltar ao portal' : 'Visao geral'}
          </a>
          <button
            type="button"
            className="theme-toggle"
            onClick={onToggleTheme}
            aria-label="Alternar tema"
          >
            <span>{theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'}</span>
            <strong>{theme === 'light' ? 'Escuro' : 'Claro'}</strong>
          </button>
        </div>
      </header>

      {children}
    </main>
  )
}
