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

  const currentQuestion = questions[currentIndex];
  const progress = (currentIndex + 1) / questions.length;

  const handleAnswer = useCallback(
    (level: 1 | 2 | 3 | 4) => {
      setAnswers((prev) => ({
        ...prev,
        [currentQuestion.id]: level,
      }));

      // Auto-advance
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        // Quiz complete
        onComplete(answers);
      }
    },
    [currentIndex, currentQuestion, questions.length, answers, onComplete]
  );

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  }, [currentIndex]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-baseline justify-between mb-4">
            <h1 className="text-3xl font-black text-white">{role.name}</h1>
            <span className="text-sm text-gray-400">
              Pregunta {currentIndex + 1} de {questions.length}
            </span>
          </div>
          <ProgressBar progress={progress} />
        </div>

        {/* Current block indicator */}
        <div className="mb-8 p-4 rounded-lg bg-white/5 border border-white/10">
          <span className="text-xs font-semibold text-purple-300 uppercase tracking-wider">
            Bloque: {currentQuestion.block_id}
          </span>
          {currentQuestion.type === 'cross_skill' && (
            <div className="mt-2 text-xs text-gray-400">
              <span>Involucra múltiples skills</span>
            </div>
          )}
        </div>

        {/* Question */}
        <QuestionCard
          question={currentQuestion}
          selectedLevel={answers[currentQuestion.id]}
          onAnswer={handleAnswer}
        />

        {/* Navigation */}
        <div className="mt-12 flex gap-4">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="px-6 py-2 rounded-lg bg-white/10 text-white text-sm font-semibold hover:bg-white/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          >
            ← Anterior
          </button>

          <div className="flex-1" />

          <div className="text-sm text-gray-400">
            {Object.keys(answers).length} de {questions.length} respondidas
          </div>
        </div>
      </div>
    </div>
  );
}
