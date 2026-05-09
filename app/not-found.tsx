import Link from 'next/link'
import Container from '@/components/Container'
import Button from '@/components/Button'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-beige-50 dark:bg-dark-bg flex items-center">
      <Container>
        <div className="max-w-lg mx-auto text-center py-24">
          <p className="font-serif text-8xl text-terracotta-300 dark:text-terracotta-700 mb-4">404</p>
          <h1 className="font-serif text-3xl sm:text-4xl text-brown-700 dark:text-dark-text mb-4">
            This page doesn&apos;t exist
          </h1>
          <p className="text-warm-gray-500 dark:text-dark-muted mb-10">
            The recipe or page you&apos;re looking for may have moved, or perhaps it never existed. 
            Let&apos;s get you back to the kitchen.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button href="/" variant="primary">
              Go Home
            </Button>
            <Button href="/recipes" variant="outline">
              Browse Recipes
            </Button>
          </div>
        </div>
      </Container>
    </div>
  )
}
