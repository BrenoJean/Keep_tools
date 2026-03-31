type CategoryItem = {
  label: string
  value: string
  count: number
}

type CategoryTabsProps = {
  items: CategoryItem[]
  activeValue: string
  onChange: (value: string) => void
}

export function CategoryTabs({
  items,
  activeValue,
  onChange,
}: CategoryTabsProps) {
  return (
    <div className="category-tabs" role="tablist" aria-label="Categorias de ferramentas">
      {items.map((item) => {
        const isActive = item.value === activeValue

        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`category-tabs__item ${isActive ? 'is-active' : ''}`}
            onClick={() => onChange(item.value)}
          >
            <span>{item.label}</span>
            <strong>{item.count}</strong>
          </button>
        )
      })}
    </div>
  )
}
