'use client';

import { motion } from 'framer-motion';
import { AnswerShape, AnswerColor } from '@/types/game';
import { cn } from '@/lib/utils';

interface AnswerButtonProps {
  shape: AnswerShape;
  color: AnswerColor;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  selected?: boolean;
  showCorrect?: boolean;
  isCorrect?: boolean;
}

const shapePaths: Record<AnswerShape, string> = {
  triangle: 'M50 10 L90 85 L10 85 Z',
  circle: 'M50 10 A40 40 0 1 1 49.99 10 Z',
  square: 'M15 15 L85 15 L85 85 L15 85 Z',
  diamond: 'M50 10 L90 50 L50 90 L10 50 Z',
};

const colorStyles: Record<AnswerColor, string> = {
  red: 'bg-quiz-red hover:bg-red-600 active:bg-red-700',
  blue: 'bg-quiz-blue hover:bg-blue-600 active:bg-blue-700',
  yellow: 'bg-quiz-yellow hover:bg-yellow-500 active:bg-yellow-600',
  green: 'bg-quiz-green hover:bg-green-600 active:bg-green-700',
};

export default function AnswerButton({
  shape,
  color,
  label,
  onClick,
  disabled = false,
  selected = false,
  showCorrect = false,
  isCorrect = false,
}: AnswerButtonProps) {
  return (
    <motion.button
      whileTap={!disabled ? { scale: 0.9 } : {}}
      whileHover={!disabled ? { scale: 1.05 } : {}}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        'relative w-full aspect-square rounded-3xl flex flex-col items-center justify-center gap-3 text-white font-bold text-lg transition-all shadow-xl',
        colorStyles[color],
        disabled && 'opacity-40 cursor-not-allowed',
        selected && 'ring-4 ring-white ring-offset-4 ring-offset-quiz-dark',
        showCorrect && isCorrect && 'ring-4 ring-white scale-105',
        showCorrect && !isCorrect && selected && 'opacity-50'
      )}
    >
      <svg viewBox="0 0 100 100" className="w-12 h-12 md:w-16 md:h-16 fill-white">
        <path d={shapePaths[shape]} />
      </svg>
      <span className="text-sm md:text-base">{label}</span>

      {showCorrect && isCorrect && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute -top-2 -right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center text-quiz-green text-xl font-bold shadow-lg"
        >
          ✓
        </motion.div>
      )}
    </motion.button>
  );
}
