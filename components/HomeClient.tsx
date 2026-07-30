'use client';

import { SkillsFramework } from '@/lib/types';
import RoleSelectorContent from './RoleSelectorContent';

interface HomeClientProps {
  framework: SkillsFramework;
}

export default function HomeClient({ framework }: HomeClientProps) {
  return <RoleSelectorContent initialFramework={framework} />;
}
