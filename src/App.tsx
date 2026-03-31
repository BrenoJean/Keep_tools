import { useEffect, useState } from 'react'
import './App.css'
import { CategoryTabs } from './components/CategoryTabs'
import { Hero } from './components/Hero'
import { InternalPageShell } from './components/InternalPageShell'
import { PortalSearch } from './components/PortalSearch'
import { PortalShell } from './components/PortalShell'
import { ToolsGrid } from './components/ToolsGrid'
import { findToolByHash, tools } from './data/tools'

type Theme = 'light' | 'dark'

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') {
    return 'light'
  }

  const storedTheme = window.localStorage.getItem('keep-tools-theme')
  if (storedTheme === 'light' || storedTheme === 'dark') {
    return storedTheme
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

function getCurrentHash() {
  if (typeof window === 'undefined' || window.location.hash === '') {
    return '#/'
  }

  return window.location.hash
}

function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('Todas')
  const [currentHash, setCurrentHash] = useState(getCurrentHash)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    window.localStorage.setItem('keep-tools-theme', theme)
  }, [theme])

  useEffect(() => {
    const syncHash = () => {
      setCurrentHash(getCurrentHash())
    }

    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [])

  const internalTools = tools.filter((tool) => tool.kind === 'internal')
  const visibleTools = tools.filter((tool) => {
    const matchesCategory =
      activeCategory === 'Todas' || tool.category === activeCategory

    const searchTarget = [tool.name, tool.description, ...tool.keywords]
      .join(' ')
      .toLowerCase()

    const matchesQuery =
      query.trim() === '' || searchTarget.includes(query.trim().toLowerCase())

    return matchesCategory && matchesQuery
  })

  const categoryItems = [
    {
      label: 'Todas',
      value: 'Todas',
      count: tools.length,
    },
    ...Array.from(new Set(tools.map((tool) => tool.category))).map((category) => ({
      label: category,
      value: category,
      count: tools.filter((tool) => tool.category === category).length,
    })),
  ]

  const selectedTool = findToolByHash(currentHash)
  const isInternalView = selectedTool?.kind === 'internal'

  return (
    <PortalShell
      theme={theme}
      isInternalView={isInternalView}
      onToggleTheme={() =>
        setTheme((currentTheme) => (currentTheme === 'light' ? 'dark' : 'light'))
      }
    >
      {isInternalView && selectedTool ? (
        <InternalPageShell tool={selectedTool} />
      ) : (
        <>
          <Hero totalTools={tools.length} totalCategories={categoryItems.length - 1} />

          <section className="tools-section" aria-labelledby="tools-heading">
            <div className="tools-section__header">
              <div>
                <span className="section-kicker">Acessos do portal</span>
                <h2 id="tools-heading">Ferramentas e modulos internos</h2>
                <p>
                  Consulte os sistemas utilizados pela equipe e encontre com
                  rapidez o recurso necessario para cada rotina.
                </p>
              </div>
              <div className="tools-section__metrics" aria-label="Indicadores do portal">
                <span>{visibleTools.length} acessos exibidos</span>
                <span>{internalTools.length} modulos internos</span>
              </div>
            </div>

            <div className="tools-controls">
              <PortalSearch
                value={query}
                onChange={setQuery}
                resultCount={visibleTools.length}
              />
              <CategoryTabs
                items={categoryItems}
                activeValue={activeCategory}
                onChange={setActiveCategory}
              />
            </div>

            <ToolsGrid tools={visibleTools} query={query} activeCategory={activeCategory} />
          </section>
        </>
      )}
    </PortalShell>
  )
}

export default App
