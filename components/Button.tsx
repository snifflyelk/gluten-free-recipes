import { cn } from '@/lib/utils'
import Link from 'next/link'
import { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react'

type BaseProps = {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined }

type ButtonAsLink = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }

type ButtonProps = ButtonAsButton | ButtonAsLink

const variants = {
  primary:
    'bg-terracotta-400 text-white hover:bg-terracotta-500 shadow-warm-sm hover:shadow-warm active:scale-[0.98]',
  secondary:
    'bg-brown-400 text-white hover:bg-brown-500 shadow-warm-sm hover:shadow-warm active:scale-[0.98]',
  ghost:
    'bg-transparent text-brown-400 hover:bg-beige-200 dark:text-dark-text dark:hover:bg-dark-surface',
  outline:
    'border border-brown-300 text-brown-500 bg-transparent hover:bg-beige-100 dark:border-dark-border dark:text-dark-text dark:hover:bg-dark-surface',
}

const sizes = {
  sm: 'px-4 py-2 text-sm rounded-xl',
  md: 'px-6 py-3 text-base rounded-xl',
  lg: 'px-8 py-4 text-lg rounded-2xl',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  href,
  ...props
}: ButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 focus-visible:ring-2 focus-visible:ring-terracotta-400 focus-visible:ring-offset-2 focus-visible:outline-none select-none',
    variants[variant],
    sizes[size],
    className
  )

  if (href) {
    return (
      <Link href={href} className={classes} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </Link>
    )
  }

  return (
    <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  )
}
