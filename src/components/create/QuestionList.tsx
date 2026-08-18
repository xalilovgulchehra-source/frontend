'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Question } from '@/types/game';

interface QuestionListProps {
  questions: Question[];
  onRemove: (id: string) => void;
  onEdit: (question: Question) => void;
}

export default function QuestionList({ questions, onRemove, onEdit }: QuestionListProps) {
  const getShapeEmoji = (shape: string) => {
    switch (shape) {
      case 'triangle': return '▲';
      case 'circle': return '●';
      case 'square': return '■';
      case 'diamond': return '◆';
    }
  };

  const getColorStyle = (color: string) => {
    switch (color) {
      case 'red': return 'text-quiz-red';
      case 'blue': return 'text-quiz-blue';
      case 'yellow': return 'text-quiz-yellow';
      case 'green': return 'text-quiz-green';
    }
  };

  if (questions.length === 0) {
    return (
      <div className="text-center py-12 text-white/30">
        <p className="text-lg">Hali savol qo'shilmagan</p>
        <p className="text-sm mt-2">Yuqoridagi formadan foydalaning</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-bold text-white">
          Savollar ({questions.length})
        </h3>
      </div>

      <AnimatePresence>
        {questions.map((question, index) => (
          <motion.div
            key={question.id}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
            transition={{ duration: 0.2 }}
            className="bg-quiz-card rounded-2xl p-4 border border-quiz-surface"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold text-quiz-purple bg-quiz-purple/20 px-2 py-1 rounded-lg">
                    #{index + 1}
                  </span>
                  <span className="text-xs text-white/40">{question.timeLimit}s</span>
                </div>

                <p className="text-white font-medium mb-3 truncate">{question.text}</p>

                <div className="grid grid-cols-2 gap-2">
                  {question.answers.map((answer, aIndex) => (
                    <div
                      key={aIndex}
                      className={`text-xs px-2 py-1 rounded-lg ${
                        answer.isCorrect
                          ? 'bg-quiz-green/20 text-quiz-green font-medium'
                          : 'bg-white/5 text-white/40'
                      }`}
                    >
                      <span className={getColorStyle(answer.color)}>
                        {getShapeEmoji(answer.shape)}
                      </span>{' '}
                      {answer.text}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-1 shrink-0">
                <button
                  onClick={() => onEdit(question)}
                  className="w-8 h-8 rounded-lg bg-quiz-surface text-white/50 hover:text-white hover:bg-quiz-purple/30 flex items-center justify-center text-sm transition-all"
                >
                  ✏️
                </button>
                <button
                  onClick={() => onRemove(question.id)}
                  className="w-8 h-8 rounded-lg bg-quiz-surface text-white/50 hover:text-quiz-red hover:bg-quiz-red/20 flex items-center justify-center text-sm transition-all"
                >
                  ✕
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
