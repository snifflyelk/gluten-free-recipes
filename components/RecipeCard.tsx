import Image from 'next/image'
import Link from 'next/link'
import { Recipe, formatTime, getDifficultyLabel } from '@/lib/recipes'
import Tag from '@/components/Tag'

interface RecipeCardProps {
  recipe: Recipe
  priority?: boolean
}

export default function RecipeCard({ recipe, priority = false }: RecipeCardProps) {
  return (
    <Link href={`/recipes/${recipe.slug}`} className="group block">
      <article className="recipe-card h-full flex flex-col">
        {/* Image */}
        <div className="relative h-52 sm:h-56 overflow-hidden">
          <Image
            src={recipe.image}
            alt={recipe.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            priority={priority}
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          {/* Difficulty badge */}
          <div className="absolute top-3 left-3">
            <span className={`px-2.5 py-1 rounded-full text-xs font-medium backdrop-blur-sm bg-white/80 text-brown-600`}>
              {getDifficultyLabel(recipe.difficulty)}
            </span>
          </div>
          {/* Dairy-free badge */}
          {recipe.dairyFree && (
            <div className="absolute top-3 right-3">
              <span className="px-2.5 py-1 rounded-full text-xs font-medium backdrop-blur-sm bg-green-50/90 text-green-700">
                Dairy-Free
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-5">
          {/* Meta */}
          <div className="flex items-center gap-3 mb-3 text-xs text-warm-gray-400 dark:text-dark-muted">
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {formatTime(recipe.time)}
            </span>
            <span className="text-beige-300">·</span>
            <span>{recipe.servings} servings</span>
          </div>

          {/* Title */}
          <h3 className="font-serif text-lg text-brown-700 dark:text-dark-text mb-2 group-hover:text-terracotta-500 transition-colors duration-200 leading-snug">
            {recipe.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-warm-gray-500 dark:text-dark-muted leading-relaxed flex-1 mb-4">
            {recipe.shortDescription}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {recipe.tags.slice(0, 3).map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </div>
        </div>
      </article>
    </Link>
  )
}
