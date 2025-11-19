import { useState, useEffect } from 'react';
import { RecipeLibrary } from '@/components/RecipeLibrary';
import { RecipeDetail as RecipeDetailComponent } from '@/components/RecipeDetail';
import { useLanguage } from '@/contexts/LanguageContext';
import { storage } from '@/lib/storage';
import type { Recipe } from '@shared/schema';
import { useRoute, useLocation } from 'wouter';

export default function Library() {
  const [, params] = useRoute('/library/:id');
  const [, setLocation] = useLocation();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(params?.id || null);
  const { t } = useLanguage();

  useEffect(() => {
    if (params?.id) {
      setSelectedRecipeId(params.id);
    }
  }, [params?.id]);

  useEffect(() => {
    const loadRecipes = () => {
      const allRecipes = storage.recipes.getAll();
      const favorites = storage.favorites.getAll();
      const recipesWithFavorites = allRecipes.map(recipe => ({
        ...recipe,
        isFavorite: favorites.includes(recipe.id)
      }));
      setRecipes(recipesWithFavorites);
    };

    loadRecipes();
    window.addEventListener('storage', loadRecipes);
    window.addEventListener('recipes-updated', loadRecipes);
    window.addEventListener('favorites-updated', loadRecipes);

    return () => {
      window.removeEventListener('storage', loadRecipes);
      window.removeEventListener('recipes-updated', loadRecipes);
      window.removeEventListener('favorites-updated', loadRecipes);
    };
  }, []);

  const selectedRecipe = recipes.find((r) => r.id === selectedRecipeId);

  const handleToggleFavorite = (id: string) => {
    storage.favorites.toggle(id);
    setRecipes(prev => prev.map(recipe => 
      recipe.id === id 
        ? { ...recipe, isFavorite: !recipe.isFavorite }
        : recipe
    ));
  };

  if (selectedRecipe) {
    return (
      <div className="container mx-auto px-4 py-8">
        <RecipeDetailComponent
          recipe={selectedRecipe}
          onToggleFavorite={handleToggleFavorite}
          onBack={() => {
            setSelectedRecipeId(null);
            setLocation('/library');
          }}
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-serif font-bold mb-2">{t('library')}</h1>
        <p className="text-muted-foreground">
          {t('language') === 'ru'
            ? 'База проверенных и качественных рецептов'
            : 'Database of verified and quality recipes'}
        </p>
      </div>
      <RecipeLibrary
        recipes={recipes}
        onRecipeClick={(id) => setLocation(`/library/${id}`)}
        onToggleFavorite={handleToggleFavorite}
      />
    </div>
  );
}
