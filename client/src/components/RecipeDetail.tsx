import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Heart, Clock, Users, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Checkbox } from '@/components/ui/checkbox';
import placeholderImage from '@assets/stock_images/cute_food_logo_chef__914e0023.jpg';

export interface RecipeDetail {
  id: string;
  title: string;
  description: string;
  image: string;
  cookingTime: number;
  servings: number;
  tags: string[];
  ingredients: Array<{ name: string; amount: string }>;
  instructions: string[];
  isFavorite?: boolean;
}

interface RecipeDetailProps {
  recipe: RecipeDetail;
  onToggleFavorite?: (id: string) => void;
  onBack?: () => void;
}

export function RecipeDetail({ recipe, onToggleFavorite, onBack }: RecipeDetailProps) {
  const [isFavorite, setIsFavorite] = useState(recipe.isFavorite || false);
  const [checkedIngredients, setCheckedIngredients] = useState<Set<number>>(new Set());
  const { t } = useLanguage();

  const handleFavoriteClick = () => {
    setIsFavorite(!isFavorite);
    onToggleFavorite?.(recipe.id);
  };

  const toggleIngredient = (index: number) => {
    const newChecked = new Set(checkedIngredients);
    if (newChecked.has(index)) {
      newChecked.delete(index);
    } else {
      newChecked.add(index);
    }
    setCheckedIngredients(newChecked);
  };

  return (
    <div className="max-w-5xl mx-auto">
      {onBack && (
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-4"
          data-testid="button-back"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t('library')}
        </Button>
      )}

      <div className="relative w-full h-96 rounded-xl overflow-hidden mb-6">
        <img
          src={recipe.image || placeholderImage}
          alt={recipe.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
            {recipe.title}
          </h1>
          <p className="text-white/90 text-lg max-w-2xl">
            {recipe.description}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4 mb-6">
        <div className="flex items-center gap-2 px-4 py-2 bg-card rounded-md">
          <Clock className="w-5 h-5 text-muted-foreground" />
          <span className="font-medium">{recipe.cookingTime} {t('minutes')}</span>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-card rounded-md">
          <Users className="w-5 h-5 text-muted-foreground" />
          <span className="font-medium">{recipe.servings} {t('servings')}</span>
        </div>
        <Button
          variant={isFavorite ? 'default' : 'outline'}
          onClick={handleFavoriteClick}
          data-testid="button-toggle-favorite"
        >
          <Heart className={`w-4 h-4 mr-2 ${isFavorite ? 'fill-current' : ''}`} />
          {isFavorite ? t('removeFromFavorites') : t('addToFavorites')}
        </Button>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {recipe.tags.map((tag) => (
          <Badge key={tag} variant="secondary">
            {tag}
          </Badge>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <Card className="p-6">
          <h2 className="text-2xl font-serif font-bold mb-4">{t('ingredients')}</h2>
          <div className="space-y-3">
            {recipe.ingredients.map((ingredient, index) => (
              <div key={index} className="flex items-start gap-3">
                <Checkbox
                  checked={checkedIngredients.has(index)}
                  onCheckedChange={() => toggleIngredient(index)}
                  data-testid={`checkbox-ingredient-${index}`}
                />
                <label
                  className={`flex-1 cursor-pointer ${checkedIngredients.has(index) ? 'line-through text-muted-foreground' : ''}`}
                  onClick={() => toggleIngredient(index)}
                >
                  <span className="font-medium">{ingredient.amount}</span> {ingredient.name}
                </label>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-2xl font-serif font-bold mb-4">{t('instructions')}</h2>
          <ol className="space-y-4">
            {recipe.instructions.map((instruction, index) => (
              <li key={index} className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                  {index + 1}
                </span>
                <p className="flex-1 pt-1">{instruction}</p>
              </li>
            ))}
          </ol>
        </Card>
      </div>
    </div>
  );
}
