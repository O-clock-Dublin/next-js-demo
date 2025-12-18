export interface IRecipe {
  id: number
  title: string
  slug: string
  thumbnail: string
  author: string
  difficulty: string
  description: string
  instructions: string[]
  ingredients: Ingredient[]
}

interface Ingredient {
  id: number
  name: string
  quantity: number
  unit: string
}
