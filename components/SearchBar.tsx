'use client'

import { useState, useRef, useEffect } from 'react'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export default function SearchBar({
  value,
  onChange,
  placeholder = 'Search recipes…',
}: SearchBarProps) {
  const [focused, setFocused] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  // keyboard shortcut: /
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT') {
        e.preventDefault()
        inputRef.current?.focus()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  return (
    <div
      className={`relative flex items-center transition-all duration-200 ${
        focused ? 'ring-2 ring-terracotta-400 ring-offset-2' : ''
      } rounded-2xl`}
    >
      {/* Search icon */}
      <svg
        className="absolute left-4 w-4 h-4 text-warm-gray-400 dark:text-dark-muted pointer-events-none"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
        />
      </svg>

      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={placeholder}
        aria-label="Search recipes"
        className="w-full pl-11 pr-12 py-3.5 rounded-2xl bg-white dark:bg-dark-card border border-beige-300 dark:border-dark-border text-brown-700 dark:text-dark-text placeholder:text-warm-gray-400 dark:placeholder:text-dark-muted focus:outline-none shadow-warm-sm transition-shadow duration-200"
      />

      {/* Clear button */}
      {value && (
        <button
          onClick={() => {
            onChange('')
            inputRef.current?.focus()
          }}
          aria-label="Clear search"
          className="absolute right-3 p-1.5 rounded-full text-warm-gray-400 hover:text-brown-500 hover:bg-beige-200 dark:hover:bg-dark-surface transition-colors duration-150"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}

      {/* Keyboard hint */}
      {!value && !focused && (
        <span className="absolute right-4 text-xs text-warm-gray-400 dark:text-dark-muted font-mono select-none hidden sm:block">
          /
        </span>
      )}
    </div>
  )
}
