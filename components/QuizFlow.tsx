'use client';

import { useState, useCallback, useContext } from 'react';
import { Role } from '@/lib/types';
import { AppContext } from '@/lib/context';
import { t } from '@/lib/i18n';
import QuestionCard from './QuestionCard';
import ProgressBar from './ProgressBar';

interface QuizFlowProps {
  role: Role;
  roleId: string;
  onComplete: (answers: Record<number, number>) => void;
}

export default function QuizFlow({ role, roleId, onComplete }: QuizFlowProps) {
  const context = useContext(AppContext);
  const lang = context?.lang || 'es';

  // Load questions from localStorage if available, else use framework defaults.
  // Storage is namespaced per language so admin edits don't leak across languages.
  const getQuestions = () => {
    if (typeof window === 'undefined') return role.questions;
    const storageKey = `questions_${roleId}_${lang}`;
    const stored = localStorage.getItem(storageKey);
    return stored ? JSON.parse(stored) : role.questions;
  };

  const questions = getQuestions();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isTransitioning, setIsTransitioning] = useState(false);

  const currentQuestion = questions[currentIndex];
  const progress = (currentIndex + 1) / questions.length;

  // Get skill description from framework
  const getSkillInfo = () => {
    if (!currentQuestion.skill_id) return { name: '', description: '' };
    const block = role.blocks[currentQuestion.block_id];
    if (!block) return { name: '', description: '' };
    const skill = block.skills[currentQuestion.skill_id];
    if (!skill) return { name: '', description: '' };
    return { name: currentQuestion.skill_id, description: skill.description };
  };

  const { name: skillName, description: skillDescription } = getSkillInfo();

  const handleAnswer = useCallback(
    (level: 1 | 2 | 3 | 4) => {
      const newAnswers = {
        ...answers,
        [currentQuestion.id]: level,
      };
      setAnswers(newAnswers);

      // Trigger transition animation
      setIsTransitioning(true);
      setTimeout(() => {
        if (currentIndex < questions.length - 1) {
          setCurrentIndex(currentIndex + 1);
        } else {
          onComplete(newAnswers);
        }
        setIsTransitioning(false);
      }, 500); // Match fade duration
    },
    [currentIndex, currentQuestion, questions.length, answers, onComplete]
  );

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  }, [currentIndex]);

  return (
    <div className="min-h-screen bg-[var(--bg)] p-6">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Text:wght@400;600;700&family=Inter:wght@400;500;600;700&display=swap');
      `}</style>

      <div className="max-w-3xl mx-auto pt-10">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-baseline justify-between mb-6">
            <h1 style={{ fontFamily: "'Crimson Text', serif" }} className="text-4xl font-bold text-[var(--text)]">
              {role.name}
            </h1>
            <span className="text-xs text-[var(--text-tertiary)] font-semibold">
              {currentIndex + 1} / {questions.length}
            </span>
          </div>
          <ProgressBar progress={progress} />
        </div>

        {/* Block indicator */}
        <div className="mb-8 p-4 rounded-lg bg-[var(--bg-alt)] border border-[var(--border)]">
          <span className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider">
            {t('quiz.block', lang)}: {currentQuestion.block_id}
          </span>
          {currentQuestion.type === 'cross_skill' && (
            <div className="mt-2 text-xs text-[var(--text-secondary)]">
              {t('quiz.cross-skill', lang)}
            </div>
          )}
        </div>

        {/* Question */}
        <QuestionCard
          question={currentQuestion}
          selectedLevel={answers[currentQuestion.id]}
          onAnswer={handleAnswer}
          skillName={skillName}
          skillDescription={skillDescription}
          isAnswered={answers[currentQuestion.id] !== undefined}
          isTransitioning={isTransitioning}
        />

        {/* Navigation */}
        <div className="mt-12 flex gap-4 items-center">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="px-6 py-2.5 rounded-lg bg-[var(--bg-alt)] border border-[var(--border)] text-[var(--text)] text-sm font-semibold hover:border-[var(--accent)] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            {t('quiz.prev', lang)}
          </button>

          <div className="flex-1" />

          <div className="text-sm text-[var(--text-secondary)] font-semibold">
            {Object.keys(answers).length} {t('quiz.of', lang)} {questions.length} {t('quiz.answered', lang)}
          </div>
        </div>
      </div>
    </div>
  );
}
