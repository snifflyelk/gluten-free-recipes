import Link from 'next/link'

const categories = [
  {
    slug: 'bread',
    label: 'Bread',
    emoji: '🍞',
    description: 'Sourdough, flatbreads & more',
    color: 'bg-brown-100 dark:bg-dark-surface hover:bg-brown-200 dark:hover:bg-dark-card',
    border: 'border-brown-200 dark:border-dark-border',
  },
  {
    slug: 'dessert',
    label: 'Desserts',
    emoji: '🍰',
    description: 'Cakes, cookies & lava cakes',
    color: 'bg-terracotta-50 dark:bg-dark-surface hover:bg-terracotta-100 dark:hover:bg-dark-card',
    border: 'border-terracotta-200 dark:border-dark-border',
  },
  {
    slug: 'dinner',
    label: 'Dinner',
    emoji: '🥘',
    description: 'Hearty weeknight meals',
    color: 'bg-green-50 dark:bg-dark-surface hover:bg-green-100 dark:hover:bg-dark-card',
    border: 'border-green-200 dark:border-dark-border',
  },
  {
    slug: 'breakfast',
    label: 'Breakfast',
    emoji: '🥞',
    description: 'Pancakes & morning favourites',
    color: 'bg-beige-200 dark:bg-dark-surface hover:bg-beige-300 dark:hover:bg-dark-card',
    border: 'border-beige-300 dark:border-dark-border',
  },
  {
    slug: 'lunch',
    label: 'Lunch',
    emoji: '🥗',
    description: 'Light & vibrant salads',
    color: 'bg-green-50 dark:bg-dark-surface hover:bg-green-100 dark:hover:bg-dark-card',
    border: 'border-green-200 dark:border-dark-border',
  },
  {
    slug: 'snack',
    label: 'Snacks',
    emoji: '🍪',
    description: 'Quick bites & energy bites',
    color: 'bg-brown-50 dark:bg-dark-surface hover:bg-brown-100 dark:hover:bg-dark-card',
    border: 'border-brown-100 dark:border-dark-border',
  },
]

export default function CategoryShortcuts() {
  return (
    <section className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl text-brown-700 dark:text-dark-text mb-3">
            Find Your Next Favourite
          </h2>
          <p className="text-warm-gray-500 dark:text-dark-muted">
            Browse by category and discover something new.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map(({ slug, label, emoji, description, color, border }) => (
            <Link
              key={slug}
              href={`/recipes?category=${slug}`}
              className={`group flex flex-col items-center text-center p-5 rounded-2xl border transition-all duration-200 ${color} ${border}`}
            >
              <span className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-200">
                {emoji}
              </span>
              <span className="font-serif text-base text-brown-700 dark:text-dark-text mb-1">
                {label}
              </span>
              <span className="text-xs text-warm-gray-400 dark:text-dark-muted leading-tight">
                {description}
              </span>
            </Link>
          ))}
        </div>

        {/* Special filter shortcuts */}
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          {[
            { label: '⚡ 5 Ingredients or Less', href: '/recipes?fiveIngredients=true' },
            { label: '🥛 Dairy-Free', href: '/recipes?dairyFree=true' },
            { label: '💰 Budget-Friendly', href: '/recipes?tags=budget-friendly' },
            { label: '⏱ Under 30 Minutes', href: '/recipes?maxTime=30' },
          ].map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="px-4 py-2 rounded-full text-sm border border-beige-300 dark:border-dark-border text-brown-500 dark:text-dark-muted bg-white dark:bg-dark-card hover:border-terracotta-300 hover:text-terracotta-500 transition-all duration-150"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
