import { RecipeDetail as RecipeDetailComponent } from '../RecipeDetail';
import { LanguageProvider } from '@/contexts/LanguageContext';
import pastaImage from '@assets/generated_images/Pasta_Carbonara_dish_43dcbeb6.png';

export default function RecipeDetail() {
  const recipe = {
    id: '1',
    title: 'Pasta Carbonara',
    description: 'Classic Italian pasta with crispy bacon, eggs, and parmesan cheese. A Roman classic that comes together in just 25 minutes.',
    image: pastaImage,
    cookingTime: 25,
    servings: 4,
    tags: ['Italian', 'Pasta', 'Quick', 'Dinner'],
    ingredients: [
      { name: 'Spaghetti', amount: '400g' },
      { name: 'Bacon or pancetta', amount: '200g' },
      { name: 'Eggs', amount: '4 large' },
      { name: 'Parmesan cheese, grated', amount: '100g' },
      { name: 'Black pepper', amount: 'To taste' },
      { name: 'Salt', amount: 'To taste' },
    ],
    instructions: [
      'Bring a large pot of salted water to boil. Add the spaghetti and cook according to package instructions until al dente.',
      'While the pasta cooks, cut the bacon into small pieces and fry in a large pan over medium heat until crispy.',
      'In a bowl, whisk together the eggs, grated Parmesan, and a generous amount of black pepper.',
      'When the pasta is ready, reserve 1 cup of pasta water, then drain the pasta.',
      'Add the hot pasta to the pan with the bacon and toss to combine. Remove from heat.',
      'Quickly pour in the egg mixture, tossing constantly. Add pasta water a little at a time to create a creamy sauce.',
      'Serve immediately with extra Parmesan and black pepper on top.',
    ],
    isFavorite: false,
  };

  return (
    <div className="p-8">
      <LanguageProvider>
        <RecipeDetailComponent
          recipe={recipe}
          onToggleFavorite={(id) => console.log('Toggle favorite:', id)}
          onBack={() => console.log('Go back')}
        />
      </LanguageProvider>
    </div>
  );
}
