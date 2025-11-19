import type { Recipe, User } from '@shared/schema';

const RECIPES_KEY = 'chef-ai-recipes';
const FAVORITES_KEY = 'chef-ai-favorites';
const USER_KEY = 'chef-ai-user';
const CHAT_HISTORY_KEY = 'chef-ai-chat-history';

interface ChatMessage {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  image?: string;
  recipeId?: string;
  timestamp: string;
}

export const storage = {
  recipes: {
    getAll(): Recipe[] {
      try {
        const data = localStorage.getItem(RECIPES_KEY);
        return data ? JSON.parse(data) : [];
      } catch (error) {
        console.error('Error loading recipes:', error);
        return [];
      }
    },

    save(recipe: Recipe): void {
      try {
        const recipes = this.getAll();
        const existingIndex = recipes.findIndex(r => r.id === recipe.id);
        
        if (existingIndex >= 0) {
          recipes[existingIndex] = recipe;
        } else {
          recipes.unshift(recipe);
          
          const MAX_RECIPES = 50;
          if (recipes.length > MAX_RECIPES) {
            recipes.splice(MAX_RECIPES);
          }
        }
        
        localStorage.setItem(RECIPES_KEY, JSON.stringify(recipes));
        window.dispatchEvent(new Event('recipes-updated'));
      } catch (error) {
        console.error('Error saving recipe:', error);
        throw error;
      }
    },

    delete(id: string): void {
      try {
        const recipes = this.getAll().filter(r => r.id !== id);
        localStorage.setItem(RECIPES_KEY, JSON.stringify(recipes));
        window.dispatchEvent(new Event('recipes-updated'));
      } catch (error) {
        console.error('Error deleting recipe:', error);
        throw error;
      }
    },

    getById(id: string): Recipe | null {
      const recipes = this.getAll();
      return recipes.find(r => r.id === id) || null;
    },
  },

  favorites: {
    getAll(): string[] {
      try {
        const data = localStorage.getItem(FAVORITES_KEY);
        return data ? JSON.parse(data) : [];
      } catch (error) {
        console.error('Error loading favorites:', error);
        return [];
      }
    },

    toggle(recipeId: string): boolean {
      try {
        const favorites = this.getAll();
        const index = favorites.indexOf(recipeId);
        
        if (index >= 0) {
          favorites.splice(index, 1);
          localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
          window.dispatchEvent(new Event('favorites-updated'));
          return false;
        } else {
          favorites.push(recipeId);
          localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
          window.dispatchEvent(new Event('favorites-updated'));
          return true;
        }
      } catch (error) {
        console.error('Error toggling favorite:', error);
        throw error;
      }
    },

    isFavorite(recipeId: string): boolean {
      return this.getAll().includes(recipeId);
    },
  },

  user: {
    get(): User | null {
      try {
        const data = localStorage.getItem(USER_KEY);
        return data ? JSON.parse(data) : null;
      } catch (error) {
        console.error('Error loading user:', error);
        return null;
      }
    },

    save(user: User): void {
      try {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
        window.dispatchEvent(new Event('auth-changed'));
      } catch (error) {
        console.error('Error saving user:', error);
        throw error;
      }
    },

    clear(): void {
      localStorage.removeItem(USER_KEY);
      window.dispatchEvent(new Event('auth-changed'));
    },
  },

  chatHistory: {
    getAll(): ChatMessage[] {
      try {
        const data = localStorage.getItem(CHAT_HISTORY_KEY);
        return data ? JSON.parse(data) : [];
      } catch (error) {
        console.error('Error loading chat history:', error);
        return [];
      }
    },

    save(message: ChatMessage): void {
      try {
        const messages = this.getAll();
        const existingIndex = messages.findIndex(m => m.id === message.id);
        
        if (existingIndex >= 0) {
          messages[existingIndex] = message;
        } else {
          messages.push(message);
          
          const MAX_HISTORY = 100;
          if (messages.length > MAX_HISTORY) {
            messages.splice(0, messages.length - MAX_HISTORY);
          }
        }
        
        localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(messages));
      } catch (error) {
        console.error('Error saving chat message:', error);
        throw error;
      }
    },

    clear(): void {
      localStorage.removeItem(CHAT_HISTORY_KEY);
    },
  },
};

export type { ChatMessage };
