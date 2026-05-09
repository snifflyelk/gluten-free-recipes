import type { Metadata } from 'next'
import { getAllRecipes, getAllTags } from '@/lib/recipes'
import RecipesClient from '@/components/RecipesClient'
import Container from '@/components/Container'
import Section from '@/components/Section'

export const metadata: Metadata = {
  title: 'All Recipes',
  description:
    'Browse our full collection of gluten-free recipes. Filter by difficulty, time, dietary needs, and more.',
}

interface SearchParams {
  search?: string
  category?: string
  dairyFree?: string
  fiveIngredients?: string
  maxTime?: string
}

export default function RecipesPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const recipes = getAllRecipes()
  const allTags = getAllTags()

  return (
    <>
      {/* Page header */}
      <div className="bg-warm-gradient dark:bg-none dark:bg-dark-surface py-16 sm:py-20 texture-linen">
        <Container size="lg">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-400 mb-3">
              The Kitchen
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-brown-700 dark:text-dark-text mb-4">
              All Recipes
            </h1>
            <p className="text-warm-gray-500 dark:text-dark-muted text-lg leading-relaxed">
              Every recipe here is certified gluten-free and tested with care. 
              Use the filters to find exactly what you need.
            </p>
          </div>
        </Container>
      </div>

      <Section spacing="lg">
        <Container size="lg">
          <RecipesClient
            recipes={recipes}
            allTags={allTags}
            initialSearch={searchParams.search ?? ''}
            initialCategory={searchParams.category ?? ''}
            initialDairyFree={searchParams.dairyFree === 'true'}
            initialFiveIngredients={searchParams.fiveIngredients === 'true'}
            initialMaxTime={searchParams.maxTime ? parseInt(searchParams.maxTime) : 0}
          />
        </Container>
      </Section>
    </>
  )
}
