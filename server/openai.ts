import OpenAI from "openai";
import type { InsertRecipe } from "@shared/schema";

// This is using Replit's AI Integrations service
const openai = new OpenAI({
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY
});

interface GenerateRecipeParams {
  prompt: string;
  imageData?: string;
  language?: 'ru' | 'en';
}

export async function generateRecipe(params: GenerateRecipeParams): Promise<InsertRecipe> {
  const { prompt, imageData, language = 'en' } = params;

  const languageInstructions = language === 'ru' 
    ? 'Generate ALL recipe content in RUSSIAN language (title, description, tags, ingredient names, instructions).'
    : 'Generate all recipe content in English.';

  const messages: Array<any> = [
    {
      role: "system",
      content: `Expert chef. ${languageInstructions}
Generate recipe as JSON:
{
  "title": "Recipe name",
  "description": "1-2 sentence description",
  "cookingTime": number (15-180 minutes),
  "servings": number (1-12),
  "tags": ["tag1", "tag2", "tag3"] (3-6 tags),
  "ingredients": [{"name": "item", "amount": "qty"}] (5-15 items),
  "instructions": ["Step 1", "Step 2"] (5-12 steps),
  "image": ""
}
Ensure all values are valid and realistic.`
    }
  ];

  if (imageData) {
    messages.push({
      role: "user",
      content: [
        {
          type: "text",
          text: `Recipe for: ${prompt}`
        },
        {
          type: "image_url",
          image_url: {
            url: imageData
          }
        }
      ]
    });
  } else {
    messages.push({
      role: "user",
      content: `Recipe: ${prompt}`
    });
  }

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages,
    response_format: { type: "json_object" },
    max_completion_tokens: 2000,
  });

  const content = response.choices[0]?.message?.content;
  if (!content) {
    throw new Error('No response from OpenAI');
  }

  const recipe = JSON.parse(content);
  return recipe as InsertRecipe;
}

export async function findRecipeStockImage(recipeTitle: string): Promise<string> {
  // This function will be replaced with stock image search
  return "";
}
