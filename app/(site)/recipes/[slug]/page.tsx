import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import {
  getRecipeBySlug,
  getAllRecipes,
  getRelatedRecipes,
  formatTime,
  getDifficultyLabel,
} from '@/lib/recipes'
import Container from '@/components/Container'
import Tag from '@/components/Tag'
import RecipeCard from '@/components/RecipeCard'
import IngredientList from '@/components/IngredientList'
import StepsList from '@/components/StepsList'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return getAllRecipes().map((r) => ({ slug: r.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const recipe = getRecipeBySlug(params.slug)
  if (!recipe) return {}
  return {
    title: recipe.title,
    description: recipe.shortDescription,
    openGraph: {
      title: recipe.title,
      description: recipe.shortDescription,
      images: [{ url: recipe.image, width: 900, height: 600, alt: recipe.title }],
      type: 'article',
    },
  }
}

export default function RecipeDetailPage({ params }: Props) {
  const recipe = getRecipeBySlug(params.slug)
  if (!recipe) notFound()

  const related = getRelatedRecipes(recipe.slug, 3)

  return (
    <>
      {/* Hero */}
      <div className="relative h-[50vh] sm:h-[60vh] min-h-[360px] overflow-hidden">
        <Image
          src={recipe.image}
          alt={recipe.title}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        {/* Content overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
          <Container>
            <div className="flex flex-wrap gap-2 mb-4">
              {recipe.tags.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full text-xs bg-white/20 backdrop-blur-sm text-white border border-white/30"
                >
                  {t}
                </span>
              ))}
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl text-white leading-tight text-balance max-w-3xl">
              {recipe.title}
            </h1>
          </Container>
        </div>
      </div>

      {/* Body */}
      <Container className="py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: main content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Meta strip */}
            <div className="flex flex-wrap gap-6 pb-6 border-b border-beige-200 dark:border-dark-border">
              <MetaStat
                label="Time"
                value={formatTime(recipe.time)}
                icon={
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                }
              />
              <MetaStat
                label="Difficulty"
                value={getDifficultyLabel(recipe.difficulty)}
                icon={
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                  </svg>
                }
              />
              <MetaStat
                label="Servings"
                value={`${recipe.servings} servings`}
                icon={
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                  </svg>
                }
              />
              {recipe.dairyFree && (
                <span className="flex items-center gap-1.5 text-sm text-green-700 dark:text-green-400">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Dairy-Free
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-brown-500 dark:text-dark-muted leading-relaxed">
              {recipe.description}
            </p>

            {/* Steps */}
            <StepsList steps={recipe.steps} />

            {/* Tips */}
            <InfoBox
              title="Tips for Success"
              icon="💡"
              items={recipe.tips}
              colorClass="bg-amber-50 dark:bg-dark-surface border-amber-200 dark:border-dark-border"
            />

            {/* Common Mistakes */}
            <InfoBox
              title="Common Mistakes to Avoid"
              icon="⚠️"
              items={recipe.commonMistakes}
              colorClass="bg-terracotta-50 dark:bg-dark-surface border-terracotta-200 dark:border-dark-border"
            />

            {/* Substitutions */}
            <InfoBox
              title="Substitutions"
              icon="🔄"
              items={recipe.substitutions}
              colorClass="bg-green-50 dark:bg-dark-surface border-green-200 dark:border-dark-border"
            />
          </div>

          {/* Right: ingredients sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 rounded-2xl bg-white dark:bg-dark-card border border-beige-200 dark:border-dark-border shadow-warm p-6">
              <IngredientList ingredients={recipe.ingredients} />
            </div>
          </aside>
        </div>

        {/* Related recipes */}
        {related.length > 0 && (
          <div className="mt-20 pt-12 border-t border-beige-200 dark:border-dark-border">
            <h2 className="font-serif text-2xl sm:text-3xl text-brown-700 dark:text-dark-text mb-8">
              You might also like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((r) => (
                <RecipeCard key={r.id} recipe={r} />
              ))}
            </div>
          </div>
        )}
      </Container>
    </>
  )
}

function MetaStat({
  label,
  value,
  icon,
}: {
  label: string
  value: string
  icon: React.ReactNode
}) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className="text-terracotta-400">{icon}</span>
      <span className="text-warm-gray-400 dark:text-dark-muted">{label}:</span>
      <span className="font-medium text-brown-600 dark:text-dark-text">{value}</span>
    </div>
  )
}

function InfoBox({
  title,
  icon,
  items,
  colorClass,
}: {
  title: string
  icon: string
  items: string[]
  colorClass: string
}) {
  return (
    <div className={`rounded-2xl border p-6 ${colorClass}`}>
      <h3 className="font-serif text-xl text-brown-700 dark:text-dark-text mb-4 flex items-center gap-2">
        <span>{icon}</span> {title}
      </h3>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-brown-600 dark:text-dark-muted leading-relaxed">
            <span className="text-terracotta-400 mt-1 flex-shrink-0">→</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}
