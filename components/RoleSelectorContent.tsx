'use client';

import { useContext, useMemo, useEffect, useState } from 'react';
import { SkillsFramework } from '@/lib/types';
import { AppContext } from '@/lib/context';
import frameworkES from '@/public/skills_framework.json';
import frameworkEN from '@/public/skills_framework_en.json';
import RoleSelector from './RoleSelector';

interface RoleSelectorContentProps {
  initialFramework: SkillsFramework;
}

export default function RoleSelectorContent({ initialFramework }: RoleSelectorContentProps) {
  const context = useContext(AppContext);
  const lang = context?.lang || 'es';
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const framework = useMemo(() => {
    const fw = lang === 'en' ? frameworkEN : frameworkES;
    return fw as unknown as SkillsFramework;
  }, [lang]);

  // Force remount when language changes
  return mounted ? <RoleSelector key={`${lang}-selector`} framework={framework} /> : null;
}
