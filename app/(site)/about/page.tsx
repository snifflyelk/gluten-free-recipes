import type { Metadata } from 'next'
import Image from 'next/image'
import Container from '@/components/Container'
import Section from '@/components/Section'
import Button from '@/components/Button'

export const metadata: Metadata = {
  title: 'About',
  description:
    'The story behind GF MealMap — a gluten-free recipe collection born from a Nordic kitchen and a love of honest, wholesome food.',
  openGraph: {
    title: 'About GF MealMap — Gluten-Free Recipes',
    description:
      'The story behind GF MealMap — a gluten-free recipe collection born from a Nordic kitchen and a love of honest, wholesome food.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=1200&auto=format&fit=crop&q=80',
        width: 1200,
        height: 630,
        alt: 'About GF MealMap',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About GF MealMap',
    description: 'The story behind GF MealMap — a gluten-free recipe collection born from a Nordic kitchen.',
    images: ['https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=1200&auto=format&fit=crop&q=80'],
  },
}

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <div className="relative overflow-hidden bg-warm-gradient dark:bg-none dark:bg-dark-surface py-20 sm:py-28 texture-linen">
        <Container>
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-400 mb-4">
              Our Story
            </p>
            <h1 className="font-serif text-5xl sm:text-6xl text-brown-700 dark:text-dark-text leading-tight mb-6 text-balance">
              Food made with intention.
            </h1>
            <p className="text-xl text-warm-gray-500 dark:text-dark-muted leading-relaxed">
              GF MealMap started on a rainy Saturday in Oslo, Norway, 
              with a loaf of gluten-free sourdough and a hope it wouldn&apos;t turn out flat.
            </p>
          </div>
        </Container>
        {/* Decorative circles */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-terracotta-100/40 dark:bg-terracotta-900/10 -translate-y-1/2 translate-x-1/2" />
      </div>

      {/* Story section */}
      <Section spacing="xl">
        <Container size="md">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="relative h-[460px] rounded-3xl overflow-hidden shadow-warm-lg">
              <Image
                src="https://images.unsplash.com/photo-1556909114-44e3e70034e2?w=800&auto=format&fit=crop&q=80"
                alt="A cosy Nordic kitchen"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              {/* Warm overlay */}
              <div className="absolute inset-0 bg-terracotta-400/10" />
            </div>

            {/* Text */}
            <div className="space-y-6">
              <h2 className="font-serif text-3xl sm:text-4xl text-brown-700 dark:text-dark-text">
                A kitchen without borders
              </h2>
              <p className="text-warm-gray-500 dark:text-dark-muted leading-relaxed">
                I was diagnosed with coeliac disease at 28 — an age when you&apos;re supposed to know 
                what you&apos;re doing in the kitchen. Suddenly, the bread I&apos;d been baking since 
                university was off the table. Literally.
              </p>
              <p className="text-warm-gray-500 dark:text-dark-muted leading-relaxed">
                What followed was two years of failures, flat loaves, gummy cookies, and the 
                occasional triumph — a perfectly crispy cauliflower base, a lava cake that actually 
                ran, a sourdough that made the neighbours knock.
              </p>
              <p className="text-warm-gray-500 dark:text-dark-muted leading-relaxed">
                GF MealMap is the record of what worked. Every recipe here has been made, 
                remade, shared, and loved. Nothing is theoretical. 
                Everything is honest.
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Values */}
      <Section spacing="xl" background="warm" className="texture-linen">
        <Container>
          <h2 className="font-serif text-3xl sm:text-4xl text-center text-brown-700 dark:text-dark-text mb-14">
            What we stand for
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Radical Honesty',
                body: 'We tell you when something is difficult. We tell you what can go wrong. We don\'t pretend gluten-free baking is always easy — but we do promise it\'s always worth it.',
                icon: '🌿',
              },
              {
                title: 'Nordic Simplicity',
                body: 'Inspired by lagom — the Swedish art of "just enough." We favour quality ingredients over long lists, and technique over shortcuts.',
                icon: '❄️',
              },
              {
                title: 'Inclusive Kitchens',
                body: 'Gluten-free, often dairy-free, sometimes five ingredients or fewer. We believe good food should be accessible — whatever your constraints.',
                icon: '🤝',
              },
            ].map(({ title, body, icon }) => (
              <div
                key={title}
                className="p-8 rounded-2xl bg-white dark:bg-dark-card border border-beige-200 dark:border-dark-border shadow-warm-sm text-center"
              >
                <span className="text-4xl block mb-4">{icon}</span>
                <h3 className="font-serif text-xl text-brown-700 dark:text-dark-text mb-3">{title}</h3>
                <p className="text-sm text-warm-gray-500 dark:text-dark-muted leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Second image section */}
      <Section spacing="xl">
        <Container size="md">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <div className="space-y-6 order-2 lg:order-1">
              <h2 className="font-serif text-3xl sm:text-4xl text-brown-700 dark:text-dark-text">
                The ingredients we trust
              </h2>
              <p className="text-warm-gray-500 dark:text-dark-muted leading-relaxed">
                Our pantry is built around a core of reliable, naturally gluten-free flours: 
                white and brown rice flour, buckwheat, almond, teff, and oat (certified GF). 
                Each one has its own personality and demands.
              </p>
              <p className="text-warm-gray-500 dark:text-dark-muted leading-relaxed">
                We always flag when cross-contamination is a risk and suggest certified 
                alternatives where it matters. You should never have to guess.
              </p>
              <Button href="/recipes" variant="primary">
                Explore the Recipes
              </Button>
            </div>

            {/* Image */}
            <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-warm-lg order-1 lg:order-2">
              <Image
                src="https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=800&auto=format&fit=crop&q=80"
                alt="Gluten-free flours and ingredients"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </Container>
      </Section>

      {/* CTA */}
      <Section spacing="lg" background="warm" className="texture-linen">
        <Container>
          <div className="text-center max-w-xl mx-auto">
            <p className="font-serif text-2xl sm:text-3xl text-brown-700 dark:text-dark-text mb-4">
              Have a question or a recipe request?
            </p>
            <p className="text-warm-gray-500 dark:text-dark-muted mb-8">
              I read every message and love hearing from fellow gluten-free cooks.
            </p>
            <Button href="/contact" variant="primary" size="lg">
              Get in Touch
            </Button>
          </div>
        </Container>
      </Section>
    </>
  )
}
