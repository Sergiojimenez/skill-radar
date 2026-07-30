'use client';

import { AppProvider } from '@/lib/context';
import LanguageThemeToggle from './LanguageThemeToggle';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      <LanguageThemeToggle />
      {children}
    </AppProvider>
  );
}
