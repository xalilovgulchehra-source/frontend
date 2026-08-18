'use client';

import { motion } from 'framer-motion';
import { Question } from '@/types/game';
import { cn } from '@/lib/utils';

interface QuestionDisplayProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
}

const colorMap = {
  red: 'bg-quiz-red',
  blue: 'bg-quiz-blue',
  yellow: 'bg-quiz-yellow',
  green: 'bg-quiz-green',
};

const shapeEmoji = {
  triangle: '▲',
  circle: '●',
  square: '■',
  diamond: '◆',
};

export default function QuestionDisplay({
  question,
  questionNumber,
  totalQuestions,
}: QuestionDisplayProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      className="w-full"
    >
      <div className="bg-gradient-card rounded-3xl p-8 border border-quiz-surface shadow-2xl">
        <div className="text-center mb-6">
          <span className="text-sm font-medium text-white/40">
            Savol {questionNumber}/{totalQuestions}
          </span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-8 leading-relaxed">
          {question.text}
        </h2>

        <div className="grid grid-cols-2 gap-4">
          {question.answers.map((answer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                'rounded-2xl p-6 text-center',
                colorMap[answer.color],
                'shadow-lg'
              )}
            >
              <div className="text-3xl mb-2 text-white">
                {shapeEmoji[answer.shape]}
              </div>
              <p className="text-white font-bold text-xl">{answer.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
