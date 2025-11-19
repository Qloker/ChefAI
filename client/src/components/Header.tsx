import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Moon, Sun, Globe, Heart, Library, MessageSquare, LogIn, LogOut, ChefHat } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useState, useEffect } from 'react';
import { AuthModal } from '@/components/AuthModal';
import { storage } from '@/lib/storage';
import type { User } from '@shared/schema';

export function Header() {
  const [location] = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState<string>('');

  useEffect(() => {
    const checkAuth = () => {
      const user = storage.user.get();
      if (user) {
        setIsLoggedIn(true);
        setUsername(user.username);
      }
    };

    checkAuth();
    window.addEventListener('storage', checkAuth);
    window.addEventListener('auth-changed', checkAuth);

    return () => {
      window.removeEventListener('storage', checkAuth);
      window.removeEventListener('auth-changed', checkAuth);
    };
  }, []);

  const toggleLanguage = () => {
    setLanguage(language === 'ru' ? 'en' : 'ru');
  };

  const handleLogin = (user: User) => {
    storage.user.save(user);
    setIsLoggedIn(true);
    setUsername(user.username);
    setShowAuthModal(false);
    window.dispatchEvent(new Event('auth-changed'));
  };

  const handleLogout = () => {
    storage.user.clear();
    setIsLoggedIn(false);
    setUsername('');
    window.dispatchEvent(new Event('auth-changed'));
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between gap-4 px-4">
          <Link href="/" className="flex items-center gap-2 hover-elevate rounded-md px-3 py-2">
            <ChefHat className="w-7 h-7 text-primary" />
            <span className="font-serif text-2xl font-bold hidden sm:inline">{t('appTitle')}</span>
          </Link>

          <nav className="hidden md:flex items-center gap-2">
            <Link href="/">
              <Button
                variant={location === '/' ? 'secondary' : 'ghost'}
                size="default"
                data-testid="link-chat"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                {t('chat')}
              </Button>
            </Link>
            <Link href="/library">
              <Button
                variant={location === '/library' ? 'secondary' : 'ghost'}
                size="default"
                data-testid="link-library"
              >
                <Library className="w-4 h-4 mr-2" />
                {t('library')}
              </Button>
            </Link>
            <Link href="/favorites">
              <Button
                variant={location === '/favorites' ? 'secondary' : 'ghost'}
                size="default"
                data-testid="link-favorites"
              >
                <Heart className="w-4 h-4 mr-2" />
                {t('favorites')}
              </Button>
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleLanguage}
              data-testid="button-language-toggle"
            >
              <Globe className="w-5 h-5" />
              <span className="sr-only">Toggle language</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              data-testid="button-theme-toggle"
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
              <span className="sr-only">Toggle theme</span>
            </Button>
            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground hidden md:inline">
                  {username}
                </span>
                <Button
                  variant="ghost"
                  onClick={handleLogout}
                  data-testid="button-logout"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  <span className="hidden sm:inline">{t('logout')}</span>
                </Button>
              </div>
            ) : (
              <Button
                variant="default"
                onClick={() => setShowAuthModal(true)}
                data-testid="button-login"
              >
                <LogIn className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">{t('login')}</span>
              </Button>
            )}
          </div>
        </div>

        <nav className="md:hidden border-t">
          <div className="container flex items-center justify-around px-2 py-2">
            <Link href="/">
              <Button
                variant={location === '/' ? 'secondary' : 'ghost'}
                size="sm"
                data-testid="link-chat-mobile"
              >
                <MessageSquare className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/library">
              <Button
                variant={location === '/library' ? 'secondary' : 'ghost'}
                size="sm"
                data-testid="link-library-mobile"
              >
                <Library className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="/favorites">
              <Button
                variant={location === '/favorites' ? 'secondary' : 'ghost'}
                size="sm"
                data-testid="link-favorites-mobile"
              >
                <Heart className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </nav>
      </header>

      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onLogin={handleLogin}
        />
      )}
    </>
  );
}
