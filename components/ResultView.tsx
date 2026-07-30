'use client';

import { useState } from 'react';
import Link from 'next/link';
import { QuizResult, Role, SkillsFramework } from '@/lib/types';
import SpiderChart from './SpiderChart';
import PDFExporter from './PDFExporter';

interface ResultViewProps {
  result: QuizResult;
  role: Role;
  framework: SkillsFramework;
}

export default function ResultView({ result, role, framework }: ResultViewProps) {
  const [expandedBlocks, setExpandedBlocks] = useState<Set<string>>(new Set());

  const levelNames = role.aggregation_rule.level_names;
  const overallLevelName = levelNames[result.overall_level] || `Nivel ${result.overall_level}`;

  const toggleBlock = (blockId: string) => {
    setExpandedBlocks((prev) => {
      const next = new Set(prev);
      if (next.has(blockId)) {
        next.delete(blockId);
      } else {
        next.add(blockId);
      }
      return next;
    });
  };

  const blockNames = Object.keys(role.blocks);
  const blockOrder = blockNames;

  return (
    <div className="min-h-screen bg-[#FAFAF8] p-6">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Text:wght@400;600;700&family=Inter:wght@400;500;600;700&display=swap');
      `}</style>

      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h1 style={{ fontFamily: "'Crimson Text', serif" }} className="text-6xl font-bold text-[#0F0F0F] mb-3">
            {role.name}
          </h1>
          <p className="text-lg text-[#666]">
            Tu evaluación de hard skills completada
          </p>
        </div>

        {/* Main Result */}
        <div className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Spider Chart - Hero */}
            <div className="flex flex-col items-center justify-center">
              <SpiderChart
                blockLevels={result.block_levels}
                blockNames={blockOrder}
                maxLevel={4}
              />
            </div>

            {/* Level & Info */}
            <div className="flex flex-col justify-center space-y-8">
              <div>
                <p className="text-xs font-bold text-[#00A8E8] uppercase tracking-widest mb-3">
                  Tu nivel actual
                </p>
                <h2 style={{ fontFamily: "'Crimson Text', serif" }} className="text-6xl font-bold text-[#0F0F0F]">
                  {overallLevelName}
                </h2>
              </div>

              <p className="text-base text-[#404040] leading-relaxed max-w-sm">
                Tu perfil refleja dominio en distintos áreas. Explora el desglose por bloque para identificar fortalezas y oportunidades de crecimiento.
              </p>

              {/* CTA */}
              <div className="flex gap-3 flex-col sm:flex-row pt-4">
                <PDFExporter result={result} role={role} />
                <Link
                  href="/"
                  className="px-6 py-3 rounded-lg bg-white border border-[#E5E3E0] text-[#0F0F0F] text-sm font-semibold hover:bg-[#FFFBF8] transition-colors text-center"
                >
                  Otra evaluación
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Block Breakdown */}
        <div className="border-t border-[#E5E3E0] pt-12">
          <h2 style={{ fontFamily: "'Crimson Text', serif" }} className="text-3xl font-bold text-[#0F0F0F] mb-8">
            Desglose por bloque
          </h2>

          <div className="space-y-3">
            {blockOrder.map((blockId) => {
              const block = role.blocks[blockId];
              const blockLevel = result.block_levels[blockId] || 1;
              const blockLevelName = levelNames[blockLevel] || `Nivel ${blockLevel}`;
              const isExpanded = expandedBlocks.has(blockId);

              const skillIds = Object.keys(block.skills);
              const skillsWithLevels = skillIds.map((skillId) => ({
                id: skillId,
                name: skillId,
                level: result.skill_levels[skillId] || 1,
              }));

              return (
                <div
                  key={blockId}
                  className="rounded-lg border border-[#E5E3E0] bg-white overflow-hidden hover:border-[#00A8E8] transition-colors"
                >
                  <button
                    onClick={() => toggleBlock(blockId)}
                    className="w-full px-6 py-4 flex items-center justify-between hover:bg-[#FFFBF8] transition-colors"
                  >
                    <div className="text-left">
                      <h3 style={{ fontFamily: "'Crimson Text', serif" }} className="text-lg font-bold text-[#0F0F0F] mb-1">
                        {blockId}
                      </h3>
                      <p className="text-sm text-[#666]">
                        Nivel: <span className="font-semibold text-[#00A8E8]">{blockLevelName}</span>
                      </p>
                    </div>

                    <div
                      className={`flex-shrink-0 w-6 h-6 flex items-center justify-center transition-transform ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    >
                      <svg className="w-5 h-5 text-[#00A8E8]" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="border-t border-[#E5E3E0] px-6 py-4 bg-[#FFFBF8] space-y-3">
                      {skillsWithLevels.map((skill) => {
                        const skillName = levelNames[skill.level] || `Nivel ${skill.level}`;
                        return (
                          <div key={skill.id} className="flex items-start justify-between py-2">
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-[#0F0F0F]">{skill.name}</p>
                              <p className="text-xs text-[#666] mt-1">
                                {block.skills[skill.id].description.substring(0, 80)}...
                              </p>
                            </div>
                            <div className="text-right flex-shrink-0 ml-4">
                              <span className="inline-block px-3 py-1.5 rounded-md text-xs font-bold bg-[#00A8E820] text-[#00A8E8] border border-[#00A8E840]">
                                {skillName}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
