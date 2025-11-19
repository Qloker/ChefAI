import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Heart, Clock, Users } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import placeholderImage from '@assets/stock_images/cute_food_logo_chef__914e0023.jpg';

export interface Recipe {
  id: string;
  title: string;
  description: string;
  image: string;
  cookingTime: number;
  servings: number;
  tags: string[];
  isFavorite?: boolean;
}

interface RecipeCardProps {
  recipe: Recipe;
  onToggleFavorite?: (id: string) => void;
  onClick?: (id: string) => void;
}

export function RecipeCard({ recipe, onToggleFavorite, onClick }: RecipeCardProps) {
  const [isFavorite, setIsFavorite] = useState(recipe.isFavorite || false);
  const { t } = useLanguage();

  useEffect(() => {
    setIsFavorite(recipe.isFavorite || false);
  }, [recipe.isFavorite]);

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite?.(recipe.id);
  };

  return (
    <Card
      className="overflow-hidden hover-elevate active-elevate-2 cursor-pointer transition-all"
      onClick={() => onClick?.(recipe.id)}
      data-testid={`card-recipe-${recipe.id}`}
    >
      <div className="relative aspect-[4/3]">
        <img
          src={recipe.image || placeholderImage}
          alt={recipe.title}
          className="w-full h-full object-cover"
        />
        <Button
          size="icon"
          variant="secondary"
          className="absolute top-2 right-2"
          onClick={handleFavoriteClick}
          data-testid={`button-favorite-${recipe.id}`}
        >
          <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current text-destructive' : ''}`} />
        </Button>
      </div>

      <div className="p-6 space-y-4">
        <h3 className="font-serif text-xl font-bold line-clamp-2" data-testid={`text-title-${recipe.id}`}>
          {recipe.title}
        </h3>

        <p className="text-sm text-muted-foreground line-clamp-2">
          {recipe.description}
        </p>

        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{recipe.cookingTime} {t('minutes')}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{recipe.servings} {t('servings')}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {recipe.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
          {recipe.tags.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{recipe.tags.length - 3}
            </Badge>
          )}
        </div>
      </div>
    </Card>
  );
}
