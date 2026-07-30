import { SkillsFramework } from './types';

// Importar JSON en build-time
import framework from '@/public/skills_framework.json';

/**
 * Devuelve el framework sincronamente.
 * El JSON se importa directamente en build-time.
 */
export async function loadFramework(): Promise<SkillsFramework> {
  return framework as unknown as SkillsFramework;
}

/**
 * No-op para compatibilidad.
 */
export function invalidateCache() {
  // No-op
}
