import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        beige: {
          DEFAULT: '#F5EDE2',
          50: '#FDFAF6',
          100: '#F5EDE2',
          200: '#EAD9C4',
          300: '#DEC5A6',
          400: '#D2B188',
          500: '#C69D6A',
        },
        brown: {
          DEFAULT: '#8B6F47',
          50: '#F5EDE2',
          100: '#E0C9A8',
          200: '#C9A87A',
          300: '#B0894E',
          400: '#8B6F47',
          500: '#6B5438',
          600: '#4D3D28',
          700: '#2F2518',
        },
        green: {
          DEFAULT: '#A7B8A8',
          50: '#EEF2EE',
          100: '#D4E0D5',
          200: '#BACEBB',
          300: '#A7B8A8',
          400: '#8EA390',
          500: '#738B75',
          600: '#5A6E5B',
          700: '#2F3E34',
        },
        terracotta: {
          DEFAULT: '#C97A63',
          50: '#F7EDEA',
          100: '#EDD4CC',
          200: '#E0B5A9',
          300: '#D49786',
          400: '#C97A63',
          500: '#B5614A',
          600: '#8F4B38',
          700: '#6A3728',
        },
        forest: {
          DEFAULT: '#2F3E34',
          light: '#3D5245',
          dark: '#1E2920',
        },
        'warm-gray': {
          DEFAULT: '#E8E2DA',
          50: '#F7F4F0',
          100: '#E8E2DA',
          200: '#D4CAC0',
          300: '#C0B2A5',
          400: '#AC9A8A',
          500: '#98836F',
        },
        // Dark mode surfaces
        dark: {
          bg: '#1C1814',
          surface: '#241F19',
          card: '#2D2720',
          border: '#3D3428',
          text: '#E8D5BB',
          muted: '#A8957E',
        },
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'Cambria', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'warm-gradient': 'linear-gradient(135deg, #F5EDE2 0%, #EAD9C4 50%, #DBC5A8 100%)',
        'hero-overlay': 'linear-gradient(180deg, rgba(28,24,20,0) 0%, rgba(28,24,20,0.6) 100%)',
        'card-hover': 'linear-gradient(180deg, transparent 40%, rgba(139,111,71,0.08) 100%)',
      },
      boxShadow: {
        'warm-sm': '0 1px 4px rgba(139,111,71,0.12)',
        warm: '0 4px 16px rgba(139,111,71,0.15)',
        'warm-lg': '0 8px 32px rgba(139,111,71,0.2)',
        'warm-xl': '0 16px 48px rgba(139,111,71,0.25)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-up': 'slideUp 0.4s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      typography: {
        DEFAULT: {
          css: {
            color: '#4D3D28',
            h1: { fontFamily: 'var(--font-playfair)' },
            h2: { fontFamily: 'var(--font-playfair)' },
            h3: { fontFamily: 'var(--font-playfair)' },
          },
        },
      },
    },
  },
  plugins: [],
}

export default config
