'use client';

import { useState, useCallback } from 'react';
import { Role, QuizState } from '@/lib/types';
import QuestionCard from './QuestionCard';
import ProgressBar from './ProgressBar';

interface QuizFlowProps {
  role: Role;
  onComplete: (answers: Record<number, number>) => void;
}

export default function QuizFlow({ role, onComplete }: QuizFlowProps) {
  const questions = role.questions;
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
    <div className="min-h-screen bg-[#FAFAF8] p-6">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Text:wght@400;600;700&family=Inter:wght@400;500;600;700&display=swap');
      `}</style>

      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-baseline justify-between mb-6">
            <h1 style={{ fontFamily: "'Crimson Text', serif" }} className="text-5xl font-bold text-[#0F0F0F]">
              {role.name}
            </h1>
            <span className="text-sm text-[#666] font-semibold">
              {currentIndex + 1} / {questions.length}
            </span>
          </div>
          <ProgressBar progress={progress} />
        </div>

        {/* Block indicator */}
        <div className="mb-8 p-4 rounded-lg bg-[#F5F3F0] border border-[#E5E3E0]">
          <span className="text-xs font-bold text-[#00A8E8] uppercase tracking-wider">
            Bloque: {currentQuestion.block_id}
          </span>
          {currentQuestion.type === 'cross_skill' && (
            <div className="mt-2 text-xs text-[#666]">
              Involucra múltiples skills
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
            className="px-6 py-2.5 rounded-lg bg-white border border-[#E5E3E0] text-[#0F0F0F] text-sm font-semibold hover:bg-[#FFFBF8] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            ← Anterior
          </button>

          <div className="flex-1" />

          <div className="text-sm text-[#666] font-semibold">
            {Object.keys(answers).length} de {questions.length} respondidas
          </div>
        </div>
      </div>
    </div>
  );
}
