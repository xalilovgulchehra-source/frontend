'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface PlayerFeedbackProps {
  show: boolean;
  correct: boolean;
  points: number;
  correctAnswer: string;
  onDismiss?: () => void;
}

export default function PlayerFeedback({
  show,
  correct,
  points,
  correctAnswer,
  onDismiss,
}: PlayerFeedbackProps) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: -50 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={onDismiss}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60"
          />

          <motion.div
            className={`relative max-w-sm w-full rounded-3xl p-8 text-center ${
              correct
                ? 'bg-gradient-to-br from-quiz-green to-emerald-600'
                : 'bg-gradient-to-br from-quiz-red to-red-600'
            }`}
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', damping: 15 }}
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', damping: 10, delay: 0.2 }}
              className="text-6xl mb-4"
            >
              {correct ? '🎉' : '😔'}
            </motion.div>

            <h2 className="text-3xl font-bold text-white mb-2">
              {correct ? 'To\'g\'ri!' : 'Noto\'g\'ri!'}
            </h2>

            {correct && points > 0 && (
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-xl text-white/90 mb-2"
              >
                +{points.toLocaleString()} ball
              </motion.p>
            )}

            {!correct && correctAnswer && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-white/80 text-sm"
              >
                To'g'ri javob: {correctAnswer}
              </motion.p>
            )}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-4 text-white/50 text-xs"
            >
              Davom etish uchun bosing
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
