'use client';

import { useEffect, useState, useContext } from 'react';
import { useRouter } from 'next/navigation';
import { QuizResult, SkillsFramework } from '@/lib/types';
import { AppContext } from '@/lib/context';
import { t } from '@/lib/i18n';
import frameworkES from '@/public/skills_framework.json';
import frameworkEN from '@/public/skills_framework_en.json';
import ResultView from '@/components/ResultView';

export default function ResultadoPage() {
  const router = useRouter();
  const context = useContext(AppContext);
  const lang = context?.lang || 'es';

  const [result, setResult] = useState<QuizResult | null>(null);
  const [roleId, setRoleId] = useState<string | null>(null);
  const [quizLang, setQuizLang] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const savedResult = sessionStorage.getItem('lastResult');
    const savedRoleId = sessionStorage.getItem('lastRoleId');
    const savedLang = sessionStorage.getItem('lastLang');

    if (!savedResult || !savedRoleId) {
      setError('no-result');
      return;
    }

    try {
      setResult(JSON.parse(savedResult));
      setRoleId(savedRoleId);
      setQuizLang(savedLang);
    } catch {
      setError('load-error');
    }
  }, []);

  // The result's block/skill keys belong to the language active during the
  // quiz, so the framework must match that language, not the current toggle.
  const frameworkLang = quizLang || lang;
  const framework = (frameworkLang === 'en' ? frameworkEN : frameworkES) as unknown as SkillsFramework;

  if (error) {
    const message =
      error === 'no-result' ? t('results.no-result', lang) : t('common.load-error', lang);
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg)] p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[var(--text)] mb-4">{t('common.error', lang)}</h1>
          <p className="text-[var(--text-secondary)] mb-6">{message}</p>
          <button
            onClick={() => router.push('/')}
            className="px-6 py-2 bg-[var(--accent)] text-white rounded-lg hover:opacity-90 transition-all"
          >
            {t('common.back-home', lang)}
          </button>
        </div>
      </div>
    );
  }

  if (!result || !roleId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg)]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-[var(--accent)] mx-auto mb-4" />
          <p className="text-[var(--text-secondary)]">{t('results.loading', lang)}</p>
        </div>
      </div>
    );
  }

  const role = framework.roles[decodeURIComponent(roleId)];

  if (!role) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg)] p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[var(--text)] mb-4">{t('common.role-not-found', lang)}</h1>
          <button
            onClick={() => router.push('/')}
            className="px-6 py-2 bg-[var(--accent)] text-white rounded-lg hover:opacity-90 transition-all"
          >
            {t('common.back-home', lang)}
          </button>
        </div>
      </div>
    );
  }

  return <ResultView result={result} role={role} framework={framework} />;
}
