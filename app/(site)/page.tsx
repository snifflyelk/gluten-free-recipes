import type { Metadata } from 'next'
import HeroSection from '@/components/HeroSection'
import FeaturedRecipes from '@/components/FeaturedRecipes'
import CategoryShortcuts from '@/components/CategoryShortcuts'
import Section from '@/components/Section'
import Container from '@/components/Container'
import Button from '@/components/Button'
import { getAllRecipes, getFeaturedRecipes } from '@/lib/recipes'

export const metadata: Metadata = {
  title: 'GF MealMap — Wholesome Gluten-Free Recipes',
  description:
    'Discover Nordic-inspired gluten-free recipes — from slow-fermented sourdoughs to five-ingredient weeknight dinners. Real food, honestly made.',
  openGraph: {
    title: 'GF MealMap — Wholesome Gluten-Free Recipes',
    description:
      'Discover Nordic-inspired gluten-free recipes — from slow-fermented sourdoughs to five-ingredient weeknight dinners. Real food, honestly made.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=1200&auto=format&fit=crop&q=80',
        width: 1200,
        height: 630,
        alt: 'GF MealMap — Wholesome Gluten-Free Recipes',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GF MealMap — Wholesome Gluten-Free Recipes',
    description: 'Discover Nordic-inspired gluten-free recipes. Real food, honestly made.',
    images: ['https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=1200&auto=format&fit=crop&q=80'],
  },
}

export default function HomePage() {
  const featured = getFeaturedRecipes()
  const totalRecipes = getAllRecipes().length

  return (
    <>
      <HeroSection totalRecipes={totalRecipes} />
      <CategoryShortcuts />
      <FeaturedRecipes recipes={featured} />
      <WhyGlutenFree totalRecipes={totalRecipes} />
    </>
  )
}

function WhyGlutenFree({ totalRecipes }: { totalRecipes: number }) {
  const pillars = [
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
        </svg>
      ),
      title: 'Beyond Just Removal',
      body: 'Gluten-free cooking isn\'t about subtracting — it\'s about discovering incredible ingredients like buckwheat, teff, and almond flour that bring their own unique character.',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
        </svg>
      ),
      title: 'Made with Heart',
      body: 'Every recipe here has been tested in a real kitchen by someone who understands the joy and the frustration of gluten-free cooking. No lab, no shortcuts.',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: 'Certified Gluten-Free',
      body: 'We flag every ingredient that might be cross-contaminated and recommend certified GF alternatives so you can cook with total confidence.',
    },
    {
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
        </svg>
      ),
      title: 'Nordic Simplicity',
      body: 'Inspired by the Nordic philosophy of lagom — just the right amount. Our recipes celebrate seasonal ingredients and honest, unfussy cooking.',
    },
  ]

  return (
    <Section spacing="xl" background="warm" className="texture-linen">
      <Container>
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-400 mb-3">
            Our Philosophy
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl text-brown-700 dark:text-dark-text mb-4 text-balance">
            What makes gluten-free cooking special?
          </h2>
          <p className="text-warm-gray-500 dark:text-dark-muted max-w-2xl mx-auto leading-relaxed">
            We believe that cooking without gluten should feel abundant, not restricted. 
            Here&apos;s the philosophy behind every recipe we share.
          </p>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {pillars.map(({ icon, title, body }) => (
            <div
              key={title}
              className="p-6 rounded-2xl bg-white dark:bg-dark-card border border-beige-200 dark:border-dark-border shadow-warm-sm hover:shadow-warm transition-shadow duration-300"
            >
              <div className="w-11 h-11 rounded-xl bg-terracotta-50 dark:bg-dark-surface text-terracotta-400 flex items-center justify-center mb-4">
                {icon}
              </div>
              <h3 className="font-serif text-lg text-brown-700 dark:text-dark-text mb-2">
                {title}
              </h3>
              <p className="text-sm text-warm-gray-500 dark:text-dark-muted leading-relaxed">
                {body}
              </p>
            </div>
          ))}
        </div>

        {/* CTA block */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brown-400 to-brown-600 p-10 sm:p-14 text-center">
          <div className="relative z-10">
            <h3 className="font-serif text-3xl sm:text-4xl text-white mb-4">
              Ready to cook something beautiful?
            </h3>
            <p className="text-brown-100 mb-8 max-w-md mx-auto">
              Browse {totalRecipes} tested, gluten-free recipes — from quick weekday meals 
              to impressive weekend projects.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button
                href="/recipes"
                variant="primary"
                size="lg"
                className="!bg-white !text-brown-700 font-semibold ring-1 ring-brown-200 hover:!bg-beige-100"
              >
                Explore All Recipes
              </Button>
              <Button href="/about" variant="ghost" size="lg" className="text-white hover:bg-brown-500">
                About Us
              </Button>
            </div>
          </div>
          {/* Decorative circles */}
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-brown-300/20" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full bg-brown-300/20" />
        </div>
      </Container>
    </Section>
  )
}
