import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import '@/styles/globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://gfmealmap.com'),
  title: {
    default: 'GF MealMap — Gluten-Free Recipes',
    template: '%s | GF MealMap',
  },
  description:
    'Wholesome gluten-free recipes inspired by Nordic simplicity. From slow-fermented sourdoughs to five-ingredient weeknight dinners.',
  keywords: ['gluten-free', 'recipes', 'Nordic', 'healthy', 'celiac', 'dairy-free'],
  authors: [{ name: 'GF MealMap' }],
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    siteName: 'GF MealMap',
    title: 'GF MealMap — Gluten-Free Recipes',
    description:
      'Wholesome gluten-free recipes inspired by Nordic simplicity. From slow-fermented sourdoughs to five-ingredient weeknight dinners.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1543508282-5fb1e06f7b39?w=1200&auto=format&fit=crop&q=80',
        width: 1200,
        height: 630,
        alt: 'GF MealMap — Gluten-Free Recipes',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GF MealMap — Gluten-Free Recipes',
    description:
      'Wholesome gluten-free recipes inspired by Nordic simplicity.',
    images: ['https://images.unsplash.com/photo-1543508282-5fb1e06f7b39?w=1200&auto=format&fit=crop&q=80'],
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  )
}
