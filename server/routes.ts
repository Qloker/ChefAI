import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateRecipe } from "./openai";
import { generateRecipeRequestSchema } from "@shared/schema";
import { ZodError } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/recipes/generate", async (req, res) => {
    try {
      const validatedData = generateRecipeRequestSchema.parse(req.body);
      
      const recipe = await generateRecipe({
        prompt: validatedData.prompt,
        imageData: validatedData.imageData,
        language: validatedData.language,
      });

      res.json({
        recipe,
      });
    } catch (error: any) {
      console.error('Error generating recipe:', error);
      
      if (error instanceof ZodError) {
        res.status(400).json({
          error: 'Invalid request',
          message: 'Validation failed',
          details: error.errors
        });
      } else {
        res.status(500).json({ 
          error: 'Failed to generate recipe',
          message: error.message 
        });
      }
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
