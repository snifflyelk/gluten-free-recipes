'use client'

import { useState, useRef } from 'react'

interface ShoppingItem {
  name: string
  quantity?: string
}

interface ShoppingListProps {
  title: string
  categories: Record<string, ShoppingItem[]>
}

export default function ShoppingList({ title, categories }: ShoppingListProps) {
  const [checked, setChecked] = useState<Set<string>>(new Set())
  const [pdfLoading, setPdfLoading] = useState(false)
  const listRef = useRef<HTMLDivElement>(null)

  const toggle = (itemKey: string) => {
    setChecked((prev) => {
      const next = new Set(prev)
      next.has(itemKey) ? next.delete(itemKey) : next.add(itemKey)
      return next
    })
  }

  const allItems = Object.values(categories).flat()
  const totalChecked = Array.from(checked).filter((key) =>
    allItems.some((item) => `${item.name}-${item.quantity || ''}` === key)
  ).length

  const clearAll = () => setChecked(new Set())
  const checkAll = () => {
    const allKeys = new Set<string>()
    Object.values(categories).forEach((items) => {
      items.forEach((item) => {
        allKeys.add(`${item.name}-${item.quantity || ''}`)
      })
    })
    setChecked(allKeys)
  }

  const handleDownloadPDF = async () => {
    if (!listRef.current) return
    setPdfLoading(true)
    try {
      const html2pdf = (await import('html2pdf.js')).default
      const element = listRef.current
      const opt = {
        margin: 10,
        filename: 'shopping-list.pdf',
        image: { type: 'png' as const, quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, logging: false },
        jsPDF: { orientation: 'portrait' as const, unit: 'mm' as const, format: 'a4' as const },
      }
      await html2pdf().set(opt).from(element).save()
    } catch (error) {
      console.error('Failed to generate PDF:', error)
    } finally {
      setPdfLoading(false)
    }
  }

  return (
    <div className="rounded-3xl overflow-hidden bg-white dark:bg-dark-card border border-beige-200 dark:border-dark-border shadow-warm">
      {/* Header */}
      <div className="p-6 sm:p-8 border-b border-beige-200 dark:border-dark-border bg-beige-50 dark:bg-dark-surface flex items-center justify-between" style={{ pageBreakAfter: 'avoid' }}>
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl text-brown-700 dark:text-dark-text">
            {title}
          </h2>
          <p className="text-sm text-warm-gray-500 dark:text-dark-muted mt-1">
            Check off items as you shop
          </p>
        </div>

        <div className="flex items-center gap-3 flex-shrink-0">
          {/* Download PDF button */}
          <button
            onClick={handleDownloadPDF}
            disabled={pdfLoading}
            aria-label="Print your shopping list"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-terracotta-400 text-white text-sm font-medium hover:bg-terracotta-500 transition-colors duration-150 shadow-warm-sm disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {pdfLoading ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span className="hidden sm:inline">Generating…</span>
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M6.75 19.5a4.5 4.5 0 01-1.41-8.775 5.25 5.25 0 0110.233-2.33A3 3 0 0116.5 19.5H6.75z" />
                </svg>
                <span>Print your shopping list</span>
              </>
            )}
          </button>

          {/* Progress */}
          {totalChecked > 0 && (
            <div className="text-right">
              <p className="text-xs text-warm-gray-400 dark:text-dark-muted uppercase tracking-widest font-semibold mb-1">
                Progress
              </p>
              <p className="font-serif text-2xl text-terracotta-400">
                {totalChecked} / {allItems.length}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Progress bar */}
      {totalChecked > 0 && (
        <div className="px-6 sm:px-8 pt-4 pb-2" style={{ pageBreakInside: 'avoid' }}>
          <div className="h-2 rounded-full bg-beige-200 dark:bg-dark-border overflow-hidden">
            <div
              className="h-full rounded-full bg-green-500 transition-all duration-300"
              style={{ width: `${(totalChecked / allItems.length) * 100}%` }}
            />
          </div>
        </div>
      )}

      {/* Controls */}
      <div className="px-6 sm:px-8 py-3 border-b border-beige-200 dark:border-dark-border flex gap-2" style={{ pageBreakInside: 'avoid' }}>
        <button
          onClick={checkAll}
          className="text-xs text-terracotta-500 hover:text-terracotta-600 underline underline-offset-2 transition-colors font-medium"
        >
          Check all
        </button>
        <span className="text-beige-300 dark:text-dark-border">·</span>
        <button
          onClick={clearAll}
          className="text-xs text-terracotta-500 hover:text-terracotta-600 underline underline-offset-2 transition-colors font-medium"
        >
          Clear all
        </button>
      </div>

      {/* Categories */}
      <div className="p-6 sm:p-8 space-y-8" ref={listRef}>
        {Object.entries(categories).map(([categoryName, items]) => (
          <div key={categoryName} style={{ pageBreakInside: 'avoid' }}>
            <h3 className="font-serif text-sm uppercase tracking-widest text-warm-gray-400 dark:text-dark-muted font-semibold mb-4" style={{ pageBreakAfter: 'avoid', fontSize: '14px' }}>
              {categoryName}
            </h3>

            <ul className="space-y-2" style={{ pageBreakInside: 'avoid' }}>
              {items.map((item, i) => {
                const itemKey = `${item.name}-${item.quantity || ''}`
                const isChecked = checked.has(itemKey)

                return (
                  <li
                    key={i}
                    onClick={() => toggle(itemKey)}
                    className={`flex items-start gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-150 ${
                      isChecked
                        ? 'bg-green-50 dark:bg-dark-surface'
                        : 'hover:bg-beige-100 dark:hover:bg-dark-surface'
                    }`}
                    style={{ pageBreakInside: 'avoid' }}
                  >
                    {/* Checkbox */}
                    <div
                      className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-150 ${
                        isChecked
                          ? 'border-green-500 bg-green-500'
                          : 'border-brown-300 dark:border-dark-border'
                      }`}
                    >
                      {isChecked && (
                        <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                      )}
                    </div>

                    {/* Item text */}
                    <span
                      className={`text-sm leading-relaxed transition-colors duration-150 ${
                        isChecked
                          ? 'line-through text-warm-gray-400 dark:text-dark-muted'
                          : 'text-brown-600 dark:text-dark-text'
                      }`}
                      style={{ fontSize: '15px' }}
                    >
                      {item.name}
                      {item.quantity && (
                        <span className="text-warm-gray-400 dark:text-dark-muted ml-2">
                          ({item.quantity})
                        </span>
                      )}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="px-6 sm:px-8 py-4 bg-beige-50 dark:bg-dark-surface border-t border-beige-200 dark:border-dark-border" style={{ pageBreakBefore: 'avoid' }}>
        <p className="text-xs text-warm-gray-500 dark:text-dark-muted leading-relaxed">
          💰 <strong>Budget tip:</strong> Compare prices per unit, buy local vegetables in season, and check for bulk deals on pantry staples.
        </p>
      </div>
    </div>
  )
}
