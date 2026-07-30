'use client';

import { Question } from '@/lib/types';

interface QuestionCardProps {
  question: Question;
  selectedLevel?: number;
  onAnswer: (level: 1 | 2 | 3 | 4) => void;
}

const LEVEL_COLORS = {
  1: 'from-orange-500/20 to-orange-600/10 border-orange-500/50',
  2: 'from-blue-500/20 to-blue-600/10 border-blue-500/50',
  3: 'from-purple-500/20 to-purple-600/10 border-purple-500/50',
  4: 'from-pink-500/20 to-pink-600/10 border-pink-500/50',
};

const LEVEL_BADGES = ['Aprendizaje', 'Adopción', 'Maestría', 'Legacy'];

export default function QuestionCard({ question, selectedLevel, onAnswer }: QuestionCardProps) {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white/5 border border-white/10 p-8">
        <h2 className="text-2xl font-bold text-white mb-2">{question.question}</h2>
        {question.type === 'cross_skill' && question.cross_skills && (
          <div className="mt-3 flex flex-wrap gap-2">
            {question.cross_skills.map((skill) => (
              <span
                key={skill}
                className="text-xs px-2 py-1 rounded-full bg-purple-500/30 text-purple-200 border border-purple-500/50"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {question.options.map((option, idx) => {
          const level = (idx + 1) as 1 | 2 | 3 | 4;
          const isSelected = selectedLevel === level;

          return (
            <button
              key={level}
              onClick={() => onAnswer(level)}
              className={`relative overflow-hidden rounded-xl border-2 p-6 text-left transition-all duration-200 group ${
                isSelected
                  ? `border-white/50 bg-white/10 ring-2 ring-purple-500/50 shadow-lg shadow-purple-500/20`
                  : `border-white/20 bg-gradient-to-br ${LEVEL_COLORS[level]} hover:border-white/40`
              }`}
            >
              {/* Badge */}
              <div className="mb-3 inline-block px-2 py-1 rounded-full bg-white/10 border border-white/20">
                <span className="text-xs font-bold text-purple-300">{LEVEL_BADGES[level - 1]}</span>
              </div>

              {/* Text */}
              <p className="text-sm text-gray-200 leading-relaxed group-hover:text-white transition-colors">
                {option.label}
              </p>

              {/* Selection indicator */}
              {isSelected && (
                <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-purple-500 flex items-center justify-center">
                  <svg
                    className="w-3 h-3 text-white"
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
