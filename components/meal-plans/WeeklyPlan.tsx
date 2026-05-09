import Link from 'next/link'

interface MealDay {
  day: string
  title: string
  description: string
  slug?: string
}

interface WeeklyPlanProps {
  planId: string
  title: string
  meals: MealDay[]
  ingredientReuseNotes: string[]
  estimatedCost: string
  servings?: number
}

export default function WeeklyPlan({
  planId,
  title,
  meals,
  ingredientReuseNotes,
  estimatedCost,
  servings = 4,
}: WeeklyPlanProps) {
  return (
    <div className="rounded-3xl overflow-hidden bg-white dark:bg-dark-card border border-beige-200 dark:border-dark-border shadow-warm">
      {/* Header */}
      <div className="p-6 sm:p-8 border-b border-beige-200 dark:border-dark-border bg-beige-50 dark:bg-dark-surface">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl text-brown-700 dark:text-dark-text mb-2">
              {title}
            </h2>
            <p className="text-sm text-warm-gray-500 dark:text-dark-muted">
              7-day gluten-free plan with budget-friendly ingredients
            </p>
          </div>
          <div className="flex-shrink-0 text-right">
            <div className="inline-flex items-center gap-2 rounded-full bg-terracotta-50 dark:bg-dark-card px-3 py-1.5 border border-terracotta-200 dark:border-dark-border mb-2">
              <svg className="w-4 h-4 text-terracotta-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5V4H2v16h5m10 0v-6a3 3 0 00-3-3H10a3 3 0 00-3 3v6m10 0H7" />
              </svg>
              <span className="text-xs uppercase tracking-widest font-semibold text-terracotta-600 dark:text-terracotta-400">
                For {servings} people
              </span>
            </div>
            <p className="text-xs text-warm-gray-400 dark:text-dark-muted uppercase tracking-widest font-semibold mb-1">
              Est. Cost
            </p>
            <p className="font-serif text-2xl text-terracotta-400">{estimatedCost}</p>
          </div>
        </div>
      </div>

      {/* Weekly menu */}
      <div className="p-6 sm:p-8">
        <h3 className="font-serif text-lg text-brown-700 dark:text-dark-text mb-6">
          This Week&apos;s Menu
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
          {meals.map(({ day, title: mealTitle, description, slug }) => {
            const cardClass =
              'rounded-xl p-4 bg-beige-50 dark:bg-dark-surface border border-beige-200 dark:border-dark-border hover:bg-beige-100 dark:hover:bg-dark-card transition-colors duration-150 block'
            const inner = (
              <>
                <p className="text-xs font-semibold uppercase tracking-widest text-warm-gray-400 dark:text-dark-muted mb-1.5">
                  {day}
                </p>
                <p className="font-serif text-sm text-brown-700 dark:text-dark-text mb-1.5 leading-snug">
                  {mealTitle}
                </p>
                <p className="text-xs text-warm-gray-500 dark:text-dark-muted leading-relaxed">
                  {description}
                </p>
                {slug && (
                  <p className="text-xs text-terracotta-400 mt-2 font-semibold flex items-center gap-1">
                    View recipe
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </p>
                )}
              </>
            )
            return slug ? (
              <Link key={day} href={`/meal-plans/${planId}/${slug}`} className={cardClass}>
                {inner}
              </Link>
            ) : (
              <div key={day} className={cardClass}>
                {inner}
              </div>
            )
          })}
        </div>
      </div>

      {/* Ingredient reuse notes */}
      <div className="px-6 sm:px-8 py-6 border-t border-beige-200 dark:border-dark-border">
        <h3 className="font-serif text-lg text-brown-700 dark:text-dark-text mb-4">
          Smart Ingredient Reuse
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ingredientReuseNotes.map((note, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="text-terracotta-400 mt-0.5 flex-shrink-0">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span className="text-sm text-brown-600 dark:text-dark-muted">{note}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Footer CTA */}
      <div className="px-6 sm:px-8 py-4 bg-beige-50 dark:bg-dark-surface border-t border-beige-200 dark:border-dark-border">
        <p className="text-xs text-warm-gray-500 dark:text-dark-muted leading-relaxed">
          💡 <strong>Tip:</strong> Print this week&apos;s shopping list and take it with you to the market. Check off items as you shop to stay on budget.
        </p>
      </div>
    </div>
  )
}
