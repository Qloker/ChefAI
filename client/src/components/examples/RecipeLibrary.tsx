import { RecipeLibrary } from '../RecipeLibrary';
import { LanguageProvider } from '@/contexts/LanguageContext';
import pastaImage from '@assets/generated_images/Pasta_Carbonara_dish_43dcbeb6.png';
import saladImage from '@assets/generated_images/Greek_Salad_22b7000c.png';
import cakeImage from '@assets/generated_images/Chocolate_Cake_57f73fd9.png';
import stewImage from '@assets/generated_images/Beef_Stew_bed422a2.png';

export default function RecipeLibraryExample() {
  const recipes = [
    {
      id: '1',
      title: 'Pasta Carbonara',
      description: 'Classic Italian pasta with crispy bacon, eggs, and parmesan cheese',
      image: pastaImage,
      cookingTime: 25,
      servings: 4,
      tags: ['Italian', 'Pasta', 'Quick'],
    },
    {
      id: '2',
      title: 'Greek Salad',
      description: 'Fresh and healthy salad with tomatoes, cucumbers, and feta cheese',
      image: saladImage,
      cookingTime: 15,
      servings: 4,
      tags: ['Greek', 'Salad', 'Healthy', 'Vegetarian'],
    },
    {
      id: '3',
      title: 'Chocolate Cake',
      description: 'Rich and moist chocolate cake with ganache frosting',
      image: cakeImage,
      cookingTime: 60,
      servings: 8,
      tags: ['Dessert', 'Chocolate', 'Baking'],
    },
    {
      id: '4',
      title: 'Beef Stew',
      description: 'Hearty beef stew with vegetables in rich gravy',
      image: stewImage,
      cookingTime: 120,
      servings: 6,
      tags: ['Comfort Food', 'Beef', 'Slow Cook'],
    },
  ];

  return (
    <div className="p-8">
      <LanguageProvider>
        <RecipeLibrary
          recipes={recipes}
          onRecipeClick={(id) => console.log('Click recipe:', id)}
          onToggleFavorite={(id) => console.log('Toggle favorite:', id)}
        />
      </LanguageProvider>
    </div>
  );
}
