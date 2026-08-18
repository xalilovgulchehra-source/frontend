'use client';

import { motion } from 'framer-motion';

interface AnswerStatsProps {
  totalAnswered: number;
  totalPlayers: number;
}

export default function AnswerStats({ totalAnswered, totalPlayers }: AnswerStatsProps) {
  const percentage = totalPlayers > 0 ? (totalAnswered / totalPlayers) * 100 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center justify-center gap-4"
    >
      <div className="flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-quiz-green animate-pulse" />
        <span className="text-white/70 text-lg font-medium">
          Javob berganlar:
        </span>
        <span className="text-white font-bold text-2xl">
          {totalAnswered}
        </span>
        <span className="text-white/40">/ {totalPlayers}</span>
      </div>

      <div className="w-32 h-2 bg-quiz-card rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-quiz-green rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </motion.div>
  );
}
