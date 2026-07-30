'use client';

import { useRouter, useParams } from 'next/navigation';
import { useContext } from 'react';
import { computeQuizResult } from '@/lib/scoring';
import { SkillsFramework } from '@/lib/types';
import { AppContext } from '@/lib/context';
import { t } from '@/lib/i18n';
import frameworkES from '@/public/skills_framework.json';
import frameworkEN from '@/public/skills_framework_en.json';
import QuizFlow from '@/components/QuizFlow';

export default function QuizPage() {
  const router = useRouter();
  const params = useParams();
  const roleId = params.role as string;

  const context = useContext(AppContext);
  const lang = context?.lang || 'es';

  const framework = (lang === 'en' ? frameworkEN : frameworkES) as unknown as SkillsFramework;
  const role = framework.roles[decodeURIComponent(roleId)];

  if (!role) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg)] p-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-[var(--text)] mb-4">{t('common.role-not-found', lang)}</h1>
          <p className="text-[var(--text-secondary)] mb-6">{t('common.role-missing', lang)}</p>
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

  const handleQuizComplete = (answers: Record<number, number>) => {
    const result = computeQuizResult(role, answers);
    sessionStorage.setItem('lastResult', JSON.stringify(result));
    sessionStorage.setItem('lastRoleId', roleId);
    sessionStorage.setItem('lastLang', lang);
    router.push('/resultado');
  };

  return (
    <QuizFlow
      role={role}
      roleId={decodeURIComponent(roleId)}
      onComplete={handleQuizComplete}
    />
  );
}
