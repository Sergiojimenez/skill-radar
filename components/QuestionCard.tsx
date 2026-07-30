'use client';

import { Question } from '@/lib/types';

interface QuestionCardProps {
  question: Question;
  selectedLevel?: number;
  onAnswer: (level: 1 | 2 | 3 | 4) => void;
  skillName?: string;
  skillDescription?: string;
}

const LEVEL_BADGES = ['Aprendizaje', 'Adopción', 'Maestría', 'Legacy'];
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
  skillDescription
}: QuestionCardProps) {
  return (
    <div className="space-y-6">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Text:wght@400;600;700&family=Inter:wght@400;500;600;700&display=swap');
      `}</style>

      {/* Skill Name + Description */}
      <div className="bg-[#F5F3F0] rounded-lg p-6 border border-[#E5E3E0]">
        <p className="text-xs font-bold text-[#00A8E8] uppercase tracking-wider mb-2">
          Evaluando
        </p>
        <h2 style={{ fontFamily: "'Crimson Text', serif" }} className="text-2xl font-bold text-[#0F0F0F] mb-2">
          {skillName || question.question}
        </h2>
        {skillDescription && (
          <p className="text-sm text-[#404040] leading-relaxed">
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
              className={`relative rounded-lg p-6 text-left transition-all duration-300 group border-2 ${
                isSelected
                  ? `border-[${color.accent}] bg-white shadow-md`
                  : 'border-[#E5E3E0] bg-white/50 hover:bg-white hover:border-[#00A8E8]'
              }`}
              style={{
                borderColor: isSelected ? color.accent : '#E5E3E0',
                backgroundColor: isSelected ? '#FFFFFF' : '#FFFBF8',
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
                {LEVEL_BADGES[level - 1]}
              </div>

              {/* Text */}
              <p className="text-sm text-[#404040] leading-relaxed group-hover:text-[#0F0F0F] transition-colors">
                {option.label}
              </p>

              {/* Selection indicator */}
              {isSelected && (
                <div
                  className="absolute top-4 right-4 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: color.accent }}
                >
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
