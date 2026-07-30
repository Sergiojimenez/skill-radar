'use client';

import { useContext } from 'react';
import { Question } from '@/lib/types';
import { AppContext } from '@/lib/context';
import { t } from '@/lib/i18n';

interface QuestionCardProps {
  question: Question;
  selectedLevel?: number;
  onAnswer: (level: 1 | 2 | 3 | 4) => void;
  skillName?: string;
  skillDescription?: string;
  isAnswered?: boolean;
  isTransitioning?: boolean;
}

const LEVEL_KEYS = ['level.aprendizaje', 'level.adopcion', 'level.maestria', 'level.legacy'];
const LEVEL_COLORS = {
  1: { accent: '#F59E0B', label: 'Fundamental' },
  2: { accent: '#00A8E8', label: 'Profundo' },
  3: { accent: '#A855F7', label: 'Experto' },
  4: { accent: '#10B981', label: 'Maestro' },
};

export default function QuestionCard({
  question,
  selectedLevel,
  onAnswer,
  skillName,
  skillDescription,
  isAnswered = false,
  isTransitioning = false
}: QuestionCardProps) {
  const context = useContext(AppContext);
  const lang = context?.lang || 'es';

  return (
    <div className={`space-y-6 transition-opacity duration-500 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Text:wght@400;600;700&family=Inter:wght@400;500;600;700&display=swap');

        @keyframes selectPulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }

        @keyframes checkmark {
          0% { opacity: 0; transform: scale(0.5); }
          100% { opacity: 1; transform: scale(1); }
        }

        .selected-answer {
          animation: selectPulse 0.4s ease-out;
        }

        .check-icon {
          animation: checkmark 0.5s ease-out 0.2s both;
        }
      `}</style>

      {/* Skill Name + Description */}
      <div className="bg-[var(--bg-alt)] rounded-lg p-6 border border-[var(--border)]">
        <p className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider mb-2">
          {t('quiz.evaluating', lang)}
        </p>
        <h2 style={{ fontFamily: "'Crimson Text', serif" }} className="text-2xl font-bold text-[var(--text)] mb-2">
          {skillName || question.question}
        </h2>
        {skillDescription && (
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
            {skillDescription}
          </p>
        )}
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
        {question.options.map((option, idx) => {
          const level = (idx + 1) as 1 | 2 | 3 | 4;
          const isSelected = selectedLevel === level;
          const color = LEVEL_COLORS[level];

          return (
            <button
              key={level}
              onClick={() => onAnswer(level)}
              disabled={isAnswered}
              className={`relative rounded-lg p-6 text-left transition-all duration-300 group border-2 ${
                isSelected
                  ? 'shadow-lg selected-answer'
                  : 'hover:border-[var(--accent)]'
              } ${isAnswered ? 'cursor-not-allowed opacity-75' : ''}`}
              style={{
                borderColor: isSelected ? color.accent : 'var(--border)',
                backgroundColor: 'var(--bg-alt)',
              }}
            >
              {/* Badge */}
              <div
                className="mb-3 inline-block px-3 py-1.5 rounded-md text-xs font-bold"
                style={{
                  backgroundColor: `${color.accent}20`,
                  color: color.accent,
                }}
              >
                {t(LEVEL_KEYS[level - 1], lang)}
              </div>

              {/* Text */}
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed group-hover:text-[var(--text)] transition-colors">
                {option.label}
              </p>

              {/* Selection indicator + checkmark */}
              {isSelected && (
                <div
                  className="absolute top-4 right-4 w-6 h-6 rounded-full flex items-center justify-center check-icon"
                  style={{ backgroundColor: color.accent }}
                >
                  <svg
                    className="w-4 h-4 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
