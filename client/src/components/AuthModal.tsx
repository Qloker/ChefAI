import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/contexts/LanguageContext';
import { useToast } from '@/hooks/use-toast';
import type { User } from '@shared/schema';

interface AuthModalProps {
  onClose: () => void;
  onLogin: (user: User) => void;
}

export function AuthModal({ onClose, onLogin }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { t, language } = useLanguage();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username.trim()) {
      toast({
        title: language === 'ru' ? 'Ошибка' : 'Error',
        description: language === 'ru' 
          ? 'Пожалуйста, введите имя пользователя'
          : 'Please enter a username',
        variant: 'destructive',
      });
      return;
    }

    const user: User = {
      id: Date.now().toString(),
      username: username.trim(),
      createdAt: new Date().toISOString(),
    };

    onLogin(user);
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-testid="modal-auth">
        <DialogHeader>
          <DialogTitle className="text-2xl font-serif">
            {isLogin ? t('welcomeBack') : t('createAccount')}
          </DialogTitle>
          <DialogDescription>
            {t('language') === 'ru'
              ? 'Это демо-версия. Введите любое имя пользователя.'
              : 'This is a demo. Enter any username.'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">{t('username')}</Label>
              <Input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                data-testid="input-username"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">{t('password')}</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                data-testid="input-password"
                placeholder={t('language') === 'ru' ? 'Любой пароль' : 'Any password'}
              />
            </div>
          </div>

          <Button type="submit" className="w-full" data-testid="button-submit">
            {isLogin ? t('login') : t('register')}
          </Button>

          <div className="text-center text-sm text-muted-foreground">
            {isLogin ? t('dontHaveAccount') : t('alreadyHaveAccount')}
            {' '}
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary hover:underline"
              data-testid="button-toggle-auth"
            >
              {isLogin ? t('register') : t('login')}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
