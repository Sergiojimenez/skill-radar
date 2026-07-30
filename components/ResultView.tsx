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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-black text-white mb-4">{role.name}</h1>
          <p className="text-lg text-gray-300">
            Tu evaluación de hard skills completada
          </p>
        </div>

        {/* Main Result Card */}
        <div className="rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/30 p-10 mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Spider Chart */}
            <div className="flex flex-col items-center justify-center">
              <SpiderChart
                blockLevels={result.block_levels}
                blockNames={blockOrder}
                maxLevel={4}
              />
            </div>

            {/* Overall Level Badge */}
            <div className="flex flex-col justify-center items-center lg:items-start space-y-6">
              <div>
                <p className="text-sm font-semibold text-purple-300 uppercase tracking-wider mb-2">
                  Tu nivel actual
                </p>
                <div className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400">
                  {overallLevelName}
                </div>
              </div>

              <p className="text-gray-300 max-w-sm">
                Tu perfil refleja dominio en distintos áreas. Explora el desglose por bloque para
                identificar fortalezas y oportunidades de crecimiento.
              </p>

              {/* CTA */}
              <div className="flex gap-3 flex-col sm:flex-row">
                <PDFExporter result={result} role={role} />
                <Link
                  href="/"
                  className="px-6 py-3 rounded-lg bg-white/10 border border-white/30 text-white text-sm font-semibold hover:bg-white/20 transition-all text-center"
                >
                  Otra evaluación
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Block Details */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white mb-6">Desglose por bloque</h2>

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
                className="rounded-xl border border-white/10 bg-white/5 overflow-hidden hover:border-white/20 transition-all"
              >
                {/* Block header (clickable) */}
                <button
                  onClick={() => toggleBlock(blockId)}
                  className="w-full px-6 py-4 flex items-center justify-between hover:bg-white/5 transition-colors"
                >
                  <div className="text-left">
                    <h3 className="text-lg font-bold text-white mb-1">{blockId}</h3>
                    <p className="text-sm text-purple-300">
                      Nivel: <span className="font-semibold">{blockLevelName}</span>
                    </p>
                  </div>

                  <div
                    className={`flex-shrink-0 w-6 h-6 flex items-center justify-center transition-transform ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                  >
                    <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </button>

                {/* Skills list (expandable) */}
                {isExpanded && (
                  <div className="border-t border-white/10 px-6 py-4 bg-black/20 space-y-3">
                    {skillsWithLevels.map((skill) => {
                      const skillName = levelNames[skill.level] || `Nivel ${skill.level}`;
                      return (
                        <div key={skill.id} className="flex items-start justify-between py-2">
                          <div>
                            <p className="text-sm font-semibold text-gray-200">{skill.name}</p>
                            <p className="text-xs text-gray-400 mt-1">
                              {block.skills[skill.id].description.substring(0, 80)}...
                            </p>
                          </div>
                          <div className="text-right flex-shrink-0 ml-4">
                            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-purple-500/30 text-purple-200 border border-purple-500/50">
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
  );
}
