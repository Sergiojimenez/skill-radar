'use client';

import { useEffect, useState } from 'react';
import { useApp } from './context';
import { SkillsFramework } from './types';
import frameworkES from '@/public/skills_framework.json';
import frameworkEN from '@/public/skills_framework_en.json';

export function useFramework(): SkillsFramework {
  const { lang } = useApp();
  const fw = lang === 'en' ? frameworkEN : frameworkES;
  return fw as unknown as SkillsFramework;
}
