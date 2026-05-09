# GF MealMap — Gluten-Free Recipes

A production-ready, Next.js 14 website for gluten-free recipes with a warm, rustic Scandinavian aesthetic.

## 🎨 Design

The site features:
- **Warm, cozy Scandinavian aesthetic** with beige, cream, brown, muted green, and terracotta tones
- **Rustic Nordic farmhouse** meets modern minimalism
- **Playfair Display** for elegant headings, **Inter** for readable body text
- Subtle textures, soft shadows, and generous whitespace
- Dark mode with warm undertones (not harsh black/white)

## 🏗️ Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom warm theme
- **Fonts**: Google Fonts (Playfair Display, Inter)
- **Data**: Local JSON recipes
- **Components**: React Server Components by default, Client Components where needed

## 📁 Project Structure

```
├── app/
│   ├── (site)/               # Main site layout group
│   │   ├── layout.tsx        # Site layout with Header + Footer
│   │   ├── page.tsx          # Home page
│   │   ├── about/
│   │   ├── contact/
│   │   └── recipes/
│   │       ├── page.tsx      # Recipes index with filters
│   │       └── [slug]/
│   │           └── page.tsx  # Recipe detail page
│   ├── layout.tsx            # Root layout with fonts & metadata
│   └── not-found.tsx         # 404 page
├── components/
│   ├── Button.tsx            # Flexible button/link component
│   ├── Container.tsx         # Responsive container
│   ├── Section.tsx           # Section with spacing & background options
│   ├── Grid.tsx              # Responsive grid
│   ├── Header.tsx            # Sticky header with nav & dark toggle
│   ├── Footer.tsx            # Textured footer with links
│   ├── Tag.tsx               # Pill-shaped tags
│   ├── RecipeCard.tsx        # Featured recipe card
│   ├── SearchBar.tsx         # Search with keyboard shortcut (/)
│   ├── FilterPanel.tsx       # Client-side filters
│   ├── HeroSection.tsx       # Home page hero
│   ├── CategoryShortcuts.tsx # Category grid with emojis
│   ├── FeaturedRecipes.tsx   # Featured recipes showcase
│   ├── IngredientList.tsx    # Interactive ingredient checkboxes
│   ├── StepsList.tsx         # Numbered cooking steps
│   ├── RecipesClient.tsx     # Recipe listing with client-side filtering
│   └── ContactForm.tsx       # Contact form with validation
├── data/
│   └── recipes.json          # 8 sample recipes with full metadata
├── lib/
│   ├── recipes.ts            # Recipe utilities & filters
│   └── utils.ts              # Classname merge utility
├── styles/
│   └── globals.css           # Global styles, textures, utilities
├── public/
│   └── (images served from Unsplash)
├── tailwind.config.ts        # Custom theme colors & utilities
├── tsconfig.json             # TypeScript config
├── next.config.js            # Next.js config with image optimization
└── package.json
```

## 🚀 Getting Started

### Install & Run

```bash
cd "c:\Projects\Gluten Free"
npm install
npm run dev
```

Visit `http://localhost:3000`

### Contact Form Email Setup

The contact form sends all submitted messages to `olavborl10@gmail.com` via SMTP.

Create a `.env.local` file in the project root with:

```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-sending-account@gmail.com
SMTP_PASS=your-app-password
```

For Gmail, use an App Password (not your normal account password).

### Build for Production

```bash
npm run build
npm start
```

## 🎯 Features

### Pages

1. **Home** (`/`)
   - Hero section with warm background
   - Featured recipes grid (4 cards)
   - Category shortcuts (6 categories + special filters)
   - "Why gluten-free cooking" philosophy section
   - CTA to recipes

2. **Recipes Index** (`/recipes`)
   - Search bar with `/` keyboard shortcut
   - Multi-filter sidebar (difficulty, time, tags, dietary)
   - Responsive grid of recipe cards
   - Query params support (e.g., `?category=bread&dairyFree=true`)

3. **Recipe Detail** (`/recipes/[slug]`)
   - Large hero image
   - Interactive ingredient checklist with progress
   - Numbered cooking steps
   - Tips, common mistakes, substitutions sections
   - Related recipes carousel
   - SEO metadata per recipe

4. **About** (`/about`)
   - Personal story section
   - Values pillars (4 cards)
   - Image gallery with two-column layout
   - CTA to contact

5. **Contact** (`/contact`)
   - Contact form with validation
   - Subject dropdown
   - Success state after submission
   - Sidebar with info boxes
   - Response time expectations

### Components

All components are styled with the warm theme:

- **Button** — Primary, secondary, ghost, outline variants
- **RecipeCard** — Image, title, meta, tags, badges
- **SearchBar** — With keyboard shortcut, clear button
- **FilterPanel** — Difficulty, time, tags, toggles for dietary
- **IngredientList** — Checkboxes with progress bar
- **StepsList** — Numbered steps with borders
- **Header** — Sticky nav, logo, dark mode toggle, mobile menu
- **Footer** — Links, brand, decorative text

### Data & Utilities

- **Recipe Type** — Full TypeScript interface with all fields
- **Filtering** — Search, difficulty, time, tags, dietary constraints
- **Formatting** — Time display, difficulty labels, colors
- **Related Recipes** — Smart matching based on tags

## 🎨 Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Beige | #F5EDE2 | Primary background |
| Brown | #8B6F47 | Text, accents |
| Green | #A7B8A8 | Secondary accents |
| Terracotta | #C97A63 | Highlights, CTAs |
| Forest | #2F3E34 | Dark elements |
| Warm Gray | #E8E2DA | Secondary text |

Dark mode uses `#1C1814` surface with warm overlays.

## 📝 Sample Recipes

8 complete, tested recipes included:
1. **Sourdough Bread** — Hard, fermented, dairy-free
2. **Lemon & Almond Cake** — Easy, dessert
3. **Buckwheat Pancakes** — Easy, breakfast
4. **Hearty Minestrone Soup** — Easy, dinner, dairy-free
5. **Chocolate Lava Cakes** — Medium, dessert
6. **Cauliflower Pizza** — Medium, dinner
7. **Quinoa Tabbouleh** — Easy, lunch, vegan
8. **5-Ingredient Banana Oat Cookies** — Easy, snack, vegan

Each recipe includes: ingredients, steps, tips, common mistakes, substitutions, tags, difficulty, time, servings, and dietary info.

## 🌙 Dark Mode

Dark mode is supported throughout and uses warm undertones instead of harsh grays/blacks. Toggle via header button, persists in localStorage.

## ♿ Accessibility

- Semantic HTML throughout
- ARIA labels on buttons & toggles
- Keyboard navigation support (tab, enter, `/` shortcut)
- Focus indicators with ring utilities
- Color contrast meets WCAG AA

## 📱 Responsive

- Mobile-first design
- Breakpoints: `sm` (640px), `md` (768px), `lg` (1024px), `xl` (1280px)
- Touch-friendly interaction targets
- Adaptive grids & layouts

## 🔄 Next Steps

To extend the site:

### Add More Recipes
Edit [data/recipes.json](data/recipes.json) and add new recipe objects.

### Connect to Sanity CMS
Create a Sanity project and replace the JSON loader with Sanity queries in [lib/recipes.ts](lib/recipes.ts).

### Add Comments/Ratings
Integrate a backend API (Supabase, Firebase, etc.) for recipe ratings.

### Email Subscriptions
Connect the contact form to a newsletter service (Loops, ConvertKit, etc.).

### Analytics
Add Vercel Analytics or Plausible for privacy-respecting tracking.

## 📄 License

This is a production-ready template. Modify and deploy as needed.

---

**Built with warmth & gluten-free flour** 🌾
