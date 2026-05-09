import RecipeCard from '@/components/RecipeCard'
import Button from '@/components/Button'
import { Recipe } from '@/lib/recipes'

interface FeaturedRecipesProps {
  recipes: Recipe[]
}

export default function FeaturedRecipes({ recipes }: FeaturedRecipesProps) {
  return (
    <section className="py-16 sm:py-20 bg-beige-100/60 dark:bg-dark-surface texture-linen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-400 mb-2">
              Editor&apos;s picks
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-brown-700 dark:text-dark-text">
              Featured Recipes
            </h2>
          </div>
          <Button href="/recipes" variant="ghost" size="sm" className="hidden sm:inline-flex">
            View all →
          </Button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {recipes.map((recipe, i) => (
            <RecipeCard key={recipe.id} recipe={recipe} priority={i < 2} />
          ))}
        </div>

        <div className="text-center mt-10 sm:hidden">
          <Button href="/recipes" variant="outline">
            View All Recipes
          </Button>
        </div>
      </div>
    </section>
  )
}
