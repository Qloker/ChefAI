import { RecipeCard } from '../RecipeCard';
import { LanguageProvider } from '@/contexts/LanguageContext';
import pastaImage from '@assets/generated_images/Pasta_Carbonara_dish_43dcbeb6.png';

export default function RecipeCardExample() {
  const recipe = {
    id: '1',
    title: 'Pasta Carbonara',
    description: 'Classic Italian pasta with crispy bacon, eggs, and parmesan cheese',
    image: pastaImage,
    cookingTime: 25,
    servings: 4,
    tags: ['Italian', 'Pasta', 'Quick'],
    isFavorite: false,
  };

  return (
    <LanguageProvider>
      <div className="p-8 max-w-sm">
        <RecipeCard
          recipe={recipe}
          onToggleFavorite={(id) => console.log('Toggle favorite:', id)}
          onClick={(id) => console.log('Click recipe:', id)}
        />
      </div>
    </LanguageProvider>
  );
}
