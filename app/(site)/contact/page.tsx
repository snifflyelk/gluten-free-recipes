import type { Metadata } from 'next'
import Container from '@/components/Container'
import Section from '@/components/Section'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with GF MealMap — recipe requests, collaboration enquiries, or just to say hello.',
  openGraph: {
    title: 'Contact GF MealMap',
    description: 'Get in touch with GF MealMap — recipe requests, collaboration enquiries, or just to say hello.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=1200&auto=format&fit=crop&q=80',
        width: 1200,
        height: 630,
        alt: 'Contact GF MealMap',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact GF MealMap',
    description: 'Get in touch — recipe requests, collaboration enquiries, or just to say hello.',
    images: ['https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=1200&auto=format&fit=crop&q=80'],
  },
}

export default function ContactPage() {
  return (
    <>
      {/* Header */}
      <div className="bg-warm-gradient dark:bg-none dark:bg-dark-surface py-16 sm:py-20 texture-linen">
        <Container>
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta-400 mb-3">
              Get in Touch
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-brown-700 dark:text-dark-text mb-4">
              Say hello
            </h1>
            <p className="text-warm-gray-500 dark:text-dark-muted leading-relaxed text-lg">
              Recipe requests, collaboration ideas, feedback — I love hearing from readers. 
              Drop me a message and I&apos;ll reply as soon as I can.
            </p>
          </div>
        </Container>
      </div>

      {/* Content */}
      <Section spacing="xl">
        <Container size="md">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Sidebar info */}
            <aside className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="font-serif text-xl text-brown-700 dark:text-dark-text mb-4">
                  What I can help with
                </h2>
                <ul className="space-y-3">
                  {[
                    'Recipe requests & substitutions',
                    'Gluten-free baking questions',
                    'Collaboration & partnerships',
                    'Media & press enquiries',
                    'Just saying hello 👋',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-warm-gray-500 dark:text-dark-muted">
                      <span className="text-terracotta-400 mt-0.5 flex-shrink-0">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                        </svg>
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-beige-100 dark:bg-dark-surface border border-beige-200 dark:border-dark-border">
                <p className="text-xs font-semibold uppercase tracking-widest text-warm-gray-400 dark:text-dark-muted mb-2">
                  Response time
                </p>
                <p className="text-sm text-brown-600 dark:text-dark-text">
                  I aim to respond within <strong>1–2 business days</strong>. 
                  For urgent matters, please mention it in your message.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-green-50 dark:bg-dark-surface border border-green-200 dark:border-dark-border">
                <p className="text-xs font-semibold uppercase tracking-widest text-warm-gray-400 dark:text-dark-muted mb-2">
                  Recipe requests
                </p>
                <p className="text-sm text-brown-600 dark:text-dark-text">
                  I love creating new recipes based on reader suggestions. 
                  Popular requests get priority in the development queue!
                </p>
              </div>
            </aside>

            {/* Form */}
            <div className="lg:col-span-3">
              <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-dark-card border border-beige-200 dark:border-dark-border shadow-warm">
                <h2 className="font-serif text-2xl text-brown-700 dark:text-dark-text mb-6">
                  Send a message
                </h2>
                <ContactForm />
              </div>
            </div>
          </div>
        </Container>
      </Section>
    </>
  )
}
