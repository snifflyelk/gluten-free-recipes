import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Container from '@/components/Container'
import { mealPlans } from '@/data/mealPlans'

interface PageProps {
  params: { planId: string; slug: string }
}

function findMeal(planId: string, slug: string) {
  const plan = mealPlans.find((p) => p.id === planId)
  if (!plan) return null
  const meal = plan.meals.find((m) => m.slug === slug)
  if (!meal) return null
  return { plan, meal }
}

export async function generateStaticParams() {
  const params: { planId: string; slug: string }[] = []
  for (const plan of mealPlans) {
    for (const meal of plan.meals) {
      if (meal.slug) {
        params.push({ planId: plan.id, slug: meal.slug })
      }
    }
  }
  return params
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const result = findMeal(params.planId, params.slug)
  if (!result) return {}
  const { meal } = result
  return {
    title: `${meal.title} Recipe`,
    description: meal.description,
  }
}

export default function MealRecipePage({ params }: PageProps) {
  const result = findMeal(params.planId, params.slug)
  if (!result) notFound()

  const { plan, meal } = result

  return (
    <div className="min-h-screen bg-beige-50 dark:bg-dark-bg py-12 sm:py-16">
      <Container>
        {/* Back link */}
        <div className="mb-8">
          <Link
            href="/meal-plans"
            className="inline-flex items-center gap-2 text-sm text-warm-gray-500 dark:text-dark-muted hover:text-brown-700 dark:hover:text-dark-text transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Back to meal plans
          </Link>
        </div>

        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-10">
            <p className="text-xs font-semibold uppercase tracking-widest text-terracotta-400 mb-3">
              {plan.title}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-brown-700 dark:text-dark-text mb-4 leading-tight">
              {meal.title}
            </h1>
            <p className="text-lg text-warm-gray-500 dark:text-dark-muted leading-relaxed">
              {meal.description}
            </p>
          </div>

          {/* Ingredients */}
          {meal.ingredients && meal.ingredients.length > 0 && (
            <div className="mb-10 rounded-3xl bg-white dark:bg-dark-card border border-beige-200 dark:border-dark-border shadow-warm p-6 sm:p-8">
              <h2 className="font-serif text-2xl text-brown-700 dark:text-dark-text mb-6 flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-terracotta-50 dark:bg-dark-surface text-terracotta-400">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </span>
                Ingredients
              </h2>
              <ul className="space-y-3">
                {meal.ingredients.map((ingredient, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-terracotta-300 flex-shrink-0" />
                    <span className="text-brown-600 dark:text-dark-muted">{ingredient}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Steps */}
          {meal.steps && meal.steps.length > 0 && (
            <div className="mb-10 rounded-3xl bg-white dark:bg-dark-card border border-beige-200 dark:border-dark-border shadow-warm p-6 sm:p-8">
              <h2 className="font-serif text-2xl text-brown-700 dark:text-dark-text mb-6 flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-terracotta-50 dark:bg-dark-surface text-terracotta-400">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </span>
                Instructions
              </h2>
              <ol className="space-y-5">
                {meal.steps.map((step, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-terracotta-400 text-white text-xs font-bold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <p className="text-brown-600 dark:text-dark-muted leading-relaxed">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Tips */}
          {meal.tips && meal.tips.length > 0 && (
            <div className="mb-10 rounded-3xl bg-terracotta-50 dark:bg-dark-surface border border-terracotta-100 dark:border-dark-border p-6 sm:p-8">
              <h2 className="font-serif text-xl text-brown-700 dark:text-dark-text mb-4 flex items-center gap-2">
                <span className="text-terracotta-400">💡</span>
                Tips
              </h2>
              <ul className="space-y-2">
                {meal.tips.map((tip, i) => (
                  <li key={i} className="text-brown-600 dark:text-dark-muted leading-relaxed">
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Back to plan */}
          <div className="text-center pt-4">
            <Link
              href="/meal-plans"
              className="inline-flex items-center gap-2 font-semibold text-terracotta-400 hover:text-terracotta-500 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              See all meal plans
            </Link>
          </div>
        </div>
      </Container>
    </div>
  )
}
