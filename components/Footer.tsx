import Link from 'next/link'
import Container from '@/components/Container'

const footerLinks = {
  Recipes: [
    { href: '/recipes?category=bread', label: 'Bread' },
    { href: '/recipes?category=dessert', label: 'Desserts' },
    { href: '/recipes?category=dinner', label: 'Dinner' },
    { href: '/recipes?category=breakfast', label: 'Breakfast' },
  ],
  Explore: [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'Our Story' },
    { href: '/contact', label: 'Get in Touch' },
  ],
}

export default function Footer() {
  return (
    <footer className="texture-linen bg-beige-100 dark:bg-dark-surface border-t border-beige-200 dark:border-dark-border mt-auto">
      <Container>
        <div className="py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <svg className="w-6 h-6 text-terracotta-400" viewBox="0 0 32 32" fill="currentColor">
                <path d="M16 3C9 3 4 9 4 16c0 5.5 3.5 10.2 8.5 12l1-3.5C10 23 8 19.8 8 16c0-5 3.6-9 8-9V3z"/>
                <path d="M16 3c7 0 12 6 12 13 0 5.5-3.5 10.2-8.5 12l-1-3.5C22 23 24 19.8 24 16c0-5-3.6-9-8-9V3z" opacity=".6"/>
              </svg>
              <span className="font-serif text-xl text-brown-700 dark:text-dark-text">
                GF <span className="text-terracotta-400">MealMap</span>
              </span>
            </div>
            <p className="text-sm text-warm-gray-500 dark:text-dark-muted leading-relaxed max-w-xs">
              Wholesome, gluten-free recipes inspired by Nordic simplicity. 
              Made with real ingredients, shared with love.
            </p>
            <p className="text-xs text-warm-gray-400 dark:text-dark-muted mt-6">
              Every recipe is certified gluten-free and tested in our kitchen.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h3 className="text-xs font-semibold uppercase tracking-widest text-warm-gray-400 dark:text-dark-muted mb-4">
                {section}
              </h3>
              <ul className="space-y-2.5">
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="text-sm text-brown-500 dark:text-dark-muted hover:text-terracotta-500 dark:hover:text-terracotta-400 transition-colors duration-150"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-beige-200 dark:border-dark-border py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-warm-gray-400 dark:text-dark-muted">
            © {new Date().getFullYear()} GF MealMap. All rights reserved.
          </p>
          <p className="text-xs text-warm-gray-400 dark:text-dark-muted">
            Crafted with warmth &amp; oat flour 🌾
          </p>
        </div>
      </Container>
    </footer>
  )
}
