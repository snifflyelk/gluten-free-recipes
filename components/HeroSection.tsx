import Image from 'next/image'
import Button from '@/components/Button'

export default function HeroSection({ totalRecipes }: { totalRecipes: number }) {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1800&auto=format&fit=crop&q=80"
          alt="Warm home kitchen scene with hands preparing food"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        {/* Warm overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-beige-50/95 via-beige-50/70 to-beige-50/20 dark:from-dark-bg/95 dark:via-dark-bg/70 dark:to-dark-bg/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-beige-50/60 via-transparent to-transparent dark:from-dark-bg/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
        <div className="max-w-2xl">
          {/* Pre-heading */}
          <div className="flex items-center gap-3 mb-6">
            <span className="h-px w-10 bg-terracotta-400" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-500 dark:text-terracotta-400">
              Wholesome &amp; Gluten-Free
            </span>
          </div>

          {/* Main heading */}
          <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-brown-700 dark:text-dark-text leading-[1.1] mb-6 text-balance">
            Food that feels{' '}
            <em className="not-italic text-terracotta-400">like home.</em>
          </h1>

          {/* Subtext */}
          <p className="text-lg sm:text-xl text-brown-500 dark:text-dark-muted leading-relaxed mb-10 max-w-lg">
            Nordic-inspired gluten-free recipes — from slow-fermented sourdoughs to 
            five-ingredient weeknight dinners. Real food, honestly made.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <Button href="/recipes" size="lg" variant="primary">
              Browse Recipes
            </Button>
            <Button href="/about" size="lg" variant="outline">
              Our Story
            </Button>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-8 mt-12 pt-8 border-t border-beige-300/60 dark:border-dark-border">
            {[
              { value: String(totalRecipes), label: 'Recipes' },
              { value: '100%', label: 'Gluten-Free' },
              { value: '5★', label: 'Rated' },
            ].map(({ value, label }) => (
              <div key={label}>
                <p className="font-serif text-2xl text-brown-700 dark:text-dark-text">{value}</p>
                <p className="text-xs text-warm-gray-500 dark:text-dark-muted mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-beige-50 dark:from-dark-bg to-transparent pointer-events-none" />
    </section>
  )
}
