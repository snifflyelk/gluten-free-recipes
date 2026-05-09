import { cn } from '@/lib/utils'
import { HTMLAttributes } from 'react'

interface SectionProps extends HTMLAttributes<HTMLElement> {
  spacing?: 'sm' | 'md' | 'lg' | 'xl'
  background?: 'transparent' | 'warm' | 'surface' | 'accent'
}

export default function Section({
  children,
  className,
  spacing = 'lg',
  background = 'transparent',
  ...props
}: SectionProps) {
  const spacings = {
    sm: 'py-8 sm:py-12',
    md: 'py-12 sm:py-16',
    lg: 'py-16 sm:py-24',
    xl: 'py-24 sm:py-32',
  }

  const backgrounds = {
    transparent: '',
    warm: 'bg-beige-100 dark:bg-dark-surface',
    surface: 'bg-white dark:bg-dark-card',
    accent: 'bg-brown-50 dark:bg-dark-surface',
  }

  return (
    <section
      className={cn(spacings[spacing], backgrounds[background], className)}
      {...props}
    >
      {children}
    </section>
  )
}
