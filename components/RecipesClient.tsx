'use client'

import { useState, useMemo } from 'react'
import { Recipe, filterRecipes } from '@/lib/recipes'
import SearchBar from '@/components/SearchBar'
import FilterPanel from '@/components/FilterPanel'
import RecipeCard from '@/components/RecipeCard'

interface RecipesClientProps {
  recipes: Recipe[]
  allTags: string[]
  initialSearch?: string
  initialCategory?: string
  initialDairyFree?: boolean
  initialFiveIngredients?: boolean
  initialMaxTime?: number
}

export default function RecipesClient({
  recipes,
  allTags,
  initialSearch = '',
  initialCategory = '',
  initialDairyFree = false,
  initialFiveIngredients = false,
  initialMaxTime = 0,
}: RecipesClientProps) {
  const [search, setSearch] = useState(initialSearch)
  const [filters, setFilters] = useState({
    difficulty: 'all',
    maxTime: initialMaxTime,
    tags: initialCategory ? [initialCategory] : [],
    dairyFree: initialDairyFree,
    fiveIngredients: initialFiveIngredients,
  })
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const filtered = useMemo(
    () => filterRecipes(recipes, { search, ...filters }),
    [recipes, search, filters]
  )

  return (
    <div>
      {/* Search + toggle */}
      <div className="flex gap-3 mb-8">
        <div className="flex-1">
          <SearchBar value={search} onChange={setSearch} />
        </div>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className={`lg:hidden flex items-center gap-2 px-4 py-3 rounded-2xl border text-sm font-medium transition-all duration-150 ${
            sidebarOpen
              ? 'bg-terracotta-400 text-white border-terracotta-400'
              : 'bg-white dark:bg-dark-card border-beige-300 dark:border-dark-border text-brown-500 dark:text-dark-text'
          }`}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
          </svg>
          Filters
        </button>
      </div>

      <div className="flex gap-8">
        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? 'block' : 'hidden'
          } lg:block w-full lg:w-64 xl:w-72 flex-shrink-0`}
        >
          <div className="sticky top-24 p-5 rounded-2xl bg-white dark:bg-dark-card border border-beige-200 dark:border-dark-border shadow-warm-sm">
            <FilterPanel allTags={allTags} filters={filters} onChange={setFilters} />
          </div>
        </aside>

        {/* Results */}
        <div className="flex-1 min-w-0">
          {/* Result count */}
          <p className="text-sm text-warm-gray-400 dark:text-dark-muted mb-6">
            {filtered.length === 0
              ? 'No recipes found'
              : `${filtered.length} recipe${filtered.length === 1 ? '' : 's'} found`}
          </p>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <span className="text-5xl mb-4">🌾</span>
              <h3 className="font-serif text-xl text-brown-600 dark:text-dark-text mb-2">
                Nothing found
              </h3>
              <p className="text-sm text-warm-gray-400 dark:text-dark-muted max-w-xs">
                Try adjusting your filters or searching for something else.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filtered.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
