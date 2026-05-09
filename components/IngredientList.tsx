'use client'

import { useState } from 'react'

interface IngredientListProps {
  ingredients: string[]
}

export default function IngredientList({ ingredients }: IngredientListProps) {
  const [checked, setChecked] = useState<Set<number>>(new Set())

  const toggle = (i: number) => {
    setChecked((prev) => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })
  }

  const allChecked = checked.size === ingredients.length
  const checkAll = () =>
    setChecked(allChecked ? new Set() : new Set(ingredients.map((_, i) => i)))

  return (
    <div>
      {/* Header with check all */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-serif text-xl text-brown-700 dark:text-dark-text">
          Ingredients
        </h3>
        <button
          onClick={checkAll}
          className="text-xs text-terracotta-500 hover:text-terracotta-600 underline underline-offset-2 transition-colors"
        >
          {allChecked ? 'Uncheck all' : 'Check all'}
        </button>
      </div>

      {/* Progress */}
      {checked.size > 0 && (
        <div className="mb-4">
          <div className="flex items-center justify-between text-xs text-warm-gray-400 dark:text-dark-muted mb-1.5">
            <span>{checked.size} of {ingredients.length} gathered</span>
            <span>{Math.round((checked.size / ingredients.length) * 100)}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-beige-200 dark:bg-dark-border overflow-hidden">
            <div
              className="h-full rounded-full bg-terracotta-400 transition-all duration-300"
              style={{ width: `${(checked.size / ingredients.length) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* List */}
      <ul className="space-y-0.5">
        {ingredients.map((ingredient, i) => (
          <li
            key={i}
            onClick={() => toggle(i)}
            className={`flex items-start gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-150 ${
              checked.has(i)
                ? 'bg-green-50 dark:bg-dark-surface'
                : 'hover:bg-beige-100 dark:hover:bg-dark-surface'
            }`}
          >
            {/* Checkbox */}
            <div
              className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-150 ${
                checked.has(i)
                  ? 'border-green-500 bg-green-500'
                  : 'border-brown-300 dark:border-dark-border'
              }`}
            >
              {checked.has(i) && (
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              )}
            </div>
            {/* Text */}
            <span
              className={`text-sm leading-relaxed transition-colors duration-150 ${
                checked.has(i)
                  ? 'line-through text-warm-gray-400 dark:text-dark-muted'
                  : 'text-brown-600 dark:text-dark-text'
              }`}
            >
              {ingredient}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
