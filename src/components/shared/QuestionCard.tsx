'use client';

import { motion } from 'framer-motion';
import { Question } from '@/types/game';
import { cn } from '@/lib/utils';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  showAnswers?: boolean;
}

export default function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  showAnswers = false,
}: QuestionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full"
    >
      <div className="bg-gradient-card rounded-3xl p-6 md:p-8 border border-quiz-surface shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-white/50">
            Savol {questionNumber}/{totalQuestions}
          </span>
          <span className="text-sm font-medium text-quiz-purple bg-quiz-purple/20 px-3 py-1 rounded-full">
            {question.timeLimit}s
          </span>
        </div>

        <h2 className="text-xl md:text-2xl font-bold text-white mb-6 text-center leading-relaxed">
          {question.text}
        </h2>

        {showAnswers && (
          <div className="grid grid-cols-2 gap-3">
            {question.answers.map((answer, index) => (
              <div
                key={index}
                className={cn(
                  'rounded-xl p-4 text-center font-semibold transition-all',
                  answer.isCorrect
                    ? 'bg-quiz-green/20 border-2 border-quiz-green text-quiz-green'
                    : 'bg-white/5 border border-white/10 text-white/70'
                )}
              >
                <span className="text-lg">{answer.text}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
