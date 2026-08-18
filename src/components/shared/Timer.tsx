'use client';

import { useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface TimerProps {
  timeRemaining: number;
  timeLimit: number;
  onTick?: (time: number) => void;
  onComplete?: () => void;
  size?: 'sm' | 'md' | 'lg';
  showBar?: boolean;
}

export default function Timer({
  timeRemaining,
  timeLimit,
  onTick,
  onComplete,
  size = 'md',
  showBar = true,
}: TimerProps) {
  const progress = (timeRemaining / timeLimit) * 100;

  const getTimerColor = useCallback(() => {
    if (timeRemaining <= 5) return 'text-quiz-red';
    if (timeRemaining <= 10) return 'text-quiz-orange';
    return 'text-white';
  }, [timeRemaining]);

  const getBarColor = useCallback(() => {
    if (timeRemaining <= 5) return 'bg-quiz-red';
    if (timeRemaining <= 10) return 'bg-quiz-orange';
    return 'bg-quiz-green';
  }, [timeRemaining]);

  const sizeStyles = {
    sm: 'text-2xl w-12 h-12',
    md: 'text-4xl w-20 h-20',
    lg: 'text-6xl w-32 h-32',
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <motion.div
        className={cn(
          'flex items-center justify-center font-bold rounded-full border-4 border-white/20',
          sizeStyles[size],
          getTimerColor()
        )}
        animate={
          timeRemaining <= 5
            ? { scale: [1, 1.1, 1], borderColor: ['rgba(235,87,87,0.3)', 'rgba(235,87,87,0.8)', 'rgba(235,87,87,0.3)'] }
            : {}
        }
        transition={{ duration: 0.5, repeat: timeRemaining <= 5 ? Infinity : 0 }}
      >
        {timeRemaining}
      </motion.div>

      {showBar && (
        <div className="w-full max-w-xs h-2 bg-quiz-card rounded-full overflow-hidden">
          <motion.div
            className={cn('h-full rounded-full', getBarColor())}
            initial={{ width: '100%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: 'linear' }}
          />
        </div>
      )}
    </div>
  );
}
