import { useState } from 'react';
import { RecipeCard, Recipe } from './RecipeCard';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, BookOpen } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

interface RecipeLibraryProps {
  recipes: Recipe[];
  onRecipeClick?: (id: string) => void;
  onToggleFavorite?: (id: string) => void;
}

export function RecipeLibrary({ recipes, onRecipeClick, onToggleFavorite }: RecipeLibraryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState<Set<string>>(new Set());
  const { t } = useLanguage();

  const allTags = Array.from(
    new Set(recipes.flatMap((recipe) => recipe.tags))
  );

  const toggleTag = (tag: string) => {
    const newTags = new Set(selectedTags);
    if (newTags.has(tag)) {
      newTags.delete(tag);
    } else {
      newTags.add(tag);
    }
    setSelectedTags(newTags);
  };

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch =
      recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      recipe.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesTags =
      selectedTags.size === 0 ||
      recipe.tags.some((tag) => selectedTags.has(tag));

    return matchesSearch && matchesTags;
  });

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder={t('search')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
            data-testid="input-search"
          />
        </div>

        {allTags.length > 0 && (
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">
              {t('filterByTags')}
            </p>
            <div className="flex flex-wrap gap-2">
              {allTags.map((tag) => (
                <Badge
                  key={tag}
                  variant={selectedTags.has(tag) ? 'default' : 'outline'}
                  className="cursor-pointer hover-elevate active-elevate-2"
                  onClick={() => toggleTag(tag)}
                  data-testid={`badge-tag-${tag}`}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>

      {filteredRecipes.length === 0 ? (
        <div className="text-center py-12">
          <BookOpen className="w-24 h-24 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold mb-2">{t('noRecipes')}</h3>
          <p className="text-muted-foreground">
            {searchQuery || selectedTags.size > 0
              ? t('language') === 'ru'
                ? 'Попробуйте изменить фильтры поиска'
                : 'Try changing your search filters'
              : t('startChatting')}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onClick={onRecipeClick}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}
