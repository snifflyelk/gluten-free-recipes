'use client'

interface FilterState {
  difficulty: string
  maxTime: number
  tags: string[]
  dairyFree: boolean
  fiveIngredients: boolean
}

interface FilterPanelProps {
  allTags: string[]
  filters: FilterState
  onChange: (filters: FilterState) => void
}

export default function FilterPanel({ allTags, filters, onChange }: FilterPanelProps) {
  const update = (partial: Partial<FilterState>) =>
    onChange({ ...filters, ...partial })

  const toggleTag = (tag: string) => {
    const next = filters.tags.includes(tag)
      ? filters.tags.filter((t) => t !== tag)
      : [...filters.tags, tag]
    update({ tags: next })
  }

  const hasActiveFilters =
    filters.difficulty !== 'all' ||
    filters.maxTime > 0 ||
    filters.tags.length > 0 ||
    filters.dairyFree ||
    filters.fiveIngredients

  const clearAll = () =>
    onChange({ difficulty: 'all', maxTime: 0, tags: [], dairyFree: false, fiveIngredients: false })

  return (
    <aside className="w-full space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-lg text-brown-700 dark:text-dark-text">Filters</h2>
        {hasActiveFilters && (
          <button
            onClick={clearAll}
            className="text-xs text-terracotta-500 hover:text-terracotta-600 underline underline-offset-2 transition-colors"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Difficulty */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-warm-gray-400 dark:text-dark-muted mb-3">
          Difficulty
        </p>
        <div className="flex flex-wrap gap-2">
          {['all', 'easy', 'medium', 'hard'].map((d) => (
            <button
              key={d}
              onClick={() => update({ difficulty: d })}
              className={`px-3.5 py-1.5 rounded-full text-sm border transition-all duration-150 ${
                filters.difficulty === d
                  ? 'bg-terracotta-400 text-white border-terracotta-400'
                  : 'bg-white dark:bg-dark-card border-beige-300 dark:border-dark-border text-brown-500 dark:text-dark-muted hover:border-terracotta-300'
              }`}
            >
              {d === 'all' ? 'All' : d.charAt(0).toUpperCase() + d.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Max Time */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-warm-gray-400 dark:text-dark-muted mb-3">
          Max Time
        </p>
        <div className="flex flex-wrap gap-2">
          {[
            { label: 'Any', value: 0 },
            { label: '≤ 30 min', value: 30 },
            { label: '≤ 1 hour', value: 60 },
            { label: '≤ 2 hours', value: 120 },
          ].map(({ label, value }) => (
            <button
              key={value}
              onClick={() => update({ maxTime: value })}
              className={`px-3.5 py-1.5 rounded-full text-sm border transition-all duration-150 ${
                filters.maxTime === value
                  ? 'bg-terracotta-400 text-white border-terracotta-400'
                  : 'bg-white dark:bg-dark-card border-beige-300 dark:border-dark-border text-brown-500 dark:text-dark-muted hover:border-terracotta-300'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Toggles */}
      <div className="space-y-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-warm-gray-400 dark:text-dark-muted">
          Dietary
        </p>
        <Toggle
          label="Dairy-Free"
          checked={filters.dairyFree}
          onChange={(v) => update({ dairyFree: v })}
        />
        <Toggle
          label="5 Ingredients or Less"
          checked={filters.fiveIngredients}
          onChange={(v) => update({ fiveIngredients: v })}
        />
      </div>

      {/* Tags */}
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-warm-gray-400 dark:text-dark-muted mb-3">
          Tags
        </p>
        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => toggleTag(tag)}
              className={`px-3 py-1 rounded-full text-xs border transition-all duration-150 ${
                filters.tags.includes(tag)
                  ? 'bg-terracotta-400 text-white border-terracotta-400'
                  : 'bg-white dark:bg-dark-card border-beige-300 dark:border-dark-border text-brown-500 dark:text-dark-muted hover:border-terracotta-300'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>
    </aside>
  )
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <label className="flex items-center justify-between cursor-pointer group">
      <span className="text-sm text-brown-600 dark:text-dark-text group-hover:text-terracotta-500 transition-colors">
        {label}
      </span>
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-terracotta-400 focus-visible:outline-none ${
          checked ? 'bg-terracotta-400' : 'bg-warm-gray-200 dark:bg-dark-border'
        }`}
      >
        <span
          className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform duration-200 ${
            checked ? 'translate-x-[18px]' : 'translate-x-1'
          }`}
        />
      </button>
    </label>
  )
}
