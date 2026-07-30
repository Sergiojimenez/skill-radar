'use client';

import { useContext } from 'react';
import { AppContext } from '@/lib/context';

export default function LanguageThemeToggle() {
  const context = useContext(AppContext);

  if (!context) return null;

  const { lang, setLang, theme, setTheme } = context;

  return (
    <div className="fixed top-6 right-6 z-50 flex gap-3">
      {/* Language toggle */}
      <button
        onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
        className="px-3 py-1.5 rounded-lg bg-[var(--bg-alt)] border border-[var(--border)] text-sm font-semibold text-[var(--text)] hover:bg-[var(--border)] transition-colors"
      >
        {lang === 'es' ? '🇬🇧 EN' : '🇪🇸 ES'}
      </button>

      {/* Theme toggle */}
      <button
        onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        className="px-3 py-1.5 rounded-lg bg-[var(--bg-alt)] border border-[var(--border)] text-sm font-semibold text-[var(--text)] hover:bg-[var(--border)] transition-colors"
      >
        {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
      </button>
    </div>
  );
}
