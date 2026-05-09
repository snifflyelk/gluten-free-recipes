import recipesData from '@/data/recipes.json'
import { mealPlans } from '@/data/mealPlans'

export interface Recipe {
  id: string
  slug: string
  title: string
  shortDescription: string
  description: string
  ingredients: string[]
  steps: string[]
  tips: string[]
  commonMistakes: string[]
  substitutions: string[]
  tags: string[]
  difficulty: 'easy' | 'medium' | 'hard'
  time: number
  servings: number
  image: string
  glutenFree: boolean
  dairyFree: boolean
  fiveIngredients: boolean
  featured: boolean
  category: string
}

// Comprehensive image mapping for recipes - organized by ingredient/type
const IMAGE_URLS: Record<string, string> = {
  // CHICKEN DISHES
  'chicken': 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=900&auto=format&fit=crop&q=80',
  'chicken-stew': 'https://images.unsplash.com/photo-1585238341710-4b4e6416baeb?w=900&auto=format&fit=crop&q=80',
  'pan-roasted-chicken': 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=900&auto=format&fit=crop&q=80',
  'chicken-herb': 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=900&auto=format&fit=crop&q=80',
  'chicken-wrap': 'https://images.unsplash.com/photo-1565958011504-5f84b5e60d79?w=900&auto=format&fit=crop&q=80',

  // SEAFOOD - SALMON, COD, FISH
  'salmon': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900&auto=format&fit=crop&q=80',
  'fish': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900&auto=format&fit=crop&q=80',
  'baked-fish': 'https://images.unsplash.com/photo-1580959375944-abd7e991e971?w=900&auto=format&fit=crop&q=80',
  'white-fish': 'https://images.unsplash.com/photo-1580959375944-abd7e991e971?w=900&auto=format&fit=crop&q=80',
  'cod': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900&auto=format&fit=crop&q=80',
  'seafood': 'https://images.unsplash.com/photo-1580959375944-abd7e991e971?w=900&auto=format&fit=crop&q=80',
  'shrimp': 'https://images.unsplash.com/photo-1580959375944-abd7e991e971?w=900&auto=format&fit=crop&q=80',
  'scallop': 'https://images.unsplash.com/photo-1580959375944-abd7e991e971?w=900&auto=format&fit=crop&q=80',
  'pasta-marinara': 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=900&auto=format&fit=crop&q=80',

  // SOUPS
  'soup': 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=900&auto=format&fit=crop&q=80',
  'minestrone': 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=900&auto=format&fit=crop&q=80',
  'leftover': 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=900&auto=format&fit=crop&q=80',
  'creamy': 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=900&auto=format&fit=crop&q=80',
  'tomato-soup': 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=900&auto=format&fit=crop&q=80',

  // PASTA & NOODLES
  'pasta': 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=900&auto=format&fit=crop&q=80',
  'noodle': 'https://images.unsplash.com/photo-1609501676725-7186f017a4b5?w=900&auto=format&fit=crop&q=80',
  'risotto': 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=900&auto=format&fit=crop&q=80',
  'rice-pasta': 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=900&auto=format&fit=crop&q=80',

  // BREAKFAST & EGGS
  'breakfast': 'https://images.unsplash.com/photo-1567327613485-f435ebee5d63?w=900&auto=format&fit=crop&q=80',
  'pancake': 'https://images.unsplash.com/photo-1567327613485-f435ebee5d63?w=900&auto=format&fit=crop&q=80',
  'waffle': 'https://images.unsplash.com/photo-1567327613485-f435ebee5d63?w=900&auto=format&fit=crop&q=80',
  'egg': 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=900&auto=format&fit=crop&q=80',
  'shakshuka': 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=900&auto=format&fit=crop&q=80',
  'omelette': 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=900&auto=format&fit=crop&q=80',
  'feta-egg': 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=900&auto=format&fit=crop&q=80',

  // SALADS & BOWLS
  'salad': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&auto=format&fit=crop&q=80',
  'bowl': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900&auto=format&fit=crop&q=80',
  'grain-bowl': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900&auto=format&fit=crop&q=80',
  'mediterranean-grain': 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900&auto=format&fit=crop&q=80',
  'tabbouleh': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&auto=format&fit=crop&q=80',

  // MEAT - BEEF, LAMB, PORK
  'beef': 'https://images.unsplash.com/photo-1585238341710-4b4e6416baeb?w=900&auto=format&fit=crop&q=80',
  'lamb': 'https://images.unsplash.com/photo-1585238341710-4b4e6416baeb?w=900&auto=format&fit=crop&q=80',
  'pork': 'https://images.unsplash.com/photo-1585238341710-4b4e6416baeb?w=900&auto=format&fit=crop&q=80',
  'stew': 'https://images.unsplash.com/photo-1585238341710-4b4e6416baeb?w=900&auto=format&fit=crop&q=80',
  'meatball': 'https://images.unsplash.com/photo-1585238341710-4b4e6416baeb?w=900&auto=format&fit=crop&q=80',
  'roast': 'https://images.unsplash.com/photo-1585238341710-4b4e6416baeb?w=900&auto=format&fit=crop&q=80',

  // ASIAN CUISINE
  'asian': 'https://images.unsplash.com/photo-1609501676725-7186f017a4b5?w=900&auto=format&fit=crop&q=80',
  'stir-fry': 'https://images.unsplash.com/photo-1609501676725-7186f017a4b5?w=900&auto=format&fit=crop&q=80',
  'curry': 'https://images.unsplash.com/photo-1455619452474-d2be8b1e4e31?w=900&auto=format&fit=crop&q=80',
  'thai': 'https://images.unsplash.com/photo-1455619452474-d2be8b1e4e31?w=900&auto=format&fit=crop&q=80',
  'pad-thai': 'https://images.unsplash.com/photo-1609501676725-7186f017a4b5?w=900&auto=format&fit=crop&q=80',
  'soy': 'https://images.unsplash.com/photo-1609501676725-7186f017a4b5?w=900&auto=format&fit=crop&q=80',

  // MEDITERRANEAN & ITALIAN
  'mediterranean': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&auto=format&fit=crop&q=80',
  'italian': 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=900&auto=format&fit=crop&q=80',
  'herb': 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=900&auto=format&fit=crop&q=80',

  // VEGETABLES & VEGETARIAN
  'vegetable': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&auto=format&fit=crop&q=80',
  'vegetarian': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&auto=format&fit=crop&q=80',
  'cauliflower': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&auto=format&fit=crop&q=80',
  'broccoli': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&auto=format&fit=crop&q=80',
  'greens': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&auto=format&fit=crop&q=80',
  'zucchini': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&auto=format&fit=crop&q=80',
  'spinach': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&auto=format&fit=crop&q=80',

  // WRAPS & HAND FOODS
  'wrap': 'https://images.unsplash.com/photo-1565958011504-5f84b5e60d79?w=900&auto=format&fit=crop&q=80',
  'taco': 'https://images.unsplash.com/photo-1565958011504-5f84b5e60d79?w=900&auto=format&fit=crop&q=80',
  'burger': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&auto=format&fit=crop&q=80',

  // BREAD & PIZZA
  'bread': 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=900&auto=format&fit=crop&q=80',
  'pizza': 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=900&auto=format&fit=crop&q=80',
  'toast': 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=900&auto=format&fit=crop&q=80',

  // RICE & GRAINS
  'rice': 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=900&auto=format&fit=crop&q=80',
  'spanish-rice': 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=900&auto=format&fit=crop&q=80',

  // SLOW COOKER
  'slow-cooker': 'https://images.unsplash.com/photo-1585238341710-4b4e6416baeb?w=900&auto=format&fit=crop&q=80',
  'pulled': 'https://images.unsplash.com/photo-1585238341710-4b4e6416baeb?w=900&auto=format&fit=crop&q=80',

  // NORDIC
  'nordic': 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=900&auto=format&fit=crop&q=80',

  // COMFORT FOOD
  'comfort': 'https://images.unsplash.com/photo-1585238341710-4b4e6416baeb?w=900&auto=format&fit=crop&q=80',
}

function getImageForRecipe(slug: string): string {
  const slugLower = slug.toLowerCase()
  
  // Priority 1: Exact multi-word keyword matches (most specific)
  const multiWordKeywords = [
    'pan-roasted-chicken',
    'oven-baked-salmon',
    'baked-white-fish',
    'mediterranean-grain',
    'pasta-marinara',
    'creamy-leftover',
    'slow-cooker',
    'stir-fry',
    'spanish-rice',
    'pad-thai',
  ]
  
  for (const keyword of multiWordKeywords) {
    if (slugLower.includes(keyword)) {
      return IMAGE_URLS[keyword] || IMAGE_URLS['salad']
    }
  }

  // Priority 2: Single-word keywords (specific)
  const specificKeywords = [
    'chicken-stew', 'shakshuka', 'omelette', 'feta-egg',
    'meatball', 'grain-bowl', 'leftover', 'creamy',
    'minestrone', 'tabbouleh', 'pulled', 'roast',
    'curry', 'thai', 'soy', 'noodle', 'seafood',
    'pancake', 'waffle', 'vegetarian', 'cauliflower',
    'broccoli', 'spinach', 'zucchini', 'greens',
    'salad', 'bowl', 'herb', 'italian', 'mediterranean',
    'asian', 'nordic', 'comfort',
  ]

  for (const keyword of specificKeywords) {
    if (slugLower.includes(keyword)) {
      return IMAGE_URLS[keyword] || IMAGE_URLS['salad']
    }
  }

  // Priority 3: Broad category keywords (general)
  const categoryKeywords = [
    'chicken', 'salmon', 'fish', 'white-fish', 'cod', 'seafood',
    'beef', 'lamb', 'pork', 'meat',
    'soup', 'pasta', 'risotto', 'rice', 'noodle',
    'egg', 'breakfast', 'toast', 'wrap', 'taco', 'burger',
    'pizza', 'bread', 'vegetable',
  ]

  for (const keyword of categoryKeywords) {
    if (slugLower.includes(keyword)) {
      return IMAGE_URLS[keyword] || IMAGE_URLS['salad']
    }
  }

  // Fallback: default salad image
  return IMAGE_URLS['salad'] || 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&auto=format&fit=crop&q=80'
}

function getCategoryForRecipe(slug: string): string {
  const slugLower = slug.toLowerCase()

  // Breakfast & breads
  if (
    slugLower.includes('breakfast') ||
    slugLower.includes('pancake') ||
    slugLower.includes('waffle') ||
    slugLower.includes('toast') ||
    slugLower.includes('egg') ||
    slugLower.includes('shakshuka') ||
    slugLower.includes('omelette') ||
    slugLower.includes('feta-egg')
  ) {
    return 'breakfast'
  }

  // Soups
  if (
    slugLower.includes('soup') ||
    slugLower.includes('minestrone') ||
    slugLower.includes('leftover') ||
    slugLower.includes('creamy')
  ) {
    return 'soup'
  }

  // Pasta & noodles
  if (
    slugLower.includes('pasta') ||
    slugLower.includes('noodle') ||
    slugLower.includes('risotto') ||
    slugLower.includes('pad-thai')
  ) {
    return 'pasta'
  }

  // Fish & seafood
  if (
    slugLower.includes('fish') ||
    slugLower.includes('salmon') ||
    slugLower.includes('cod') ||
    slugLower.includes('shrimp') ||
    slugLower.includes('seafood') ||
    slugLower.includes('scallop')
  ) {
    return 'fish'
  }

  // Salads & bowls (lunch)
  if (
    slugLower.includes('salad') ||
    slugLower.includes('bowl') ||
    slugLower.includes('tabbouleh') ||
    slugLower.includes('grain-bowl') ||
    slugLower.includes('mediterranean-grain')
  ) {
    return 'lunch'
  }

  // Bread
  if (slugLower.includes('bread')) {
    return 'bread'
  }

  // Pizza
  if (slugLower.includes('pizza')) {
    return 'pizza'
  }

  // Wraps & handheld
  if (slugLower.includes('wrap') || slugLower.includes('taco')) {
    return 'lunch'
  }

  // Default to dinner
  return 'dinner'
}

function generateMealRecipe(meal: any, planId: string, index: number): Recipe {
  return {
    id: String(index),
    slug: meal.slug,
    title: meal.title,
    shortDescription: meal.description,
    description: `${meal.description}. This delicious gluten-free meal is part of our weekly meal plan collections.`,
    ingredients: meal.ingredients || [],
    steps: meal.steps || [],
    tips: meal.tips || [],
    commonMistakes: [
      'Rushing the process — cook methodically and enjoy it.',
      'Underseasoning — always taste and adjust.',
      'Not following the tips — they contain key techniques.',
    ],
    substitutions: [
      'Choose proteins based on dietary needs and preference.',
      'Adapt vegetables by season and availability.',
      'Adjust cooking time for your equipment.',
    ],
    tags: ['gluten-free', 'meal-plan', getCategoryForRecipe(meal.slug)],
    difficulty: 'easy',
    time: 45,
    servings: 4,
    image: getImageForRecipe(meal.slug),
    glutenFree: true,
    dairyFree: false,
    fiveIngredients: false,
    featured: false,
    category: getCategoryForRecipe(meal.slug),
  }
}

// Combine original recipes with meal plan recipes
let allRecipes: Recipe[] = (recipesData as Recipe[]) || []
let recipeIndex = allRecipes.length + 1000 // Use high IDs to avoid conflicts

for (const plan of mealPlans) {
  for (const meal of plan.meals) {
    allRecipes.push(generateMealRecipe(meal, plan.id, recipeIndex))
    recipeIndex++
  }
}

const recipes: Recipe[] = allRecipes

export function getAllRecipes(): Recipe[] {
  return recipes
}

export function getFeaturedRecipes(): Recipe[] {
  return recipes.filter((r) => r.featured)
}

export function getRecipeBySlug(slug: string): Recipe | undefined {
  return recipes.find((r) => r.slug === slug)
}

export function getRelatedRecipes(currentSlug: string, limit = 3): Recipe[] {
  const current = getRecipeBySlug(currentSlug)
  if (!current) return []

  return recipes
    .filter((r) => r.slug !== currentSlug)
    .sort((a, b) => {
      const aScore = a.tags.filter((t) => current.tags.includes(t)).length
      const bScore = b.tags.filter((t) => current.tags.includes(t)).length
      return bScore - aScore
    })
    .slice(0, limit)
}

export function getAllTags(): string[] {
  const tagSet = new Set<string>()
  recipes.forEach((r) => r.tags.forEach((t) => tagSet.add(t)))
  return Array.from(tagSet).sort()
}

export function getAllCategories(): string[] {
  const catSet = new Set<string>()
  recipes.forEach((r) => catSet.add(r.category))
  return Array.from(catSet).sort()
}

export function filterRecipes(recipes: Recipe[], filters: {
  search?: string
  difficulty?: string
  maxTime?: number
  tags?: string[]
  dairyFree?: boolean
  fiveIngredients?: boolean
}): Recipe[] {
  return recipes.filter((recipe) => {
    if (filters.search) {
      const q = filters.search.toLowerCase()
      const matches =
        recipe.title.toLowerCase().includes(q) ||
        recipe.shortDescription.toLowerCase().includes(q) ||
        recipe.tags.some((t) => t.toLowerCase().includes(q))
      if (!matches) return false
    }

    if (filters.difficulty && filters.difficulty !== 'all') {
      if (recipe.difficulty !== filters.difficulty) return false
    }

    if (filters.maxTime && filters.maxTime > 0) {
      if (recipe.time > filters.maxTime) return false
    }

    if (filters.tags && filters.tags.length > 0) {
      const hasTag = filters.tags.some((t) => recipe.tags.includes(t))
      if (!hasTag) return false
    }

    if (filters.dairyFree && !recipe.dairyFree) return false

    if (filters.fiveIngredients && !recipe.fiveIngredients) return false

    return true
  })
}

export function formatTime(minutes: number): string {
  if (minutes < 60) return `${minutes} min`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m > 0 ? `${h}h ${m}min` : `${h}h`
}

export function getDifficultyLabel(difficulty: string): string {
  const map: Record<string, string> = {
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Advanced',
  }
  return map[difficulty] ?? difficulty
}

export function getDifficultyColor(difficulty: string): string {
  const map: Record<string, string> = {
    easy: 'bg-green-100 text-green-700',
    medium: 'bg-terracotta-100 text-terracotta-600',
    hard: 'bg-brown-100 text-brown-600',
  }
  return map[difficulty] ?? 'bg-warm-gray-100 text-warm-gray-600'
}
