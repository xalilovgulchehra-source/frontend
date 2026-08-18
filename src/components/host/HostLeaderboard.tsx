'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Player } from '@/types/game';
import PlayerAvatar from '@/components/shared/PlayerAvatar';

interface HostLeaderboardProps {
  players: Player[];
}

export default function HostLeaderboard({ players }: HostLeaderboardProps) {
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score).slice(0, 10);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full"
    >
      <h3 className="text-xl font-bold text-white mb-4 text-center">Reyting</h3>
      <div className="space-y-2">
        <AnimatePresence>
          {sortedPlayers.map((player, index) => (
            <motion.div
              key={player.id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="flex items-center gap-3 bg-quiz-card/50 rounded-xl p-3 border border-quiz-surface/50"
            >
              <span className="text-lg font-bold w-8 text-center text-white/60">
                {index < 3 ? ['🥇', '🥈', '🥉'][index] : `#${index + 1}`}
              </span>
              <PlayerAvatar color={player.avatarColor} name={player.nickname} size="sm" />
              <span className="flex-1 font-medium text-white">{player.nickname}</span>
              <motion.span
                key={player.score}
                initial={{ scale: 1.5 }}
                animate={{ scale: 1 }}
                className="font-bold text-white text-lg"
              >
                {player.score.toLocaleString()}
              </motion.span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
