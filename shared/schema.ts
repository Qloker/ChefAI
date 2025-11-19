import { z } from 'zod';

export const recipeIngredientSchema = z.object({
  name: z.string(),
  amount: z.string(),
});

export const recipeSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  image: z.string(),
  cookingTime: z.number(),
  servings: z.number(),
  tags: z.array(z.string()),
  ingredients: z.array(recipeIngredientSchema),
  instructions: z.array(z.string()),
  isFavorite: z.boolean().optional(),
  createdAt: z.string(),
});

export const insertRecipeSchema = recipeSchema.omit({ id: true, createdAt: true });

export type Recipe = z.infer<typeof recipeSchema>;
export type InsertRecipe = z.infer<typeof insertRecipeSchema>;
export type RecipeIngredient = z.infer<typeof recipeIngredientSchema>;

export const userSchema = z.object({
  id: z.string(),
  username: z.string(),
  createdAt: z.string(),
});

export type User = z.infer<typeof userSchema>;

export const generateRecipeRequestSchema = z.object({
  prompt: z.string(),
  imageData: z.string().optional(),
  language: z.enum(['ru', 'en']).optional(),
});

export type GenerateRecipeRequest = z.infer<typeof generateRecipeRequestSchema>;

export const generateRecipeResponseSchema = z.object({
  recipe: insertRecipeSchema,
  generatedImageUrl: z.string().optional(),
});

export type GenerateRecipeResponse = z.infer<typeof generateRecipeResponseSchema>;
