'use client';

import { useState, useContext } from 'react';
import Link from 'next/link';
import { QuizResult, Role, SkillsFramework } from '@/lib/types';
import { AppContext } from '@/lib/context';
import { t } from '@/lib/i18n';
import SpiderChart from './SpiderChart';
import PDFExporter from './PDFExporter';

interface ResultViewProps {
  result: QuizResult;
  role: Role;
  framework: SkillsFramework;
}

export default function ResultView({ result, role }: ResultViewProps) {
  const context = useContext(AppContext);
  const lang = context?.lang || 'es';

  const [expandedBlocks, setExpandedBlocks] = useState<Set<string>>(new Set());

  const levelNames = role.aggregation_rule.level_names;
  const overallLevelName = levelNames[result.overall_level] || `${t('results.level', lang)} ${result.overall_level}`;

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

  const blockOrder = Object.keys(role.blocks);

  return (
    <div className="min-h-screen bg-[var(--bg)] p-6">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Text:wght@400;600;700&family=Inter:wght@400;500;600;700&display=swap');
      `}</style>

      <div className="max-w-5xl mx-auto pt-10">
        {/* Header */}
        <div className="mb-8">
          <h1 style={{ fontFamily: "'Crimson Text', serif" }} className="text-4xl font-bold text-[var(--text)] mb-1">
            {role.name}
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            {t('results.header', lang)}
          </p>
        </div>

        {/* Spider Chart - Hero Full Width */}
        <div className="mb-12 flex flex-col items-center justify-center">
          <SpiderChart
            blockLevels={result.block_levels}
            blockNames={blockOrder}
            maxLevel={4}
            animated={true}
          />
        </div>

        {/* Overall Level Badge */}
        <div className="mb-12 text-center">
          <p className="text-xs font-bold text-[var(--accent)] uppercase tracking-widest mb-2">
            {t('results.overall', lang)}
          </p>
          <p style={{ fontFamily: "'Crimson Text', serif" }} className="text-4xl font-bold text-[var(--text)]">
            {overallLevelName}
          </p>
          <p className="text-sm text-[var(--text-secondary)] mt-4 max-w-2xl mx-auto">
            {t('results.profile', lang)}
          </p>
        </div>

        {/* Block Breakdown - Main Section */}
        <div className="mb-12">
          <h2 style={{ fontFamily: "'Crimson Text', serif" }} className="text-3xl font-bold text-[var(--text)] mb-6">
            {t('results.breakdown', lang)}
          </h2>

          <div className="space-y-3">
            {blockOrder.map((blockId) => {
              const block = role.blocks[blockId];
              const blockLevel = result.block_levels[blockId] || 1;
              const blockLevelName = levelNames[blockLevel] || `${t('results.level', lang)} ${blockLevel}`;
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
                  className="rounded-lg border border-[var(--border)] bg-[var(--bg-alt)] overflow-hidden hover:border-[var(--accent)] transition-colors"
                >
                  <button
                    onClick={() => toggleBlock(blockId)}
                    className="w-full px-6 py-4 flex items-center justify-between transition-colors"
                  >
                    <div className="text-left">
                      <h3 style={{ fontFamily: "'Crimson Text', serif" }} className="text-lg font-bold text-[var(--text)] mb-1">
                        {blockId}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)]">
                        {t('results.level', lang)}: <span className="font-semibold text-[var(--accent)]">{blockLevelName}</span>
                      </p>
                    </div>

                    <div
                      className={`flex-shrink-0 w-6 h-6 flex items-center justify-center transition-transform ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    >
                      <svg className="w-5 h-5 text-[var(--accent)]" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="border-t border-[var(--border)] px-6 py-4 space-y-3">
                      {skillsWithLevels.map((skill) => {
                        const skillLevelName = levelNames[skill.level] || `${t('results.level', lang)} ${skill.level}`;
                        return (
                          <div key={skill.id} className="flex items-start justify-between py-2">
                            <div className="flex-1">
                              <p className="text-sm font-semibold text-[var(--text)]">{skill.name}</p>
                              <p className="text-xs text-[var(--text-secondary)] mt-1">
                                {block.skills[skill.id].description.substring(0, 80)}...
                              </p>
                            </div>
                            <div className="text-right flex-shrink-0 ml-4">
                              <span className="inline-block px-3 py-1.5 rounded-md text-xs font-bold bg-[#00A8E820] text-[var(--accent)] border border-[#00A8E840]">
                                {skillLevelName}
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

        {/* CTAs */}
        <div className="flex gap-3 flex-col sm:flex-row pt-4 pb-12 justify-center">
          <PDFExporter result={result} role={role} />
          <Link
            href="/"
            className="px-6 py-3 rounded-lg bg-[var(--bg-alt)] border border-[var(--border)] text-[var(--text)] text-sm font-semibold hover:border-[var(--accent)] transition-colors text-center"
          >
            {t('results.another', lang)}
          </Link>
        </div>
      </div>
    </div>
  );
}
