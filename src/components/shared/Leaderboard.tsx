'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Player } from '@/types/game';
import PlayerAvatar from './PlayerAvatar';
import { cn } from '@/lib/utils';

interface LeaderboardProps {
  players: Player[];
  compact?: boolean;
  showStreak?: boolean;
}

export default function Leaderboard({ players, compact = false, showStreak = true }: LeaderboardProps) {
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

  const getRankBadge = (rank: number) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return `#${rank}`;
  };

  const getRankColor = (rank: number) => {
    if (rank === 1) return 'text-yellow-400';
    if (rank === 2) return 'text-gray-300';
    if (rank === 3) return 'text-orange-400';
    return 'text-white/50';
  };

  return (
    <div className={cn('w-full', compact ? 'space-y-2' : 'space-y-3')}>
      <AnimatePresence>
        {sortedPlayers.map((player, index) => (
          <motion.div
            key={player.id}
            layout
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className={cn(
              'flex items-center gap-3 rounded-xl p-3',
              compact ? 'bg-white/5' : 'bg-quiz-card border border-quiz-surface',
              index === 0 && 'ring-2 ring-yellow-400/50 bg-yellow-400/10'
            )}
          >
            <span className={cn('text-lg font-bold w-8 text-center', getRankColor(index + 1))}>
              {getRankBadge(index + 1)}
            </span>

            <PlayerAvatar color={player.avatarColor} name={player.nickname} size="sm" />

            <div className="flex-1 min-w-0">
              <p className="font-semibold text-white truncate">{player.nickname}</p>
              {showStreak && player.streak > 0 && (
                <p className="text-xs text-quiz-orange">🔥 {player.streak} streak</p>
              )}
            </div>

            <motion.div
              className="text-right"
              key={player.score}
              initial={{ scale: 1.3 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              <p className="font-bold text-white text-lg">{player.score.toLocaleString()}</p>
              <p className="text-xs text-white/40">ball</p>
            </motion.div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
