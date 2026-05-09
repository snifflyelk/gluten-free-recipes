import type { Metadata } from 'next'
import Image from 'next/image'
import Container from '@/components/Container'
import Section from '@/components/Section'
import Button from '@/components/Button'
import WeeklyPlan from '@/components/meal-plans/WeeklyPlan'
import ShoppingList from '@/components/meal-plans/ShoppingList'
import { mealPlans } from '@/data/mealPlans'

export const metadata: Metadata = {
  title: 'Weekly Meal Plans',
  description:
    'Budget-friendly gluten-free weekly meal plans with reusable ingredients to reduce cost and food waste. 10 diverse menus celebrating global cuisines.',
  openGraph: {
    title: 'Weekly Gluten-Free Meal Plans | GF MealMap',
    description:
      'Budget-friendly gluten-free weekly meal plans with reusable ingredients. 10 diverse menus with full shopping lists.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1543508282-5fb1e06f7b39?w=1200&auto=format&fit=crop&q=80',
        width: 1200,
        height: 630,
        alt: 'Weekly Gluten-Free Meal Plans',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Weekly Gluten-Free Meal Plans | GF MealMap',
    description: 'Budget-friendly gluten-free weekly meal plans with reusable ingredients.',
    images: ['https://images.unsplash.com/photo-1543508282-5fb1e06f7b39?w=1200&auto=format&fit=crop&q=80'],
  },
}

export default function MealPlansPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1543508282-5fb1e06f7b39?w=1800&auto=format&fit=crop&q=80"
            alt="Meal planning and cooking"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-beige-50/95 via-beige-50/70 to-beige-50/20 dark:from-dark-bg/95 dark:via-dark-bg/70 dark:to-dark-bg/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-beige-50/60 via-transparent to-transparent dark:from-dark-bg/60" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-12 pb-24">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <span className="h-px w-10 bg-terracotta-400" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-500 dark:text-terracotta-400">
                Smart Planning
              </span>
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl text-brown-700 dark:text-dark-text leading-[1.1] mb-6 text-balance">
              Weekly Gluten-Free <em className="not-italic text-terracotta-400">Meal Plans</em>
            </h1>

            <p className="text-lg sm:text-xl text-brown-500 dark:text-dark-muted leading-relaxed mb-10 max-w-lg">
              Budget-friendly menus using reusable ingredients to reduce cost, time, and food waste. 
              Each week is designed to maximize flavour while minimizing the shopping list.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full bg-terracotta-50 dark:bg-dark-surface border border-terracotta-200 dark:border-dark-border px-4 py-2 mb-8">
              <svg className="w-4 h-4 text-terracotta-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5V4H2v16h5m10 0v-6a3 3 0 00-3-3H10a3 3 0 00-3 3v6m10 0H7" />
              </svg>
              <span className="text-sm font-semibold text-terracotta-600 dark:text-terracotta-400">
                All weekly menus are calculated for 4 people
              </span>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button href="/recipes" size="lg" variant="primary">
                Browse All Recipes
              </Button>
              <Button href="#plans" size="lg" variant="outline">
                View This Week
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-beige-50 dark:from-dark-bg to-transparent pointer-events-none" />
      </div>

      {/* Info boxes */}
      <Section spacing="lg" background="warm" className="texture-linen">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: '💰',
                title: 'Budget-Conscious',
                desc: 'Carefully selected ingredients that work across multiple meals, reducing waste and cost.',
              },
              {
                icon: '♻️',
                title: 'Ingredient Reuse',
                desc: 'Proteins and vegetables appear in 2–3 meals throughout the week, maximizing freshness.',
              },
              {
                icon: '⏱️',
                title: 'Time-Saving',
                desc: 'Batch prep on weekends, reuse components, and simple nightly cooking for busy schedules.',
              },
            ].map(({ icon, title, desc }) => (
              <div
                key={title}
                className="p-6 rounded-2xl bg-white dark:bg-dark-card border border-beige-200 dark:border-dark-border shadow-warm-sm"
              >
                <span className="text-3xl block mb-3">{icon}</span>
                <h3 className="font-serif text-lg text-brown-700 dark:text-dark-text mb-2">
                  {title}
                </h3>
                <p className="text-sm text-warm-gray-500 dark:text-dark-muted leading-relaxed">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Weekly plans & shopping lists */}
      <Section spacing="xl" id="plans">
        <Container>
          <div className="space-y-20">
            {mealPlans.map((plan, index) => (
              <div key={plan.id}>
                {/* Plan divider */}
                {index > 0 && (
                  <div className="mb-20 flex items-center justify-center gap-4">
                    <div className="h-px flex-1 bg-gradient-to-r from-beige-200 to-transparent dark:from-dark-border" />
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-warm-gray-400 dark:text-dark-muted px-4">
                      Week {index + 1}
                    </span>
                    <div className="h-px flex-1 bg-gradient-to-l from-beige-200 to-transparent dark:from-dark-border" />
                  </div>
                )}

                {/* Weekly plan */}
                <div className="mb-8">
                  <WeeklyPlan
                    planId={plan.id}
                    title={plan.title}
                    meals={plan.meals}
                    ingredientReuseNotes={plan.ingredientReuseNotes}
                    estimatedCost={plan.estimatedCost}
                    servings={plan.servings ?? 4}
                  />
                </div>

                {/* Shopping list */}
                <div>
                  <ShoppingList
                    title={`Shopping List – ${plan.title}`}
                    categories={plan.shoppingList}
                  />
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Tips section */}
      <Section spacing="xl" background="warm" className="texture-linen">
        <Container>
          <h2 className="font-serif text-3xl sm:text-4xl text-center text-brown-700 dark:text-dark-text mb-12">
            Make the Most of Your Weekly Plan
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {[
              {
                title: '🛒 Smart Shopping',
                tips: [
                  'Check for sales on proteins before planning',
                  'Buy seasonal vegetables for best prices',
                  'Compare bulk deals on pantry staples',
                  'Visit farmers markets for better produce deals',
                ],
              },
              {
                title: '👨‍🍳 Batch Prep Tips',
                tips: [
                  'Chop vegetables on Sunday for the week',
                  'Cook rice and pasta in bulk',
                  'Prep proteins for quick weeknight cooking',
                  'Store components in glass containers',
                ],
              },
              {
                title: '📋 Meal Prep Strategy',
                tips: [
                  'Make Monday stew on Sunday evening',
                  'Use leftovers creatively (stew → soup)',
                  'Prep salads fresh daily for best texture',
                  'Cook proteins fresh or reheat gently',
                ],
              },
              {
                title: '🌍 Reduce Waste',
                tips: [
                  'Use vegetable scraps for homemade stock',
                  'Save stale bread for breadcrumbs',
                  'Freeze unused herbs in oil',
                  'Compost unusable scraps responsibly',
                ],
              },
            ].map(({ title, tips }) => (
              <div key={title} className="p-8 rounded-2xl bg-white dark:bg-dark-card border border-beige-200 dark:border-dark-border shadow-warm-sm">
                <h3 className="font-serif text-xl text-brown-700 dark:text-dark-text mb-4">
                  {title}
                </h3>
                <ul className="space-y-2.5">
                  {tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-brown-600 dark:text-dark-muted leading-relaxed">
                      <span className="text-terracotta-400 mt-0.5 flex-shrink-0">→</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section spacing="lg">
        <Container size="md">
          <div className="text-center max-w-xl mx-auto">
            <p className="font-serif text-2xl sm:text-3xl text-brown-700 dark:text-dark-text mb-4">
              10 Weeks, Countless Flavours
            </p>
            <p className="text-warm-gray-500 dark:text-dark-muted mb-8">
              Choose your favourite week, print the shopping list, and start cooking tonight. 
              Explore global cuisines, comfort classics, and slow cooker simplicity—all gluten-free and budget-conscious. 
              Each plan links to detailed recipes on our recipes page.
            </p>
            <Button href="/recipes" variant="primary" size="lg">
              See All Recipes
            </Button>
          </div>
        </Container>
      </Section>
    </>
  )
}
