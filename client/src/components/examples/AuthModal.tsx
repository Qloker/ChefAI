import { AuthModal } from '../AuthModal';
import { LanguageProvider } from '@/contexts/LanguageContext';

export default function AuthModalExample() {
  return (
    <LanguageProvider>
      <AuthModal onClose={() => console.log('Close modal')} onLogin={() => console.log('Login success')} />
    </LanguageProvider>
  );
}
