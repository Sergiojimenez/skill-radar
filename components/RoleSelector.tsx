'use client';

import Link from 'next/link';
import { SkillsFramework } from '@/lib/types';

export interface RoleSelectorProps {
  framework: SkillsFramework;
}

export default function RoleSelector({ framework }: RoleSelectorProps) {
  const roles = Object.keys(framework.roles);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col items-center justify-center p-6">
      <div className="max-w-4xl w-full">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-6xl font-black text-white mb-4">Skill Radar</h1>
          <p className="text-xl text-purple-200 max-w-2xl mx-auto">
            Descubre tu posición en hard skills de diseño. Responde preguntas sobre tu día a día y
            visualiza dónde destacas.
          </p>
        </div>

        {/* Role Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {roles.map((roleId) => {
            const role = framework.roles[roleId];
            return (
              <Link
                key={roleId}
                href={`/quiz/${encodeURIComponent(roleId)}`}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/20 p-8 hover:border-white/40 transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20"
              >
                {/* Animated gradient background on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 via-pink-500 to-purple-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />

                <div className="relative z-10">
                  <h2 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors">
                    {role.name}
                  </h2>

                  <div className="space-y-2 mb-6">
                    <p className="text-sm text-gray-300">
                      <span className="font-semibold text-purple-300">
                        {Object.keys(role.blocks).length}
                      </span>{' '}
                      Bloques de competencia
                    </p>
                    <p className="text-sm text-gray-300">
                      <span className="font-semibold text-purple-300">
                        {Object.values(role.blocks).reduce((acc, b) => acc + Object.keys(b.skills).length, 0)}
                      </span>{' '}
                      Hard skills a evaluar
                    </p>
                    <p className="text-sm text-gray-300">
                      <span className="font-semibold text-purple-300">{role.questions.length}</span>{' '}
                      Preguntas
                    </p>
                  </div>

                  <div className="flex items-center text-purple-300 text-sm font-semibold group-hover:translate-x-2 transition-transform">
                    Comenzar evaluación <span className="ml-2">→</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="text-center text-sm text-gray-400 border-t border-white/10 pt-8">
          <p>
            Basado en <span className="font-semibold">Career Path 2026</span> — marco de hard skills agnóstico.
          </p>
          <p className="mt-2">
            <Link href="/admin" className="text-purple-400 hover:text-purple-300 underline">
              Editor de contenido
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
