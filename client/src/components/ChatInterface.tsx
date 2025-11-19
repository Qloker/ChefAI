import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { Send, ImagePlus, Loader2, ChefHat, Clock, Users, ExternalLink } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Card } from '@/components/ui/card';
import { storage, type ChatMessage } from '@/lib/storage';
import { apiRequest } from '@/lib/queryClient';
import type { GenerateRecipeResponse, Recipe } from '@shared/schema';
import { useToast } from '@/hooks/use-toast';
import { Link } from 'wouter';
import placeholderImage from '@assets/stock_images/cute_food_logo_chef__914e0023.jpg';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  image?: string;
  recipeId?: string;
  timestamp: string;
}

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(7);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { t, language } = useLanguage();
  const { toast } = useToast();

  const recipesCache = useRef(new Map<string, Recipe | null>());

  useEffect(() => {
    const chatHistory = storage.chatHistory.getAll();
    const loadedMessages: Message[] = chatHistory.map(msg => ({
      id: msg.id,
      type: msg.type,
      content: msg.content,
      image: msg.image,
      recipeId: msg.recipeId,
      timestamp: msg.timestamp,
    }));
    setMessages(loadedMessages);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (!isLoading) {
      setProgress(0);
      setTimeRemaining(7);
      return;
    }

    const totalTime = 7000;
    const interval = 100;
    const startTime = Date.now();

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const percentage = Math.min((elapsed / totalTime) * 100, 95);
      const remaining = Math.max(0, Math.ceil((totalTime - elapsed) / 1000));
      
      setProgress(percentage);
      setTimeRemaining(remaining);
    }, interval);

    return () => clearInterval(timer);
  }, [isLoading]);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() && !selectedImage) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
      image: selectedImage || undefined,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    
    storage.chatHistory.save({
      id: userMessage.id,
      type: userMessage.type,
      content: userMessage.content,
      image: userMessage.image,
      timestamp: userMessage.timestamp,
    });
    const userPrompt = input;
    setInput('');
    const userImage = selectedImage;
    setSelectedImage(null);
    setIsLoading(true);

    try {
      const requestBody: any = {
        prompt: userPrompt,
        language: language,
      };
      
      if (userImage) {
        requestBody.imageData = userImage;
      }
      
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 120000);
      
      try {
        const response = await apiRequest<GenerateRecipeResponse>('/api/recipes/generate', {
          method: 'POST',
          body: JSON.stringify(requestBody),
          headers: {
            'Content-Type': 'application/json',
          },
          signal: controller.signal,
        });
        
        clearTimeout(timeout);
        setProgress(100);

        const newRecipe: Recipe = {
          ...response.recipe,
          id: Date.now().toString(),
          image: response.generatedImageUrl || "",
          createdAt: new Date().toISOString(),
          isFavorite: false,
        };

        storage.recipes.save(newRecipe);

        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          type: 'assistant',
          content: language === 'ru' 
            ? `Готово! Я создал рецепт "${newRecipe.title}". Нажмите на карточку ниже, чтобы просмотреть полный рецепт.`
            : `Done! I created the recipe "${newRecipe.title}". Click the card below to view the full recipe.`,
          recipeId: newRecipe.id,
          timestamp: new Date().toISOString(),
        };
        setMessages(prev => [...prev, assistantMessage]);
        
        storage.chatHistory.save({
          id: assistantMessage.id,
          type: assistantMessage.type,
          content: assistantMessage.content,
          recipeId: newRecipe.id,
          timestamp: assistantMessage.timestamp,
        });

        toast({
          title: language === 'ru' ? 'Рецепт создан!' : 'Recipe created!',
          description: language === 'ru' 
            ? `"${newRecipe.title}" добавлен в каталог`
            : `"${newRecipe.title}" added to catalog`,
        });
      } catch (abortError: any) {
        clearTimeout(timeout);
        throw abortError;
      }
    } catch (error: any) {
      console.error('Error generating recipe:', error);
      setProgress(100);
      
      let errorText = language === 'ru' 
        ? 'Извините, произошла ошибка при создании рецепта. Попробуйте еще раз.'
        : 'Sorry, an error occurred while creating the recipe. Please try again.';
      
      if (error.name === 'AbortError') {
        errorText = language === 'ru'
          ? 'Время ожидания истекло. Попробуйте еще раз.'
          : 'Request timed out. Please try again.';
      } else if (error.message) {
        errorText = language === 'ru'
          ? `Ошибка: ${error.message}`
          : `Error: ${error.message}`;
      }
      
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: errorText,
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, errorMessage]);
      
      storage.chatHistory.save({
        id: errorMessage.id,
        type: errorMessage.type,
        content: errorMessage.content,
        timestamp: errorMessage.timestamp,
      });

      toast({
        title: language === 'ru' ? 'Ошибка' : 'Error',
        description: language === 'ru' 
          ? 'Не удалось создать рецепт'
          : 'Failed to create recipe',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto">
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="flex items-center justify-center h-full text-center">
            <div className="space-y-4">
              <ChefHat className="w-24 h-24 mx-auto text-primary" />
              <h2 className="text-2xl font-serif font-bold">{t('appTitle')}</h2>
              <p className="text-muted-foreground max-w-md">
                {t('typeMessage')}
              </p>
            </div>
          </div>
        )}

        {messages.map((message) => {
          let recipe: Recipe | null = null;
          if (message.recipeId) {
            if (!recipesCache.current.has(message.recipeId)) {
              recipesCache.current.set(message.recipeId, storage.recipes.getById(message.recipeId));
            }
            recipe = recipesCache.current.get(message.recipeId) || null;
          }
          
          return (
            <div
              key={message.id}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <Card className={`max-w-2xl p-4 ${message.type === 'user' ? 'bg-primary text-primary-foreground' : ''}`}>
                {message.image && (
                  <img
                    src={message.image}
                    alt="Uploaded"
                    className="rounded-md mb-2 max-w-xs"
                  />
                )}
                <p className="whitespace-pre-wrap">{message.content}</p>
                {recipe && (
                  <Link href={`/library/${recipe.id}`} data-testid={`link-recipe-${recipe.id}`}>
                    <div className="mt-4 p-3 rounded-md border bg-card hover-elevate active-elevate-2 cursor-pointer">
                      <img
                        src={recipe.image || placeholderImage}
                        alt={recipe.title}
                        className="rounded-md w-full mb-3 h-48 object-cover"
                      />
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <h3 className="font-serif text-lg font-bold mb-1">{recipe.title}</h3>
                          <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{recipe.description}</p>
                          <div className="flex gap-4 text-sm items-center">
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              <span>{recipe.cookingTime} {t('minutes')}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Users className="w-4 h-4" />
                              <span>{recipe.servings} {t('servings')}</span>
                            </div>
                          </div>
                        </div>
                        <ExternalLink className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                      </div>
                    </div>
                  </Link>
                )}
              </Card>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex justify-start">
            <Card className="max-w-2xl p-4 space-y-3">
              <div className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{t('generating')}</span>
              </div>
              <div className="space-y-2">
                <Progress value={progress} className="h-2" />
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{Math.round(progress)}%</span>
                  <span>
                    {language === 'ru' 
                      ? `~${timeRemaining} сек` 
                      : `~${timeRemaining} sec`}
                  </span>
                </div>
              </div>
            </Card>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="border-t bg-background p-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          {selectedImage && (
            <div className="relative inline-block">
              <img
                src={selectedImage}
                alt="Selected"
                className="h-20 rounded-md"
              />
              <Button
                type="button"
                size="icon"
                variant="destructive"
                className="absolute -top-2 -right-2 h-6 w-6"
                onClick={() => setSelectedImage(null)}
              >
                ×
              </Button>
            </div>
          )}

          <div className="flex gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageSelect}
            />
            <Button
              type="button"
              size="icon"
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              data-testid="button-attach-image"
            >
              <ImagePlus className="w-5 h-5" />
            </Button>
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('typeMessage')}
              className="flex-1 min-h-[60px] resize-none"
              data-testid="input-recipe-prompt"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e);
                }
              }}
            />
            <Button
              type="submit"
              size="icon"
              disabled={isLoading || (!input.trim() && !selectedImage)}
              data-testid="button-generate-recipe"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
