import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'ru' | 'en';

interface Translations {
  [key: string]: {
    ru: string;
    en: string;
  };
}

const translations: Translations = {
  appTitle: { ru: 'ChefAI', en: 'ChefAI' },
  chat: { ru: 'Чат', en: 'Chat' },
  library: { ru: 'Каталог', en: 'Catalog' },
  favorites: { ru: 'Избранное', en: 'Favorites' },
  login: { ru: 'Вход', en: 'Login' },
  register: { ru: 'Регистрация', en: 'Register' },
  logout: { ru: 'Выход', en: 'Logout' },
  sendMessage: { ru: 'Отправить', en: 'Send' },
  typeMessage: { ru: 'Опишите блюдо, список ингредиентов или загрузите фото...', en: 'Describe a dish, list ingredients, or upload a photo...' },
  attachImage: { ru: 'Прикрепить изображение', en: 'Attach image' },
  generating: { ru: 'Генерация рецепта...', en: 'Generating recipe...' },
  ingredients: { ru: 'Ингредиенты', en: 'Ingredients' },
  instructions: { ru: 'Инструкции', en: 'Instructions' },
  cookingTime: { ru: 'Время приготовления', en: 'Cooking time' },
  servings: { ru: 'Порции', en: 'Servings' },
  minutes: { ru: 'мин', en: 'min' },
  addToFavorites: { ru: 'Добавить в избранное', en: 'Add to favorites' },
  removeFromFavorites: { ru: 'Удалить из избранного', en: 'Remove from favorites' },
  saveRecipe: { ru: 'Сохранить рецепт', en: 'Save recipe' },
  search: { ru: 'Поиск...', en: 'Search...' },
  filterByTags: { ru: 'Фильтр по тегам', en: 'Filter by tags' },
  allRecipes: { ru: 'Все рецепты', en: 'All recipes' },
  noRecipes: { ru: 'Нет рецептов', en: 'No recipes' },
  startChatting: { ru: 'Начните чат, чтобы создать свой первый рецепт', en: 'Start chatting to create your first recipe' },
  noFavorites: { ru: 'Нет избранных рецептов', en: 'No favorite recipes' },
  username: { ru: 'Имя пользователя', en: 'Username' },
  password: { ru: 'Пароль', en: 'Password' },
  welcomeBack: { ru: 'С возвращением!', en: 'Welcome back!' },
  createAccount: { ru: 'Создать аккаунт', en: 'Create account' },
  alreadyHaveAccount: { ru: 'Уже есть аккаунт?', en: 'Already have an account?' },
  dontHaveAccount: { ru: 'Нет аккаунта?', en: "Don't have an account?" },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('ru');

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
