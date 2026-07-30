import { SkillsFramework } from './types';

// Importar JSON en build-time (ambos idiomas)
import frameworkES from '@/public/skills_framework.json';
import frameworkEN from '@/public/skills_framework_en.json';

export type Language = 'es' | 'en';

/**
 * Devuelve el framework según el idioma.
 */
export async function loadFramework(lang: Language = 'es'): Promise<SkillsFramework> {
  const fw = lang === 'en' ? frameworkEN : frameworkES;
  return fw as unknown as SkillsFramework;
}

export function invalidateCache() {
  // No-op
}
