'use client';

import Link from 'next/link';
import { SkillsFramework } from '@/lib/types';

export interface RoleSelectorProps {
  framework: SkillsFramework;
}

const roleColors: Record<string, { border: string; bg: string; hover: string }> = {
  'Product Design': { border: 'border-l-4 border-l-[#FF6B35]', bg: 'bg-white/40', hover: 'hover:bg-white/50' },
  'Vídeo y Motion': { border: 'border-l-4 border-l-[#00A8E8]', bg: 'bg-white/35', hover: 'hover:bg-white/45' },
  'Creativo y ASO': { border: 'border-l-4 border-l-[#F59E0B]', bg: 'bg-white/35', hover: 'hover:bg-white/45' },
  'Design Manager': { border: 'border-l-4 border-l-[#A855F7]', bg: 'bg-white/35', hover: 'hover:bg-white/45' },
};

export default function RoleSelector({ framework }: RoleSelectorProps) {
  const roles = Object.keys(framework.roles);

  return (
    <div className="min-h-screen bg-[#FAFAF8] flex flex-col items-center justify-center p-8">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Text:wght@400;600;700&family=Inter:wght@400;500;600;700&display=swap');

        * {
          font-family: 'Inter', system-ui, sans-serif;
        }
        h1, h2, h3, h4, h5, h6 {
          font-family: 'Crimson Text', Georgia, serif;
        }
      `}</style>

      <div className="max-w-5xl w-full">
        {/* Header */}
        <div className="mb-24">
          <h1 className="text-7xl font-bold text-[#0F0F0F] mb-6 tracking-tight">
            Skill<br />Radar
          </h1>
          <p className="text-lg text-[#404040] max-w-2xl leading-relaxed font-normal">
            Descubre tu posición en hard skills de diseño. Responde preguntas sobre tu día a día y visualiza dónde destacas.
          </p>
        </div>

        {/* Role Grid - Asymmetric */}
        <div className="space-y-6 mb-20">
          {roles.map((roleId, idx) => {
            const role = framework.roles[roleId];
            const colors = roleColors[role.name] || roleColors['Product Design'];
            const isEven = idx % 2 === 0;

            return (
              <Link
                key={roleId}
                href={`/quiz/${encodeURIComponent(roleId)}`}
                className={`group block ${colors.border} ${colors.bg} ${colors.hover} rounded-lg p-8 transition-all duration-200 hover:shadow-sm ${isEven ? 'max-w-2xl' : 'max-w-2xl ml-auto'}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <h2 className="text-3xl font-bold text-[#0F0F0F]">
                    {role.name}
                  </h2>
                  <span className="text-xs font-semibold text-[#666] uppercase tracking-wider">
                    Comenzar →
                  </span>
                </div>

                <div className="flex gap-12 mb-0">
                  <div>
                    <p className="text-sm text-[#666] mb-1">Bloques</p>
                    <p className="text-2xl font-bold text-[#0F0F0F]">
                      {Object.keys(role.blocks).length}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-[#666] mb-1">Hard Skills</p>
                    <p className="text-2xl font-bold text-[#0F0F0F]">
                      {Object.values(role.blocks).reduce((acc, b) => acc + Object.keys(b.skills).length, 0)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-[#666] mb-1">Preguntas</p>
                    <p className="text-2xl font-bold text-[#0F0F0F]">
                      {role.questions.length}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="border-t border-[#E5E3E0] pt-12 pb-8">
          <p className="text-sm text-[#666] mb-3">
            Basado en <span className="font-semibold text-[#0F0F0F]">Career Path 2026</span> — framework de hard skills agnóstico.
          </p>
          <Link href="/admin" className="text-sm text-[#FF6B35] hover:text-[#E55A25] font-semibold transition-colors">
            Editor de contenido →
          </Link>
        </div>
      </div>
    </div>
  );
}
