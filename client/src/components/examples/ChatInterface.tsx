import { ChatInterface } from '../ChatInterface';
import { LanguageProvider } from '@/contexts/LanguageContext';

export default function ChatInterfaceExample() {
  return (
    <div className="h-screen">
      <LanguageProvider>
        <ChatInterface />
      </LanguageProvider>
    </div>
  );
}
