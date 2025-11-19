import { useState, useEffect } from 'react';
import { RecipeLibrary } from '@/components/RecipeLibrary';
import { RecipeDetail as RecipeDetailComponent } from '@/components/RecipeDetail';
import { useLanguage } from '@/contexts/LanguageContext';
import { storage } from '@/lib/storage';
import type { Recipe } from '@shared/schema';
import { Heart } from 'lucide-react';

export default function Favorites() {
  const [favoriteRecipes, setFavoriteRecipes] = useState<Recipe[]>([]);
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const loadFavorites = () => {
      const allRecipes = storage.recipes.getAll();
      const favoriteIds = storage.favorites.getAll();
      const favorites = allRecipes
        .filter(recipe => favoriteIds.includes(recipe.id))
        .map(recipe => ({ ...recipe, isFavorite: true }));
      setFavoriteRecipes(favorites);
    };

    loadFavorites();
    window.addEventListener('storage', loadFavorites);
    window.addEventListener('favorites-updated', loadFavorites);

    return () => {
      window.removeEventListener('storage', loadFavorites);
      window.removeEventListener('favorites-updated', loadFavorites);
    };
  }, []);

  const selectedRecipe = favoriteRecipes.find((r) => r.id === selectedRecipeId);

  const handleToggleFavorite = (id: string) => {
    storage.favorites.toggle(id);
    setFavoriteRecipes(prev => prev.filter(recipe => recipe.id !== id));
  };

  if (selectedRecipe) {
    return (
      <div className="container mx-auto px-4 py-8">
        <RecipeDetailComponent
          recipe={selectedRecipe}
          onToggleFavorite={handleToggleFavorite}
          onBack={() => setSelectedRecipeId(null)}
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-serif font-bold mb-2">{t('favorites')}</h1>
        <p className="text-muted-foreground">
          {t('language') === 'ru'
            ? 'Ваши любимые рецепты в одном месте'
            : 'Your favorite recipes in one place'}
        </p>
      </div>
      {favoriteRecipes.length === 0 ? (
        <div className="text-center py-12">
          <Heart className="w-24 h-24 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold mb-2">{t('noFavorites')}</h3>
          <p className="text-muted-foreground">
            {t('language') === 'ru'
              ? 'Начните добавлять рецепты в избранное'
              : 'Start adding recipes to your favorites'}
          </p>
        </div>
      ) : (
        <RecipeLibrary
          recipes={favoriteRecipes}
          onRecipeClick={setSelectedRecipeId}
          onToggleFavorite={handleToggleFavorite}
        />
      )}
    </div>
  );
}
